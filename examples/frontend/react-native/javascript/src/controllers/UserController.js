
import request from '../utils/request';


export class UserController {

  static pagePath = '/api/user/page'
  /** Page query users */
  static async page(headers) {
    return request(`/api/user/page`, {
      method: 'GET',
      data: null,
      headers
    })
  }
  static listPath = '/api/user/list'
  /** List users */
  static async list(headers) {
    return request(`/api/user/list`, {
      method: 'GET',
      data: null,
      headers
    })
  }
  static userPath = '/api/user'
  /** Create user */
  static async user(data,headers) {
    return request(`/api/user`, {
      method: 'POST',
      data: JSON.stringify(data),
      headers
    })
  }
  static userPath = '/api/user'
  /** Update user */
  static async user(data,headers) {
    return request(`/api/user`, {
      method: 'PUT',
      data: JSON.stringify(data),
      headers
    })
  }
}