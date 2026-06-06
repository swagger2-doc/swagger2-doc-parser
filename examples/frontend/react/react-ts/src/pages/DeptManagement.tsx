import React, { useEffect, useState } from 'react';
import { 部门管理 } from '../api/部门管理';

interface Dept { deptId: number; name: string; parentId: number; sortOrder: number; leader?: string; phone?: string; }

const DeptManagement: React.FC = () => {
  const [depts, setDepts] = useState<Dept[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => { loadTree(); }, []);

  const loadTree = async () => {
    setLoading(true);
    try { const res = await 部门管理.tree(); setDepts(res.data || []); }
    catch (err) { console.error(err); } finally { setLoading(false); }
  };

  const renderTree = (items: Dept[], parentId: number = 0, level: number = 0): JSX.Element[] =>
    items.filter(d => d.parentId === parentId).map(d => [
      <tr key={d.deptId}>
        <td style={sTd}>{'  '.repeat(level)}{d.name}</td>
        <td style={sTd}>{d.deptId}</td>
        <td style={sTd}>{d.parentId}</td>
        <td style={sTd}>{d.sortOrder}</td>
        <td style={sTd}>{d.leader || '-'}</td>
        <td style={sTd}>{d.phone || '-'}</td>
        <td style={sTd}><button style={sLink}>编辑</button><button style={sLink}>删除</button></td>
      </tr>,
      ...renderTree(items, d.deptId, level + 1),
    ]);

  return (
    <div style={{ padding: 24 }}>
      <h1>组织管理</h1>
      <p>系统组织架构管理 - 由 swagger2-doc-parser 自动生成</p>
      <div style={{ marginBottom: 16, display: 'flex', gap: 8 }}>
        <input placeholder="部门名称" style={sInput} />
        <button style={sBtn} onClick={loadTree}>查询</button>
        <button style={{ ...sBtn, background: '#52c41a' }}>新增部门</button>
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead><tr style={{ background: '#fafafa' }}>
          <th style={sTh}>部门名称</th><th style={sTh}>ID</th><th style={sTh}>父级ID</th>
          <th style={sTh}>排序</th><th style={sTh}>负责人</th><th style={sTh}>电话</th><th style={sTh}>操作</th>
        </tr></thead>
        <tbody>
          {loading ? <tr><td colSpan={7} style={{ textAlign: 'center', padding: 20 }}>加载中...</td></tr>
          : renderTree(depts)}
        </tbody>
      </table>
    </div>
  );
};

const sInput: React.CSSProperties = { padding: '6px 12px', border: '1px solid #d9d9d9', borderRadius: 4, fontSize: 14 };
const sBtn: React.CSSProperties = { padding: '6px 16px', color: '#fff', background: '#1890ff', border: 'none', borderRadius: 4, cursor: 'pointer' };
const sTh: React.CSSProperties = { padding: 12, borderBottom: '1px solid #e8e8e8', textAlign: 'left', fontWeight: 600 };
const sTd: React.CSSProperties = { padding: 12, borderBottom: '1px solid #e8e8e8' };
const sLink: React.CSSProperties = { border: 'none', background: 'none', color: '#1890ff', cursor: 'pointer', marginRight: 8 };

export default DeptManagement;