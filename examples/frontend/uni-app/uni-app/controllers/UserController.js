
import request from '@/utils/request';


export class UserController {

  static pagePath = '/api/user/page'
  /** Page query users */
  static async page(headers) {
    return request({
      url: `/api/user/page`,
      method: 'GET',
      
      header: headers,
    })
  }
  static listPath = '/api/user/list'
  /** List users */
  static async list(headers) {
    return request({
      url: `/api/user/list`,
      method: 'GET',
      
      header: headers,
    })
  }
  static userPath = '/api/user'
  /** Create user */
  static async user(data,headers) {
    return request({
      url: `/api/user`,
      method: 'POST',
      data,
      header: headers,
    })
  }
  static userPath = '/api/user'
  /** Update user */
  static async user(data,headers) {
    return request({
      url: `/api/user`,
      method: 'PUT',
      data,
      header: headers,
    })
  }
}