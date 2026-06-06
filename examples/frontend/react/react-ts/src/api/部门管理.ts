/* eslint-disable */
import axios from '@/utils/http/axios';

export class 部门管理 {

  static treePath: string = "/api/dept/tree";
  /** 部门树形结构 */
  static async tree(headers?: any): Promise<any> {
    return axios.get(`/api/dept/tree`, {}, { headers });
  }
  static {id}Path: string = "/api/dept/{id}";
  /** 根据ID查询部门 */
  static async {id}(id?: string, headers?: any): Promise<any> {
    return axios.get(`/api/dept/${id}`, {}, { headers });
  }
  static {id}Path: string = "/api/dept/{id}";
  /** 删除部门 */
  static async {id}(id?: string, headers?: any): Promise<any> {
    return axios.delete(`/api/dept/${id}`, {}, { headers });
  }
  static deptPath: string = "/api/dept";
  /** 新增部门 */
  static async dept(headers?: any): Promise<any> {
    return axios.post(`/api/dept`, {}, { headers });
  }
}