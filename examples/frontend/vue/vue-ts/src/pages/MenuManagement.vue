<template>
  <div style="padding: 24px">
    <h1>菜单管理</h1>
    <p>由 swagger2-doc-parser 从后端 Swagger 文档自动生成</p>
    <div style="margin-bottom: 16px; display: flex; gap: 8px;">
      <button style="padding: 6px 16px; color: #fff; background: #52c41a; border: none; border-radius: 4px; cursor: pointer;" @click="onAdd">新增菜单</button>
    </div>
    <table style="width: 100%; border-collapse: collapse;">
      <thead>
        <tr style="background: #fafafa;">
          <th style="padding: 12px; border-bottom: 1px solid #e8e8e8; text-align: left; font-weight: 600;">ID</th>
          <th style="padding: 12px; border-bottom: 1px solid #e8e8e8; text-align: left; font-weight: 600;">菜单名称</th>
          <th style="padding: 12px; border-bottom: 1px solid #e8e8e8; text-align: left; font-weight: 600;">权限标识</th>
          <th style="padding: 12px; border-bottom: 1px solid #e8e8e8; text-align: left; font-weight: 600;">路由地址</th>
          <th style="padding: 12px; border-bottom: 1px solid #e8e8e8; text-align: left; font-weight: 600;">操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="loading">
          <td colspan="5" style="text-align: center; padding: 20px;">加载中...</td>
        </tr>
        <tr v-else-if="menus.length === 0">
          <td colspan="5" style="text-align: center; padding: 20px;">暂无数据</td>
        </tr>
        <tr v-for="menu in menus" :key="menu.menuId">
          <td style="padding: 12px; border-bottom: 1px solid #e8e8e8;">{{ menu.menuId }}</td>
          <td style="padding: 12px; border-bottom: 1px solid #e8e8e8;">{{ menu.menuName }}</td>
          <td style="padding: 12px; border-bottom: 1px solid #e8e8e8;">{{ menu.perms }}</td>
          <td style="padding: 12px; border-bottom: 1px solid #e8e8e8;">{{ menu.path }}</td>
          <td style="padding: 12px; border-bottom: 1px solid #e8e8e8;">
            <button style="border: none; background: none; color: #1890ff; cursor: pointer; margin-right: 8px;" @click="onEdit(menu)">编辑</button>
            <button style="border: none; background: none; color: #1890ff; cursor: pointer;" @click="onDelete(menu)">删除</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import { MenuController } from '../controllers/MenuController';

export default {
  name: 'MenuManagement',
  data() {
    return { menus: [], loading: false };
  },
  mounted() { this.loadMenus(); },
  methods: {
    async loadMenus() {
      this.loading = true;
      try { const res = await MenuController.tree(); this.menus = res.data || []; }
      catch (err) { console.error('加载菜单失败:', err); }
      finally { this.loading = false; }
    },
    onAdd() { alert('新增菜单'); },
    onEdit(menu) { alert('编辑菜单: ' + menu.menuName); },
    onDelete(menu) { alert('删除菜单: ' + menu.menuName); },
  },
};
</script>