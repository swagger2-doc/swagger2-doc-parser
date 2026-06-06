// 用户管理页面 - 微信小程序
const api = require('../../api/用户管理.js');

Page({
  data: { users: [], loading: false },
  onLoad() { this.loadUsers(); },
  loadUsers() {
    this.setData({ loading: true });
    api.用户管理.page({}).then(res => {
      this.setData({ users: res.data || [], loading: false });
    }).catch(() => this.setData({ loading: false }));
  }
});