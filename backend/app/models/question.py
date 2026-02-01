"""问答数据模型 - 与前端 mock 数据结构保持一致"""
from pydantic import BaseModel


class QuestionAuthor(BaseModel):
    name: str
    avatar: str
    level: int


class Question(BaseModel):
    id: int
    title: str
    content: str
    subject: str
    author: QuestionAuthor
    tags: list[str]
    reward: int
    answers: int
    views: int
    solved: bool
    createdAt: str


class QuestionCreate(BaseModel):
    title: str
    content: str
    subject: str
    tags: list[str] = []
    reward: int = 0
