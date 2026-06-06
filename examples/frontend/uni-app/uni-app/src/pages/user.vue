<template>
  <view class="container">
    <view class="header">
      <text class="title">用户管理</text>
      <text class="desc">由 swagger2-doc-parser 自动生成</text>
    </view>
    <view class="search-bar">
      <input class="input" placeholder="用户名" />
      <button class="btn" @tap="loadUsers">查询</button>
      <button class="btn primary">新增</button>
    </view>
    <view v-if="loading" class="loading">加载中...</view>
    <view v-else>
      <view class="table">
        <view class="tr header"><text class="th">ID</text><text class="th">用户名</text><text class="th">昵称</text><text class="th">手机号</text><text class="th">状态</text><text class="th">操作</text></view>
        <view class="tr" v-for="item in users" :key="item.userId">
          <text class="td">{{item.userId}}</text><text class="td">{{item.username}}</text><text class="td">{{item.nickname}}</text>
          <text class="td">{{item.mobile}}</text><text class="td">{{item.status==1?'启用':'禁用'}}</text>
          <text class="td"><text class="link">编辑</text><text class="link">删除</text></text>
        </view>
      </view>
    </view>
  </view>
</template>
<script>
import { 用户管理 } from '../api/用户管理.js';
export default {
  data() { return { users: [], loading: false }; },
  onLoad() { this.loadUsers(); },
  methods: {
    async loadUsers() {
      this.loading = true;
      try { const res = await 用户管理.page(); this.users = res.data || []; }
      catch(e) { console.error(e); }
      finally { this.loading = false; }
    }
  }
}
</script>