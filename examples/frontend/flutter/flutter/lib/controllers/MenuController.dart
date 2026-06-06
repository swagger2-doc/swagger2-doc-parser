
import 'dart:async';
import '../services/api_service.dart';


class MenuController {

  /// Menu tree
  Future<dynamic> tree([dynamic headers]) async {
    final response = await ApiService.get('/api/menu/tree', headers);
    return response;
  }
}