"""知识资源数据模型 - 与前端 mock 数据结构保持一致"""
from typing import Literal
from pydantic import BaseModel

ResourceType = Literal["document", "video"]


class Resource(BaseModel):
    id: int
    title: str
    type: ResourceType
    category: str
    grade: str
    description: str
    author: str
    downloads: int
    size: str | None = None
    duration: str | None = None
    uploadedAt: str
    thumbnail: str | None = None
