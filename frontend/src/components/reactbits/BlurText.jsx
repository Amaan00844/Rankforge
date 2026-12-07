import { useEffect, useState } from 'react'

/**
 * ReactBits-inspired BlurText: animates words from blurred + translated to sharp.
 */
export function BlurText({ text, delay = 70, className = '', style = {} }) {
  const [visible, setVisible] = useState(false)
  const words = text.split(' ')

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 60)
    return () => clearTimeout(t)
  }, [])

  return (
    <span className={className} style={{ display: 'inline-flex', flexWrap: 'wrap', gap: '0.28em', justifyContent: 'inherit', ...style }}>
      {words.map((word, i) => (
        <span
          key={i}
          style={{
            display: 'inline-block',
            filter: visible ? 'blur(0px)' : 'blur(10px)',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(14px)',
            transition: `filter 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${i * delay}ms, opacity 0.65s ease ${i * delay}ms, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${i * delay}ms`,
          }}
        >
          {word}
        </span>
      ))}
    </span>
  )
}
