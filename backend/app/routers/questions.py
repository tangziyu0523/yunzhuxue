"""问答路由 - 问题列表、详情、创建"""
from fastapi import APIRouter, HTTPException, status

from app.models import Question, QuestionCreate, QuestionAuthor
from app.services import MOCK_QUESTIONS
from app.routers.auth import get_current_user

router = APIRouter(prefix="/questions", tags=["问答"])


@router.get("", response_model=list[Question])
def list_questions() -> list[Question]:
    """获取问题列表"""
    return MOCK_QUESTIONS


@router.get("/{question_id}", response_model=Question)
def get_question(question_id: int) -> Question:
    """根据 ID 获取问题详情"""
    for q in MOCK_QUESTIONS:
        if q.id == question_id:
            return q
    raise HTTPException(status_code=404, detail="问题不存在")


@router.post("", response_model=Question, status_code=status.HTTP_201_CREATED)
def create_question(data: QuestionCreate) -> Question:
    """创建新问题"""
    user = get_current_user()
    if not user:
        raise HTTPException(status_code=401, detail="未登录")

    # 生成新 ID
    new_id = max(q.id for q in MOCK_QUESTIONS) + 1 if MOCK_QUESTIONS else 1

    question = Question(
        id=new_id,
        title=data.title,
        content=data.content,
        subject=data.subject,
        author=QuestionAuthor(
            name=user.name,
            avatar=user.avatar,
            level=user.level,
        ),
        tags=data.tags,
        reward=data.reward,
        answers=0,
        views=0,
        solved=False,
        createdAt="2024-01-28",
    )

    MOCK_QUESTIONS.append(question)
    return question
