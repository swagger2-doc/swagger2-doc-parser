
import axios from '@/utils/http/axios';


export class PostController {

  static pagePath: string = '/api/post/page';
  /** Page query posts */
  static async page(headers?: any): Promise<any> {
    return axios.get(`/api/post/page`, {
      method: 'GET',
      data: {},
      headers
    });
  }
  static listPath: string = '/api/post/list';
  /** List posts */
  static async list(headers?: any): Promise<any> {
    return axios.get(`/api/post/list`, {
      method: 'GET',
      data: {},
      headers
    });
  }
}