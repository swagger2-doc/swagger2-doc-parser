<template>
  <div style="padding: 24px">
    <h1>部门管理</h1>
    <p>由 swagger2-doc-parser 从后端 Swagger 文档自动生成</p>
    <div style="margin-bottom: 16px; display: flex; gap: 8px;">
      <button style="padding: 6px 16px; color: #fff; background: #52c41a; border: none; border-radius: 4px; cursor: pointer;" @click="onAdd">新增部门</button>
    </div>
    <table style="width: 100%; border-collapse: collapse;">
      <thead>
        <tr style="background: #fafafa;">
          <th style="padding: 12px; border-bottom: 1px solid #e8e8e8; text-align: left; font-weight: 600;">ID</th>
          <th style="padding: 12px; border-bottom: 1px solid #e8e8e8; text-align: left; font-weight: 600;">部门名称</th>
          <th style="padding: 12px; border-bottom: 1px solid #e8e8e8; text-align: left; font-weight: 600;">排序</th>
          <th style="padding: 12px; border-bottom: 1px solid #e8e8e8; text-align: left; font-weight: 600;">状态</th>
          <th style="padding: 12px; border-bottom: 1px solid #e8e8e8; text-align: left; font-weight: 600;">操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="loading">
          <td colspan="5" style="text-align: center; padding: 20px;">加载中...</td>
        </tr>
        <tr v-else-if="depts.length === 0">
          <td colspan="5" style="text-align: center; padding: 20px;">暂无数据</td>
        </tr>
        <tr v-for="dept in depts" :key="dept.deptId">
          <td style="padding: 12px; border-bottom: 1px solid #e8e8e8;">{{ dept.deptId }}</td>
          <td style="padding: 12px; border-bottom: 1px solid #e8e8e8;">{{ dept.deptName }}</td>
          <td style="padding: 12px; border-bottom: 1px solid #e8e8e8;">{{ dept.orderNum }}</td>
          <td style="padding: 12px; border-bottom: 1px solid #e8e8e8;">
            <span :style="{ color: dept.status === 1 ? '#52c41a' : '#ff4d4f' }">{{ dept.status === 1 ? '启用' : '禁用' }}</span>
          </td>
          <td style="padding: 12px; border-bottom: 1px solid #e8e8e8;">
            <button style="border: none; background: none; color: #1890ff; cursor: pointer; margin-right: 8px;" @click="onEdit(dept)">编辑</button>
            <button style="border: none; background: none; color: #1890ff; cursor: pointer;" @click="onDelete(dept)">删除</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import { DeptController } from '../controllers/DeptController';

export default {
  name: 'DeptManagement',
  data() {
    return { depts: [], loading: false };
  },
  mounted() { this.loadDepts(); },
  methods: {
    async loadDepts() {
      this.loading = true;
      try { const res = await DeptController.tree(); this.depts = res.data || []; }
      catch (err) { console.error('加载部门失败:', err); }
      finally { this.loading = false; }
    },
    onAdd() { alert('新增部门'); },
    onEdit(dept) { alert('编辑部门: ' + dept.deptName); },
    onDelete(dept) { alert('删除部门: ' + dept.deptName); },
  },
};
</script>