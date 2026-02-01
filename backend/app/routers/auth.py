"""认证路由 - 登录/登出"""
from fastapi import APIRouter, HTTPException

from app.models import LoginRequest, LoginResponse, User
from app.services import MOCK_USERS

router = APIRouter(prefix="/auth", tags=["认证"])

# 简单的会话存储（内存中）
_current_user_id: str | None = None


@router.post("/login", response_model=LoginResponse)
def login(request: LoginRequest) -> LoginResponse:
    """用户登录"""
    global _current_user_id

    user = MOCK_USERS.get(request.user_id)
    if user and request.password == "123456":
        _current_user_id = request.user_id
        return LoginResponse(success=True, user=user)

    raise HTTPException(status_code=401, detail="用户名或密码错误")


@router.post("/logout")
def logout() -> dict[str, str]:
    """用户登出"""
    global _current_user_id
    _current_user_id = None
    return {"message": "登出成功"}


def get_current_user_id() -> str | None:
    """获取当前登录用户 ID"""
    return _current_user_id


def get_current_user() -> User | None:
    """获取当前登录用户"""
    if _current_user_id:
        return MOCK_USERS.get(_current_user_id)
    return None
