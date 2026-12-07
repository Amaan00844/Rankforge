import json
import re
from app.services.llm_client import chat_completion


async def generate_blog_post(scraped_data: dict, top_keywords: list[dict]) -> dict:
    """Generate a full SEO-optimized blog post using the LLM."""

    primary_kw = top_keywords[0]["keyword"] if top_keywords else scraped_data.get("title", "")
    secondary_kws = [k["keyword"] for k in top_keywords[1:6]]
    products = scraped_data.get("products", [])[:8]
    site_title = scraped_data.get("title", "")
    meta_desc = scraped_data.get("meta_description", "")
    url = scraped_data.get("url", "")

    system_prompt = """You are a senior SEO content strategist and professional blog writer for a top marketing agency. 
You write compelling, search-engine-optimized blog posts that rank on Google's first page. 
Your writing is engaging, authoritative, and naturally incorporates target keywords without stuffing.
Always respond with valid JSON only."""

    user_prompt = f"""Write a comprehensive SEO blog post for this website.

Website: {url}
Site Title: {site_title}
Business Description: {meta_desc}
Products/Services: {', '.join(products)}

Primary Keyword (must appear in H1, first paragraph, and conclusion): {primary_kw}
Secondary Keywords (use naturally 2-3 times each): {', '.join(secondary_kws)}

Requirements:
- Word count: 1200-1500 words
- Structure: H1 title, introduction, 4-5 H2 sections, conclusion with CTA
- Include the primary keyword in the first 100 words
- Meta description: exactly 150-160 characters
- Tone: professional yet approachable
- Include actionable tips and value for the reader
- End with a strong call-to-action

Return ONLY this JSON structure (no markdown, no explanation):
{{
  "title": "H1 title with primary keyword",
  "meta_description": "150-160 char meta description",
  "content": "Full blog post in markdown format with ## H2 headings",
  "keywords_used": ["list", "of", "keywords", "used"],
  "word_count": 1250
}}"""

    response = await chat_completion(
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_prompt},
        ],
        temperature=0.7,
        max_tokens=4000,
    )

    raw = (response.choices[0].message.content or "").strip()

    # Clean markdown code fences
    raw = re.sub(r'^```json\s*', '', raw)
    raw = re.sub(r'^```\s*', '', raw)
    raw = re.sub(r'\s*```$', '', raw)

    def _finalize(parsed: dict) -> dict:
        content = parsed.get("content", "")
        return {
            "title": parsed.get("title") or f"Complete Guide to {primary_kw}",
            "meta_description": (parsed.get("meta_description") or f"Discover everything about {primary_kw}.")[:200],
            "content": content,
            "keywords_used": parsed.get("keywords_used") or ([primary_kw] + secondary_kws),
            "word_count": len(content.split()),
        }

    # Try strict=False so literal newlines inside JSON strings don't fail parsing
    for candidate in (raw, (re.search(r'\{.*\}', raw, re.DOTALL) or [None])[0]):
        if not candidate:
            continue
        try:
            return _finalize(json.loads(candidate, strict=False))
        except Exception:
            pass

    # Regex fallback if JSON was truncated or had unescaped quotes inside content
    title_m = re.search(r'"title"\s*:\s*"((?:[^"\\]|\\.)*)"', raw)
    meta_m = re.search(r'"meta_description"\s*:\s*"((?:[^"\\]|\\.)*)"', raw)
    content_m = re.search(r'"content"\s*:\s*"(.*?)(?:"\s*,\s*"keywords_used"|"\s*\}|$)', raw, re.DOTALL)
    if title_m and content_m:
        def _unescape(s: str) -> str:
            return s.replace('\\n', '\n').replace('\\t', '\t').replace('\\"', '"').replace('\\\\', '\\')

        return _finalize({
            "title": _unescape(title_m.group(1)),
            "meta_description": _unescape(meta_m.group(1)) if meta_m else "",
            "content": _unescape(content_m.group(1)),
        })

    # Final fallback
    return _finalize({
        "title": f"Complete Guide to {primary_kw}",
        "meta_description": f"Discover everything about {primary_kw}. Expert insights and tips for {site_title}.",
        "content": raw,
    })
