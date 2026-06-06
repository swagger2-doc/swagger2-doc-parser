
import 'dart:async';
import '../services/api_service.dart';


class PostController {

  /// Page query posts
  Future<dynamic> page([dynamic headers]) async {
    final response = await ApiService.get('/api/post/page', headers);
    return response;
  }
  /// List posts
  Future<dynamic> list([dynamic headers]) async {
    final response = await ApiService.get('/api/post/list', headers);
    return response;
  }
}