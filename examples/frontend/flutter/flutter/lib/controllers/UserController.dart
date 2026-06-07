
import 'dart:async';
import '../services/api_service.dart';


class UserController {

  /// Page query users
  Future<dynamic> page([dynamic headers]) async {
    final response = await ApiService.get('/api/user/page', headers);
    return response;
  }
  /// List users
  Future<dynamic> list([dynamic headers]) async {
    final response = await ApiService.get('/api/user/list', headers);
    return response;
  }
  /// Create user
  Future<dynamic> create([dynamic headers]) async {
    final response = await ApiService.post('/api/user', null, headers);
    return response;
  }
  /// Update user
  Future<dynamic> update([dynamic headers]) async {
    final response = await ApiService.put('/api/user', null, headers);
    return response;
  }
}