<template>
  <div style="padding: 24px">
    <h1>角色管理</h1>
    <p>由 swagger2-doc-parser 从后端 Swagger 文档自动生成</p>
    <div style="margin-bottom: 16px; display: flex; gap: 8px;">
      <button style="padding: 6px 16px; color: #fff; background: #52c41a; border: none; border-radius: 4px; cursor: pointer;" @click="onAdd">新增角色</button>
    </div>
    <table style="width: 100%; border-collapse: collapse;">
      <thead>
        <tr style="background: #fafafa;">
          <th style="padding: 12px; border-bottom: 1px solid #e8e8e8; text-align: left; font-weight: 600;">ID</th>
          <th style="padding: 12px; border-bottom: 1px solid #e8e8e8; text-align: left; font-weight: 600;">角色名称</th>
          <th style="padding: 12px; border-bottom: 1px solid #e8e8e8; text-align: left; font-weight: 600;">角色编码</th>
          <th style="padding: 12px; border-bottom: 1px solid #e8e8e8; text-align: left; font-weight: 600;">状态</th>
          <th style="padding: 12px; border-bottom: 1px solid #e8e8e8; text-align: left; font-weight: 600;">操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="loading">
          <td colspan="5" style="text-align: center; padding: 20px;">加载中...</td>
        </tr>
        <tr v-else-if="roles.length === 0">
          <td colspan="5" style="text-align: center; padding: 20px;">暂无数据</td>
        </tr>
        <tr v-for="role in roles" :key="role.roleId">
          <td style="padding: 12px; border-bottom: 1px solid #e8e8e8;">{{ role.roleId }}</td>
          <td style="padding: 12px; border-bottom: 1px solid #e8e8e8;">{{ role.roleName }}</td>
          <td style="padding: 12px; border-bottom: 1px solid #e8e8e8;">{{ role.roleKey }}</td>
          <td style="padding: 12px; border-bottom: 1px solid #e8e8e8;">
            <span :style="{ color: role.status === 1 ? '#52c41a' : '#ff4d4f' }">{{ role.status === 1 ? '启用' : '禁用' }}</span>
          </td>
          <td style="padding: 12px; border-bottom: 1px solid #e8e8e8;">
            <button style="border: none; background: none; color: #1890ff; cursor: pointer; margin-right: 8px;" @click="onEdit(role)">编辑</button>
            <button style="border: none; background: none; color: #1890ff; cursor: pointer;" @click="onDelete(role)">删除</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import { RoleController } from '../controllers/RoleController';

export default {
  name: 'RoleManagement',
  data() {
    return { roles: [], loading: false };
  },
  mounted() { this.loadRoles(); },
  methods: {
    async loadRoles() {
      this.loading = true;
      try { const res = await RoleController.page(); this.roles = res.data || []; }
      catch (err) { console.error('加载角色失败:', err); }
      finally { this.loading = false; }
    },
    onAdd() { alert('新增角色'); },
    onEdit(role) { alert('编辑角色: ' + role.roleName); },
    onDelete(role) { alert('删除角色: ' + role.roleName); },
  },
};
</script>