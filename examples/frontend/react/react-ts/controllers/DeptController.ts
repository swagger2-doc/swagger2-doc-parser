
import axios from '@/utils/http/axios';


export class DeptController {

  static treePath: string = '/api/dept/tree';
  /** Dept tree */
  static async tree(headers?: any): Promise<any> {
    return axios.get(`/api/dept/tree`, {
      method: 'GET',
      data: {},
      headers
    });
  }
  static deptPath: string = '/api/dept';
  /** Create dept */
  static async dept(headers?: any): Promise<any> {
    return axios.post(`/api/dept`, {
      method: 'POST',
      data: {},
      headers
    });
  }
}