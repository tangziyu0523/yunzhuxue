"""志愿者路由 - 志愿者列表、详情"""
from fastapi import APIRouter, HTTPException

from app.models import Volunteer
from app.services import MOCK_VOLUNTEERS

router = APIRouter(prefix="/volunteers", tags=["志愿者"])


@router.get("", response_model=list[Volunteer])
def list_volunteers() -> list[Volunteer]:
    """获取志愿者列表"""
    return MOCK_VOLUNTEERS


@router.get("/{volunteer_id}", response_model=Volunteer)
def get_volunteer(volunteer_id: int) -> Volunteer:
    """根据 ID 获取志愿者详情"""
    for v in MOCK_VOLUNTEERS:
        if v.id == volunteer_id:
            return v
    raise HTTPException(status_code=404, detail="志愿者不存在")
