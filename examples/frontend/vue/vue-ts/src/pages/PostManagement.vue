<template>
  <div style="padding: 24px">
    <h1>岗位管理</h1>
    <p>由 swagger2-doc-parser 从后端 Swagger 文档自动生成</p>
    <div style="margin-bottom: 16px; display: flex; gap: 8px;">
      <button style="padding: 6px 16px; color: #fff; background: #52c41a; border: none; border-radius: 4px; cursor: pointer;" @click="onAdd">新增岗位</button>
    </div>
    <table style="width: 100%; border-collapse: collapse;">
      <thead>
        <tr style="background: #fafafa;">
          <th style="padding: 12px; border-bottom: 1px solid #e8e8e8; text-align: left; font-weight: 600;">ID</th>
          <th style="padding: 12px; border-bottom: 1px solid #e8e8e8; text-align: left; font-weight: 600;">岗位编码</th>
          <th style="padding: 12px; border-bottom: 1px solid #e8e8e8; text-align: left; font-weight: 600;">岗位名称</th>
          <th style="padding: 12px; border-bottom: 1px solid #e8e8e8; text-align: left; font-weight: 600;">排序</th>
          <th style="padding: 12px; border-bottom: 1px solid #e8e8e8; text-align: left; font-weight: 600;">状态</th>
          <th style="padding: 12px; border-bottom: 1px solid #e8e8e8; text-align: left; font-weight: 600;">操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="loading">
          <td colspan="6" style="text-align: center; padding: 20px;">加载中...</td>
        </tr>
        <tr v-else-if="posts.length === 0">
          <td colspan="6" style="text-align: center; padding: 20px;">暂无数据</td>
        </tr>
        <tr v-for="post in posts" :key="post.postId">
          <td style="padding: 12px; border-bottom: 1px solid #e8e8e8;">{{ post.postId }}</td>
          <td style="padding: 12px; border-bottom: 1px solid #e8e8e8;">{{ post.postCode }}</td>
          <td style="padding: 12px; border-bottom: 1px solid #e8e8e8;">{{ post.postName }}</td>
          <td style="padding: 12px; border-bottom: 1px solid #e8e8e8;">{{ post.postSort }}</td>
          <td style="padding: 12px; border-bottom: 1px solid #e8e8e8;">
            <span :style="{ color: post.status === 1 ? '#52c41a' : '#ff4d4f' }">{{ post.status === 1 ? '启用' : '禁用' }}</span>
          </td>
          <td style="padding: 12px; border-bottom: 1px solid #e8e8e8;">
            <button style="border: none; background: none; color: #1890ff; cursor: pointer; margin-right: 8px;" @click="onEdit(post)">编辑</button>
            <button style="border: none; background: none; color: #1890ff; cursor: pointer;" @click="onDelete(post)">删除</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import { PostController } from '../controllers/PostController';

export default {
  name: 'PostManagement',
  data() {
    return { posts: [], loading: false };
  },
  mounted() { this.loadPosts(); },
  methods: {
    async loadPosts() {
      this.loading = true;
      try { const res = await PostController.page(); this.posts = res.data || []; }
      catch (err) { console.error('加载岗位失败:', err); }
      finally { this.loading = false; }
    },
    onAdd() { alert('新增岗位'); },
    onEdit(post) { alert('编辑岗位: ' + post.postName); },
    onDelete(post) { alert('删除岗位: ' + post.postName); },
  },
};
</script>