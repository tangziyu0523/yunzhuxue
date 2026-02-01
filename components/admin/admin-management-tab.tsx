'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Plus, Shield, School, Users, Trash2 } from 'lucide-react'

interface Admin {
  id: string
  name: string
  email: string
  role: string
  avatar: string
  createdAt: string
  school?: string
  organization?: string
}

const EXISTING_ADMINS: Admin[] = [
  {
    id: 'superadmin',
    name: '超级管理员',
    email: 'admin@yunzhijiao.com',
    role: 'superadmin',
    avatar: '/avatars/avatar-09.jpg',
    createdAt: '2023-01-01'
  },
  {
    id: 'school1',
    name: '北京大学管理员',
    email: 'admin@pku.edu.cn',
    role: 'school',
    school: '北京大学',
    avatar: '/avatars/avatar-07.jpg',
    createdAt: '2023-06-01'
  },
  {
    id: 'association1',
    name: '志愿者协会管理员',
    email: 'admin@volunteer.org',
    role: 'association',
    organization: '中国青年志愿者协会',
    avatar: '/avatars/avatar-08.jpg',
    createdAt: '2023-07-01'
  },
]

export function AdminManagementTab() {
  const [admins, setAdmins] = useState(EXISTING_ADMINS)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [newAdmin, setNewAdmin] = useState({
    name: '',
    email: '',
    password: '',
    role: 'school' as 'superadmin' | 'school' | 'association',
    organization: '',
    avatar: '/avatars/avatar-06.jpg',
  })

  const handleCreateAdmin = () => {
    if (!newAdmin.name || !newAdmin.email || !newAdmin.password) {
      alert('请填写完整信息')
      return
    }

    const admin = {
      id: `admin_${Date.now()}`,
      ...newAdmin,
      school: newAdmin.role === 'school' ? newAdmin.organization : undefined,
      organization: newAdmin.role === 'association' ? newAdmin.organization : undefined,
      createdAt: new Date().toISOString().split('T')[0],
    }

    setAdmins([...admins, admin])
    setIsDialogOpen(false)
    setNewAdmin({
      name: '',
      email: '',
      password: '',
      role: 'school',
      organization: '',
      avatar: '/avatars/avatar-06.jpg',
    })
    alert('管理员账号创建成功')
  }

  const handleDeleteAdmin = (id: string) => {
    if (id === 'superadmin') {
      alert('不能删除主超级管理员账号')
      return
    }
    if (confirm('确定要删除这个管理员账号吗？')) {
      setAdmins(admins.filter(a => a.id !== id))
      alert('管理员账号已删除')
    }
  }

  const getRoleBadge = (role: string) => {
    const roleMap = {
      superadmin: { label: '超级管理员', variant: 'default' as const, icon: Shield },
      school: { label: '学校管理员', variant: 'secondary' as const, icon: School },
      association: { label: '协会管理员', variant: 'outline' as const, icon: Users },
    }
    const r = roleMap[role as keyof typeof roleMap]
    const Icon = r.icon
    return (
      <Badge variant={r.variant} className="gap-1">
        <Icon className="h-3 w-3" />
        {r.label}
      </Badge>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">管理员账号管理</h3>
          <p className="text-sm text-muted-foreground">
            创建和管理平台管理员账号
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              创建管理员
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>创建新管理员账号</DialogTitle>
              <DialogDescription>
                创建超级管理员、学校管理员或协会管理员账号
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="admin-name">姓名 *</Label>
                <Input
                  id="admin-name"
                  value={newAdmin.name}
                  onChange={(e) => setNewAdmin({ ...newAdmin, name: e.target.value })}
                  placeholder="如：张三"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="admin-email">邮箱 *</Label>
                <Input
                  id="admin-email"
                  type="email"
                  value={newAdmin.email}
                  onChange={(e) => setNewAdmin({ ...newAdmin, email: e.target.value })}
                  placeholder="admin@example.com"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="admin-password">初始密码 *</Label>
                <Input
                  id="admin-password"
                  type="password"
                  value={newAdmin.password}
                  onChange={(e) => setNewAdmin({ ...newAdmin, password: e.target.value })}
                  placeholder="至少6位"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="admin-role">角色类型 *</Label>
                <Select value={newAdmin.role} onValueChange={(value: any) => setNewAdmin({ ...newAdmin, role: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="superadmin">超级管理员</SelectItem>
                    <SelectItem value="school">学校管理员</SelectItem>
                    <SelectItem value="association">协会管理员</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {(newAdmin.role === 'school' || newAdmin.role === 'association') && (
                <div className="space-y-2">
                  <Label htmlFor="admin-org">
                    {newAdmin.role === 'school' ? '所属学校' : '所属组织'} *
                  </Label>
                  <Input
                    id="admin-org"
                    value={newAdmin.organization}
                    onChange={(e) => setNewAdmin({ ...newAdmin, organization: e.target.value })}
                    placeholder={newAdmin.role === 'school' ? '如：北京大学' : '如：中国青年志愿者协会'}
                  />
                </div>
              )}

              <div className="flex gap-2 pt-2">
                <Button onClick={handleCreateAdmin} className="flex-1">创建账号</Button>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)} className="bg-transparent">取消</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {admins.map((admin) => (
          <Card key={admin.id} className="border-2">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={admin.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {admin.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-base">{admin.name}</CardTitle>
                    <CardDescription>{admin.email}</CardDescription>
                  </div>
                </div>
                {admin.id !== 'superadmin' && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteAdmin(admin.id)}
                    className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                {getRoleBadge(admin.role)}
                <span className="text-xs text-muted-foreground">
                  创建于 {admin.createdAt}
                </span>
              </div>
              {(admin.school || admin.organization) && (
                <div className="rounded-lg bg-muted/50 p-2 text-sm">
                  <span className="text-muted-foreground">
                    {admin.school ? '学校：' : '组织：'}
                  </span>
                  <span className="font-medium">{admin.school || admin.organization}</span>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default AdminManagementTab
