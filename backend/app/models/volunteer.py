"""志愿者数据模型 - 与前端 mock 数据结构保持一致"""
from pydantic import BaseModel


class Volunteer(BaseModel):
    id: int
    name: str
    avatar: str
    university: str
    major: str
    grade: str
    tags: list[str]
    rating: float
    helpCount: int
    matchScore: int | None = None
    online: bool
    bio: str
    availableTime: list[str]
