"""高校路由 - 合作高校列表"""
from fastapi import APIRouter

from app.models import University
from app.services import MOCK_UNIVERSITIES

router = APIRouter(prefix="/universities", tags=["高校"])


@router.get("", response_model=list[University])
def list_universities() -> list[University]:
    """获取合作高校列表"""
    return MOCK_UNIVERSITIES
