"""用户路由 - 用户信息管理"""
from fastapi import APIRouter, HTTPException

from app.models import User, UserUpdate
from app.services import MOCK_USERS
from app.routers.auth import get_current_user, get_current_user_id

router = APIRouter(prefix="/users", tags=["用户"])


@router.get("/me", response_model=User)
def get_me() -> User:
    """获取当前登录用户信息"""
    user = get_current_user()
    if not user:
        raise HTTPException(status_code=401, detail="未登录")
    return user


@router.patch("/me", response_model=User)
def update_me(updates: UserUpdate) -> User:
    """更新当前用户信息"""
    user_id = get_current_user_id()
    if not user_id:
        raise HTTPException(status_code=401, detail="未登录")

    user = MOCK_USERS.get(user_id)
    if not user:
        raise HTTPException(status_code=404, detail="用户不存在")

    # 更新字段
    update_data = updates.model_dump(exclude_unset=True)
    updated_user = user.model_copy(update=update_data)
    MOCK_USERS[user_id] = updated_user

    return updated_user


@router.get("/{user_id}", response_model=User)
def get_user(user_id: str) -> User:
    """根据 ID 获取用户信息"""
    user = MOCK_USERS.get(user_id)
    if not user:
        raise HTTPException(status_code=404, detail="用户不存在")
    return user
