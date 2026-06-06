/* eslint-disable */
import axios from '@/utils/http/axios';

export class 角色管理 {

  static pagePath: string = "/api/role/page";
  /** 角色分页查询 */
  static async page(page?: number, size?: number, headers?: any): Promise<any> {
    return axios.get(`/api/role/page`, {}, { headers });
  }
  static {id}Path: string = "/api/role/{id}";
  /** 根据ID查询角色 */
  static async {id}(id?: string, headers?: any): Promise<any> {
    return axios.get(`/api/role/${id}`, {}, { headers });
  }
  static {id}Path: string = "/api/role/{id}";
  /** 删除角色 */
  static async {id}(id?: string, headers?: any): Promise<any> {
    return axios.delete(`/api/role/${id}`, {}, { headers });
  }
  static rolePath: string = "/api/role";
  /** 新增角色 */
  static async role(headers?: any): Promise<any> {
    return axios.post(`/api/role`, {}, { headers });
  }
  static rolePath: string = "/api/role";
  /** 更新角色 */
  static async role(headers?: any): Promise<any> {
    return axios.put(`/api/role`, {}, { headers });
  }
  static listPath: string = "/api/role/list";
  /** 角色列表 */
  static async list(headers?: any): Promise<any> {
    return axios.get(`/api/role/list`, {}, { headers });
  }
}