// 用户管理页面 - 使用 swagger2-doc-parser 生成的接口
import React, { useEffect, useState } from 'react';
import { 用户管理 } from '../api/用户管理';

interface User {
  userId: number;
  username: string;
  nickname: string;
  mobile: string;
  email: string;
  status: number;
  deptId: number;
  createTime: string;
}

const UserManagement: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const res = await 用户管理.page();
      setUsers(res.data || []);
    } catch (err) {
      console.error('加载用户失败:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>用户管理</h1>
      <p>由 swagger2-doc-parser 从后端 Swagger 文档自动生成</p>

      {/* 搜索栏 */}
      <div style={{ marginBottom: 16, display: 'flex', gap: 8 }}>
        <input placeholder="用户名" style={inputStyle} />
        <input placeholder="手机号" style={inputStyle} />
        <button style={btnStyle} onClick={loadUsers}>查询</button>
        <button style={{ ...btnStyle, background: '#52c41a' }}
          onClick={() => {/* 新增 */}}>新增用户</button>
      </div>

      {/* 数据表格 */}
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#fafafa' }}>
            <th style={thStyle}>ID</th>
            <th style={thStyle}>用户名</th>
            <th style={thStyle}>昵称</th>
            <th style={thStyle}>手机号</th>
            <th style={thStyle}>邮箱</th>
            <th style={thStyle}>状态</th>
            <th style={thStyle}>创建时间</th>
            <th style={thStyle}>操作</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr><td colSpan={8} style={{ textAlign: 'center', padding: 20 }}>加载中...</td></tr>
          ) : users.length === 0 ? (
            <tr><td colSpan={8} style={{ textAlign: 'center', padding: 20 }}>暂无数据</td></tr>
          ) : users.map(user => (
            <tr key={user.userId}>
              <td style={tdStyle}>{user.userId}</td>
              <td style={tdStyle}>{user.username}</td>
              <td style={tdStyle}>{user.nickname}</td>
              <td style={tdStyle}>{user.mobile}</td>
              <td style={tdStyle}>{user.email}</td>
              <td style={tdStyle}>
                <span style={{ color: user.status === 1 ? '#52c41a' : '#ff4d4f' }}>
                  {user.status === 1 ? '启用' : '禁用'}
                </span>
              </td>
              <td style={tdStyle}>{user.createTime}</td>
              <td style={tdStyle}>
                <button style={linkStyle}>编辑</button>
                <button style={linkStyle}>删除</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const inputStyle: React.CSSProperties = {
  padding: '6px 12px', border: '1px solid #d9d9d9', borderRadius: 4, fontSize: 14
};
const btnStyle: React.CSSProperties = {
  padding: '6px 16px', color: '#fff', background: '#1890ff',
  border: 'none', borderRadius: 4, cursor: 'pointer'
};
const thStyle: React.CSSProperties = {
  padding: 12, borderBottom: '1px solid #e8e8e8',
  textAlign: 'left', fontWeight: 600
};
const tdStyle: React.CSSProperties = {
  padding: 12, borderBottom: '1px solid #e8e8e8'
};
const linkStyle: React.CSSProperties = {
  border: 'none', background: 'none', color: '#1890ff',
  cursor: 'pointer', marginRight: 8
};

export default UserManagement;