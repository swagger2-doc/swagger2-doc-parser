
import request from '../utils/request';


export class 用户管理 {

  static pagePath = '/api/user/page'
  /** 用户分页查询 */
  static async page(page, size, headers) {
    return request(`/api/user/page?${param.name}=${page || '' }&${param.name}=${size || '' }`, {
      method: 'GET',
      data: null,
      headers
    })
  }
  static {id}Path = '/api/user/{id}'
  /** 根据ID查询用户 */
  static async {id}(id, headers) {
    return request(`/api/user/${id}`, {
      method: 'GET',
      data: null,
      headers
    })
  }
  static {id}Path = '/api/user/{id}'
  /** 删除用户 */
  static async {id}(id, headers) {
    return request(`/api/user/${id}`, {
      method: 'DELETE',
      data: null,
      headers
    })
  }
  static userPath = '/api/user'
  /** 新增用户 */
  static async user(data,headers) {
    return request(`/api/user`, {
      method: 'POST',
      data: JSON.stringify(data),
      headers
    })
  }
  static userPath = '/api/user'
  /** 更新用户 */
  static async user(data,headers) {
    return request(`/api/user`, {
      method: 'PUT',
      data: JSON.stringify(data),
      headers
    })
  }
}