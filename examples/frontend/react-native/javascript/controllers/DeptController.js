
import request from '../utils/request';


export class DeptController {

  static treePath = '/api/dept/tree'
  /** Dept tree */
  static async tree(headers) {
    return request(`/api/dept/tree`, {
      method: 'GET',
      data: null,
      headers
    })
  }
  static deptPath = '/api/dept'
  /** Create dept */
  static async dept(headers) {
    return request(`/api/dept`, {
      method: 'POST',
      data: null,
      headers
    })
  }
}