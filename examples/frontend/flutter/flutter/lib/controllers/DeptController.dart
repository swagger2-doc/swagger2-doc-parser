
import 'dart:async';
import '../services/api_service.dart';


class DeptController {

  /// Dept tree
  Future<dynamic> tree([dynamic headers]) async {
    final response = await ApiService.get('/api/dept/tree', headers);
    return response;
  }
  /// Create dept
  Future<dynamic> dept([dynamic headers]) async {
    final response = await ApiService.post('/api/dept', null, headers);
    return response;
  }
}