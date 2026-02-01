"""资源路由 - 知识资源列表、详情"""
from fastapi import APIRouter, HTTPException

from app.models import Resource
from app.services import MOCK_RESOURCES

router = APIRouter(prefix="/resources", tags=["资源"])


@router.get("", response_model=list[Resource])
def list_resources() -> list[Resource]:
    """获取资源列表"""
    return MOCK_RESOURCES


@router.get("/{resource_id}", response_model=Resource)
def get_resource(resource_id: int) -> Resource:
    """根据 ID 获取资源详情"""
    for r in MOCK_RESOURCES:
        if r.id == resource_id:
            return r
    raise HTTPException(status_code=404, detail="资源不存在")
