"""合作高校数据模型 - 与前端 mock 数据结构保持一致"""
from pydantic import BaseModel


class University(BaseModel):
    id: int
    name: str
    logo: str
    volunteers: int
    helpCount: int
    specialties: list[str]
    joinedAt: str
