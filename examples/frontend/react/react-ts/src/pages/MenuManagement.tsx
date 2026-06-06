import React, { useEffect, useState } from 'react';
import { 菜单管理 } from '../api/菜单管理';

interface Menu { menuId: number; name: string; parentId: number; path: string; icon: string; sortOrder: number; type: number; permission: string; }

const MenuManagement: React.FC = () => {
  const [menus, setMenus] = useState<Menu[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => { loadTree(); }, []);

  const loadTree = async () => {
    setLoading(true);
    try { const res = await 菜单管理.tree(); setMenus(res.data || []); }
    catch (err) { console.error(err); } finally { setLoading(false); }
  };

  const renderTree = (items: Menu[], parentId: number = 0, level: number = 0): JSX.Element[] =>
    items.filter(m => m.parentId === parentId).map(m => [
      <tr key={m.menuId}>
        <td style={sTd}>{'  '.repeat(level)}{m.name}</td>
        <td style={sTd}>{m.menuId}</td><td style={sTd}>{m.path}</td><td style={sTd}>{m.icon || '-'}</td>
        <td style={sTd}>{m.sortOrder}</td>
        <td style={sTd}>{['目录','菜单','按钮'][m.type] || m.type}</td>
        <td style={sTd}>{m.permission || '-'}</td>
        <td style={sTd}><button style={sLink}>编辑</button><button style={sLink}>删除</button></td>
      </tr>,
      ...renderTree(items, m.menuId, level + 1),
    ]);

  return (
    <div style={{ padding: 24 }}>
      <h1>菜单管理</h1>
      <p>系统菜单权限管理 - 由 swagger2-doc-parser 自动生成</p>
      <div style={{ marginBottom: 16, display: 'flex', gap: 8 }}>
        <button style={sBtn} onClick={loadTree}>刷新</button>
        <button style={{ ...sBtn, background: '#52c41a' }}>新增菜单</button>
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead><tr style={{ background: '#fafafa' }}>
          <th style={sTh}>菜单名称</th><th style={sTh}>ID</th><th style={sTh}>路由</th>
          <th style={sTh}>图标</th><th style={sTh}>排序</th><th style={sTh}>类型</th>
          <th style={sTh}>权限标识</th><th style={sTh}>操作</th>
        </tr></thead>
        <tbody>
          {loading ? <tr><td colSpan={8} style={{ textAlign: 'center', padding: 20 }}>加载中...</td></tr>
          : renderTree(menus)}
        </tbody>
      </table>
    </div>
  );
};

const sBtn: React.CSSProperties = { padding:'6px 16px', color:'#fff', background:'#1890ff', border:'none', borderRadius:4, cursor:'pointer' };
const sTh: React.CSSProperties = { padding:12, borderBottom:'1px solid #e8e8e8', textAlign:'left', fontWeight:600 };
const sTd: React.CSSProperties = { padding:12, borderBottom:'1px solid #e8e8e8' };
const sLink: React.CSSProperties = { border:'none', background:'none', color:'#1890ff', cursor:'pointer', marginRight:8 };

export default MenuManagement;