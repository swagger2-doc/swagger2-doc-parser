
import request from '../utils/request';


export class RoleController {

  static pagePath = '/api/role/page'
  /** Page query roles */
  static async page(headers) {
    return request(`/api/role/page`, {
      method: 'GET',
      data: null,
      headers
    })
  }
  static listPath = '/api/role/list'
  /** List roles */
  static async list(headers) {
    return request(`/api/role/list`, {
      method: 'GET',
      data: null,
      headers
    })
  }
  static rolePath = '/api/role'
  /** Create role */
  static async role(data,headers) {
    return request(`/api/role`, {
      method: 'POST',
      data: JSON.stringify(data),
      headers
    })
  }
  static rolePath = '/api/role'
  /** Update role */
  static async role(data,headers) {
    return request(`/api/role`, {
      method: 'PUT',
      data: JSON.stringify(data),
      headers
    })
  }
}