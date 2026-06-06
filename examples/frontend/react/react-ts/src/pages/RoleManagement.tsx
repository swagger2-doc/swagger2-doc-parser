import React, { useEffect, useState } from 'react';
import { 角色管理 } from '../api/角色管理';

interface Role { roleId: number; roleName: string; roleCode: string; roleDesc: string; status: number; createTime: string; }

const RoleManagement: React.FC = () => {
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => { loadRoles(); }, []);

  const loadRoles = async () => {
    setLoading(true);
    try { const res = await 角色管理.list(); setRoles(res.data || []); }
    catch (err) { console.error(err); } finally { setLoading(false); }
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>角色管理</h1>
      <p>系统角色管理 - 由 swagger2-doc-parser 自动生成</p>
      <div style={{ marginBottom: 16, display: 'flex', gap: 8 }}>
        <input placeholder="角色名称" style={sInput} /><input placeholder="角色标识" style={sInput} />
        <button style={sBtn} onClick={loadRoles}>查询</button>
        <button style={{...sBtn, background:'#52c41a'}}>新增角色</button>
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead><tr style={{background:'#fafafa'}}>
          <th style={sTh}>ID</th><th style={sTh}>角色名称</th><th style={sTh}>角色标识</th>
          <th style={sTh}>描述</th><th style={sTh}>状态</th><th style={sTh}>创建时间</th><th style={sTh}>操作</th>
        </tr></thead>
        <tbody>
          {loading ? <tr><td colSpan={7} style={{textAlign:'center',padding:20}}>加载中...</td></tr>
          : roles.map(r => <tr key={r.roleId}>
            <td style={sTd}>{r.roleId}</td><td style={sTd}>{r.roleName}</td><td style={sTd}>{r.roleCode}</td>
            <td style={sTd}>{r.roleDesc}</td>
            <td style={sTd}><span style={{color: r.status===1?'#52c41a':'#ff4d4f'}}>{r.status===1?'启用':'禁用'}</span></td>
            <td style={sTd}>{r.createTime}</td>
            <td style={sTd}><button style={sLink}>编辑</button><button style={sLink}>删除</button></td>
          </tr>)}
        </tbody>
      </table>
    </div>
  );
};

const sInput: React.CSSProperties = { padding:'6px 12px', border:'1px solid #d9d9d9', borderRadius:4, fontSize:14 };
const sBtn: React.CSSProperties = { padding:'6px 16px', color:'#fff', background:'#1890ff', border:'none', borderRadius:4, cursor:'pointer' };
const sTh: React.CSSProperties = { padding:12, borderBottom:'1px solid #e8e8e8', textAlign:'left', fontWeight:600 };
const sTd: React.CSSProperties = { padding:12, borderBottom:'1px solid #e8e8e8' };
const sLink: React.CSSProperties = { border:'none', background:'none', color:'#1890ff', cursor:'pointer', marginRight:8 };

export default RoleManagement;