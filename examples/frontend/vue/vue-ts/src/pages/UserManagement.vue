<template>
  <div style="padding: 24px">
    <h1>用户管理</h1>
    <p>由 swagger2-doc-parser 从后端 Swagger 文档自动生成</p>

    <div style="margin-bottom: 16px; display: flex; gap: 8px;">
      <input v-model="searchUsername" placeholder="用户名" style="padding: 6px 12px; border: 1px solid #d9d9d9; border-radius: 4px;" />
      <input v-model="searchMobile" placeholder="手机号" style="padding: 6px 12px; border: 1px solid #d9d9d9; border-radius: 4px;" />
      <button style="padding: 6px 16px; color: #fff; background: #1890ff; border: none; border-radius: 4px; cursor: pointer;" @click="loadUsers">查询</button>
      <button style="padding: 6px 16px; color: #fff; background: #52c41a; border: none; border-radius: 4px; cursor: pointer;" @click="onAdd">新增用户</button>
    </div>

    <table style="width: 100%; border-collapse: collapse;">
      <thead>
        <tr style="background: #fafafa;">
          <th style="padding: 12px; border-bottom: 1px solid #e8e8e8; text-align: left; font-weight: 600;">ID</th>
          <th style="padding: 12px; border-bottom: 1px solid #e8e8e8; text-align: left; font-weight: 600;">用户名</th>
          <th style="padding: 12px; border-bottom: 1px solid #e8e8e8; text-align: left; font-weight: 600;">昵称</th>
          <th style="padding: 12px; border-bottom: 1px solid #e8e8e8; text-align: left; font-weight: 600;">手机号</th>
          <th style="padding: 12px; border-bottom: 1px solid #e8e8e8; text-align: left; font-weight: 600;">邮箱</th>
          <th style="padding: 12px; border-bottom: 1px solid #e8e8e8; text-align: left; font-weight: 600;">状态</th>
          <th style="padding: 12px; border-bottom: 1px solid #e8e8e8; text-align: left; font-weight: 600;">创建时间</th>
          <th style="padding: 12px; border-bottom: 1px solid #e8e8e8; text-align: left; font-weight: 600;">操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="loading">
          <td colspan="8" style="text-align: center; padding: 20px;">加载中...</td>
        </tr>
        <tr v-else-if="users.length === 0">
          <td colspan="8" style="text-align: center; padding: 20px;">暂无数据</td>
        </tr>
        <tr v-for="user in users" :key="user.userId">
          <td style="padding: 12px; border-bottom: 1px solid #e8e8e8;">{{ user.userId }}</td>
          <td style="padding: 12px; border-bottom: 1px solid #e8e8e8;">{{ user.username }}</td>
          <td style="padding: 12px; border-bottom: 1px solid #e8e8e8;">{{ user.nickname }}</td>
          <td style="padding: 12px; border-bottom: 1px solid #e8e8e8;">{{ user.mobile }}</td>
          <td style="padding: 12px; border-bottom: 1px solid #e8e8e8;">{{ user.email }}</td>
          <td style="padding: 12px; border-bottom: 1px solid #e8e8e8;">
            <span :style="{ color: user.status === 1 ? '#52c41a' : '#ff4d4f' }">
              {{ user.status === 1 ? '启用' : '禁用' }}
            </span>
          </td>
          <td style="padding: 12px; border-bottom: 1px solid #e8e8e8;">{{ user.createTime }}</td>
          <td style="padding: 12px; border-bottom: 1px solid #e8e8e8;">
            <button style="border: none; background: none; color: #1890ff; cursor: pointer; margin-right: 8px;" @click="onEdit(user)">编辑</button>
            <button style="border: none; background: none; color: #1890ff; cursor: pointer;" @click="onDelete(user)">删除</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import { UserController } from '../controllers/UserController';

export default {
  name: 'UserManagement',
  data() {
    return {
      users: [],
      loading: false,
      searchUsername: '',
      searchMobile: '',
    };
  },
  mounted() {
    this.loadUsers();
  },
  methods: {
    async loadUsers() {
      this.loading = true;
      try {
        const res = await UserController.page();
        this.users = res.data || [];
      } catch (err) {
        console.error('加载用户失败:', err);
      } finally {
        this.loading = false;
      }
    },
    onAdd() {
      alert('新增用户');
    },
    onEdit(user) {
      alert('编辑用户: ' + user.username);
    },
    onDelete(user) {
      alert('删除用户: ' + user.username);
    },
  },
};
</script>