
import axios from '@/utils/http/axios';


export class RoleController {

  static pagePath: string = '/api/role/page';
  /** Page query roles */
  static async page(headers?: any): Promise<any> {
    return axios.get(`/api/role/page`, {
      method: 'GET',
      data: {},
      headers
    });
  }
  static listPath: string = '/api/role/list';
  /** List roles */
  static async list(headers?: any): Promise<any> {
    return axios.get(`/api/role/list`, {
      method: 'GET',
      data: {},
      headers
    });
  }
  static rolePath: string = '/api/role';
  /** Create role */
  static async role(headers?: any): Promise<any> {
    return axios.post(`/api/role`, {
      method: 'POST',
      data: {},
      headers
    });
  }
  static rolePath: string = '/api/role';
  /** Update role */
  static async role(headers?: any): Promise<any> {
    return axios.put(`/api/role`, {
      method: 'PUT',
      data: {},
      headers
    });
  }
}