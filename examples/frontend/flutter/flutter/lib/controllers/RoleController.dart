
import 'dart:async';
import '../services/api_service.dart';


class RoleController {

  /// Page query roles
  Future<dynamic> page([dynamic headers]) async {
    final response = await ApiService.get('/api/role/page', headers);
    return response;
  }
  /// List roles
  Future<dynamic> list([dynamic headers]) async {
    final response = await ApiService.get('/api/role/list', headers);
    return response;
  }
  /// Create role
  Future<dynamic> create([dynamic headers]) async {
    final response = await ApiService.post('/api/role', null, headers);
    return response;
  }
  /// Update role
  Future<dynamic> update([dynamic headers]) async {
    final response = await ApiService.put('/api/role', null, headers);
    return response;
  }
}