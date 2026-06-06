
import request from '@/utils/request';


export class RoleController {

  static pagePath = '/api/role/page'
  /** Page query roles */
  static async page(headers) {
    return request({
      url: `/api/role/page`,
      method: 'GET',
      
      header: headers,
    })
  }
  static listPath = '/api/role/list'
  /** List roles */
  static async list(headers) {
    return request({
      url: `/api/role/list`,
      method: 'GET',
      
      header: headers,
    })
  }
  static rolePath = '/api/role'
  /** Create role */
  static async role(data,headers) {
    return request({
      url: `/api/role`,
      method: 'POST',
      data,
      header: headers,
    })
  }
  static rolePath = '/api/role'
  /** Update role */
  static async role(data,headers) {
    return request({
      url: `/api/role`,
      method: 'PUT',
      data,
      header: headers,
    })
  }
}