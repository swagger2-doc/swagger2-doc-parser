
import request from '@/utils/request';


export class DeptController {

  static treePath = '/api/dept/tree'
  /** Dept tree */
  static async tree(headers) {
    return request({
      url: `/api/dept/tree`,
      method: 'GET',
      
      header: headers,
    })
  }
  static deptPath = '/api/dept'
  /** Create dept */
  static async dept(headers) {
    return request({
      url: `/api/dept`,
      method: 'POST',
      
      header: headers,
    })
  }
}