
import axios from '@/utils/http/axios';


export class MenuController {

  static treePath: string = '/api/menu/tree';
  /** Menu tree */
  static async tree(headers?: any): Promise<any> {
    return axios.get(`/api/menu/tree`, {
      method: 'GET',
      data: {},
      headers
    });
  }
}