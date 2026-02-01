"""用户数据模型 - 与前端 User 接口保持一致"""
from typing import Literal
from pydantic import BaseModel

UserRole = Literal["guest", "student", "teacher", "school", "association", "superadmin"]
VerificationStatus = Literal["none", "pending", "verified", "rejected"]


class VerificationInfo(BaseModel):
    student: VerificationStatus = "none"
    teacher: VerificationStatus = "none"


class UserStats(BaseModel):
    helpCount: int = 0
    answerCount: int = 0
    postCount: int = 0
    rating: float = 0.0


class User(BaseModel):
    id: str
    name: str
    email: str
    phone: str | None = None
    avatar: str
    role: UserRole
    school: str | None = None
    grade: str | None = None
    bio: str | None = None
    tags: list[str] | None = None
    points: int = 0
    level: int = 0
    verification: VerificationInfo
    stats: UserStats
    createdAt: str


class LoginRequest(BaseModel):
    user_id: str
    password: str


class LoginResponse(BaseModel):
    success: bool
    user: User | None = None
    message: str | None = None


class UserUpdate(BaseModel):
    name: str | None = None
    phone: str | None = None
    avatar: str | None = None
    school: str | None = None
    grade: str | None = None
    bio: str | None = None
    tags: list[str] | None = None
