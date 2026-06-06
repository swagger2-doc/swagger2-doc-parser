/* eslint-disable */
import axios from '@/utils/http/axios';

export class 用户管理 {

  static pagePath: string = "/api/user/page";
  /** 用户分页查询 */
  static async page(page?: number, size?: number, headers?: any): Promise<any> {
    return axios.get(`/api/user/page`, {}, { headers });
  }
  static {id}Path: string = "/api/user/{id}";
  /** 根据ID查询用户 */
  static async {id}(id?: string, headers?: any): Promise<any> {
    return axios.get(`/api/user/${id}`, {}, { headers });
  }
  static {id}Path: string = "/api/user/{id}";
  /** 删除用户 */
  static async {id}(id?: string, headers?: any): Promise<any> {
    return axios.delete(`/api/user/${id}`, {}, { headers });
  }
  static userPath: string = "/api/user";
  /** 新增用户 */
  static async user(headers?: any): Promise<any> {
    return axios.post(`/api/user`, {}, { headers });
  }
  static userPath: string = "/api/user";
  /** 更新用户 */
  static async user(headers?: any): Promise<any> {
    return axios.put(`/api/user`, {}, { headers });
  }
}