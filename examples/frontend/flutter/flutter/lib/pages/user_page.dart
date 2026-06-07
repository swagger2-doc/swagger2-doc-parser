import 'package:flutter/material.dart';
import '../controllers/UserController.dart';

class UserPage extends StatefulWidget {
  @override
  _UserPageState createState() => _UserPageState();
}

class _UserPageState extends State<UserPage> {
  final UserController _controller = UserController();
  List<dynamic> _users = [];
  bool _loading = false;

  @override
  void initState() { super.initState(); _loadData(); }

  Future<void> _loadData() async {
    setState(() => _loading = true);
    try {
      final res = await _controller.page({});
      setState(() => _users = res['data'] ?? []);
    } catch (e) { print(e); }
    setState(() => _loading = false);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('用户管理')),
      body: _loading ? Center(child: CircularProgressIndicator())
          : ListView.builder(itemCount: _users.length,
              itemBuilder: (ctx, i) => ListTile(
                title: Text(_users[i]['username'] ?? ''),
                subtitle: Text('${_users[i]['nickname']} - ${_users[i]['mobile']}'),
                trailing: Text(_users[i]['status'] == 1 ? '启用' : '禁用'),
              )),
    );
  }
}
