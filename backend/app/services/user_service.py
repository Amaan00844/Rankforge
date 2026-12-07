from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from datetime import datetime, timezone
from app.models.models import User
from app.core.security import hash_password, verify_password
import uuid


async def get_user_by_email(db: AsyncSession, email: str) -> User | None:
    result = await db.execute(select(User).where(User.email == email.lower()))
    return result.scalar_one_or_none()


async def get_user_by_id(db: AsyncSession, user_id: str) -> User | None:
    result = await db.execute(select(User).where(User.id == uuid.UUID(user_id)))
    return result.scalar_one_or_none()


async def get_user_by_google_id(db: AsyncSession, google_id: str) -> User | None:
    result = await db.execute(select(User).where(User.google_id == google_id))
    return result.scalar_one_or_none()


async def create_user(db: AsyncSession, email: str, password: str, full_name: str = "") -> User:
    user = User(
        email=email.lower(),
        password_hash=hash_password(password),
        full_name=full_name,
    )
    db.add(user)
    await db.flush()
    await db.refresh(user)
    return user


async def authenticate_user(db: AsyncSession, email: str, password: str) -> User | None:
    user = await get_user_by_email(db, email)
    if not user or not user.password_hash:
        return None
    if not verify_password(password, user.password_hash):
        return None
    user.last_login = datetime.now(timezone.utc)
    await db.flush()
    return user


async def get_or_create_google_user(
    db: AsyncSession,
    google_id: str,
    email: str,
    full_name: str = "",
    avatar_url: str = "",
) -> User:
    """Find user by Google ID or email, or create a new user in the same database."""
    user = await get_user_by_google_id(db, google_id)
    if not user:
        user = await get_user_by_email(db, email)

    now = datetime.now(timezone.utc)
    if user:
        if not user.google_id:
            user.google_id = google_id
        if full_name and not user.full_name:
            user.full_name = full_name
        if avatar_url:
            user.avatar_url = avatar_url
        user.is_verified = True
        user.last_login = now
        await db.flush()
        await db.refresh(user)
        return user

    user = User(
        email=email.lower(),
        google_id=google_id,
        full_name=full_name or email.split("@")[0],
        avatar_url=avatar_url or None,
        is_verified=True,
        last_login=now,
    )
    db.add(user)
    await db.flush()
    await db.refresh(user)
    return user
