import 'dart:convert';
import 'package:http/http.dart' as http;

class ApiService {
  static const String baseUrl = '';

  static String url(String path) => '$baseUrl$path';

  static Future<Map<String, dynamic>> get(String path,
      [Map<String, String>? headers]) async {
    final response = await http.get(Uri.parse(url(path)),
        headers: headers ?? getHeader());
    if (response.statusCode == 200) {
      return json.decode(response.body);
    }
    throw Exception('Request failed: ${response.statusCode}');
  }

  static Future<Map<String, dynamic>> post(String path,
      [dynamic data, Map<String, String>? headers]) async {
    final response = await http.post(Uri.parse(url(path)),
        headers: headers ?? getHeader(), body: json.encode(data));
    if (response.statusCode == 200) {
      return json.decode(response.body);
    }
    throw Exception('Request failed: ${response.statusCode}');
  }

  static Future<Map<String, dynamic>> put(String path,
      [dynamic data, Map<String, String>? headers]) async {
    final response = await http.put(Uri.parse(url(path)),
        headers: headers ?? getHeader(), body: json.encode(data));
    if (response.statusCode == 200) {
      return json.decode(response.body);
    }
    throw Exception('Request failed: ${response.statusCode}');
  }

  static Future<Map<String, dynamic>> delete(String path,
      [Map<String, String>? headers]) async {
    final response = await http.delete(Uri.parse(url(path)),
        headers: headers ?? getHeader());
    if (response.statusCode == 200) {
      return json.decode(response.body);
    }
    throw Exception('Request failed: ${response.statusCode}');
  }

  static Map<String, String> getHeader() {
    return {
      'Content-Type': 'application/json',
    };
  }
}