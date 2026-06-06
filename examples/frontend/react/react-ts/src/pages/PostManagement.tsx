import React, { useEffect, useState } from 'react';
import { 岗位管理 } from '../api/岗位管理';

interface Post { postId: number; postName: string; postCode: string; postSort: number; }

const PostManagement: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => { loadPosts(); }, []);

  const loadPosts = async () => {
    setLoading(true);
    try { const res = await 岗位管理.page(); setPosts(res.data || []); }
    catch (err) { console.error(err); } finally { setLoading(false); }
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>岗位管理</h1>
      <p>系统岗位管理 - 由 swagger2-doc-parser 自动生成</p>
      <div style={{ marginBottom: 16, display: 'flex', gap: 8 }}>
        <input placeholder="岗位名称" style={sInput} /><input placeholder="岗位编码" style={sInput} />
        <button style={sBtn} onClick={loadPosts}>查询</button>
        <button style={{ ...sBtn, background: '#52c41a' }}>新增岗位</button>
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead><tr style={{ background: '#fafafa' }}>
          <th style={sTh}>ID</th><th style={sTh}>岗位名称</th><th style={sTh}>岗位编码</th>
          <th style={sTh}>排序</th><th style={sTh}>操作</th>
        </tr></thead>
        <tbody>
          {loading ? <tr><td colSpan={5} style={{ textAlign: 'center', padding: 20 }}>加载中...</td></tr>
          : posts.map(p => <tr key={p.postId}>
            <td style={sTd}>{p.postId}</td><td style={sTd}>{p.postName}</td>
            <td style={sTd}>{p.postCode}</td><td style={sTd}>{p.postSort}</td>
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

export default PostManagement;