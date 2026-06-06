
import axios from '@/utils/http/axios';


export class UserController {

  static pagePath: string = '/api/user/page';
  /** Page query users */
  static async page(headers?: any): Promise<any> {
    return axios.get(`/api/user/page`, {
      method: 'GET',
      data: {},
      headers
    });
  }
  static listPath: string = '/api/user/list';
  /** List users */
  static async list(headers?: any): Promise<any> {
    return axios.get(`/api/user/list`, {
      method: 'GET',
      data: {},
      headers
    });
  }
  static userPath: string = '/api/user';
  /** Create user */
  static async user(headers?: any): Promise<any> {
    return axios.post(`/api/user`, {
      method: 'POST',
      data: {},
      headers
    });
  }
  static userPath: string = '/api/user';
  /** Update user */
  static async user(headers?: any): Promise<any> {
    return axios.put(`/api/user`, {
      method: 'PUT',
      data: {},
      headers
    });
  }
}