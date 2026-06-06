/* eslint-disable */
import axios from '@/utils/http/axios';

export class 岗位管理 {

  static pagePath: string = "/api/post/page";
  /** 岗位分页查询 */
  static async page(page?: number, size?: number, headers?: any): Promise<any> {
    return axios.get(`/api/post/page`, {}, { headers });
  }
  static listPath: string = "/api/post/list";
  /** 岗位列表 */
  static async list(headers?: any): Promise<any> {
    return axios.get(`/api/post/list`, {}, { headers });
  }
}