import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { 用户管理 } from '../api/用户管理';

const UserListScreen = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => { loadUsers(); }, []);

  const loadUsers = async () => {
    setLoading(true);
    try { const res = await 用户管理.page({}); setUsers(res.data || []); }
    catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const renderItem = ({ item }) => (
    <View style={styles.row}>
      <Text style={styles.cell}>{item.userId}</Text>
      <Text style={styles.cell}>{item.username}</Text>
      <Text style={styles.cell}>{item.nickname}</Text>
      <Text style={styles.cell}>{item.mobile}</Text>
      <Text style={[styles.cell, { color: item.status === 1 ? '#52c41a' : '#ff4d4f' }]}>
        {item.status === 1 ? '启用' : '禁用'}
      </Text>
      <TouchableOpacity style={styles.link}><Text>编辑</Text></TouchableOpacity>
      <TouchableOpacity style={styles.link}><Text>删除</Text></TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>用户管理</Text>
      <Text style={styles.desc}>由 swagger2-doc-parser 自动生成</Text>
      <View style={styles.searchBar}>
        <TouchableOpacity style={styles.btn} onPress={loadUsers}><Text>查询</Text></TouchableOpacity>
        <TouchableOpacity style={[styles.btn, { backgroundColor: '#52c41a' }]}><Text>新增</Text></TouchableOpacity>
      </View>
      {loading ? <ActivityIndicator /> : (
        <FlatList data={users} keyExtractor={item => String(item.userId)} renderItem={renderItem}
          ListHeaderComponent={() => (
            <View style={styles.header}>
              <Text style={[styles.cell, styles.th]}>ID</Text>
              <Text style={[styles.cell, styles.th]}>用户名</Text>
              <Text style={[styles.cell, styles.th]}>昵称</Text>
              <Text style={[styles.cell, styles.th]}>手机号</Text>
              <Text style={[styles.cell, styles.th]}>状态</Text>
              <Text style={[styles.cell, styles.th]}>操作</Text>
            </View>
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold' },
  desc: { fontSize: 12, color: '#999', marginBottom: 12 },
  searchBar: { flexDirection: 'row', marginBottom: 12 },
  btn: { padding: '8px 16px', backgroundColor: '#1890ff', borderRadius: 4, marginRight: 8 },
  header: { flexDirection: 'row', backgroundColor: '#fafafa', padding: 8 },
  row: { flexDirection: 'row', padding: 8, borderBottomWidth: 1, borderBottomColor: '#e8e8e8' },
  cell: { flex: 1, fontSize: 14 },
  th: { fontWeight: '600' },
  link: { marginRight: 8, color: '#1890ff' },
});

export default UserListScreen;