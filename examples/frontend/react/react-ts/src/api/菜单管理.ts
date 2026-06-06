/* eslint-disable */
import axios from '@/utils/http/axios';

export class 菜单管理 {

  static treePath: string = "/api/menu/tree";
  /** 菜单树形结构 */
  static async tree(headers?: any): Promise<any> {
    return axios.get(`/api/menu/tree`, {}, { headers });
  }
  static {id}Path: string = "/api/menu/{id}";
  /** 根据ID查询菜单 */
  static async {id}(id?: string, headers?: any): Promise<any> {
    return axios.get(`/api/menu/${id}`, {}, { headers });
  }
}