
import request from '../utils/request';


export class 角色管理 {

  static pagePath = '/api/role/page'
  /** 角色分页查询 */
  static async page(page, size, headers) {
    return request(`/api/role/page?${param.name}=${page || '' }&${param.name}=${size || '' }`, {
      method: 'GET',
      data: null,
      headers
    })
  }
  static {id}Path = '/api/role/{id}'
  /** 根据ID查询角色 */
  static async {id}(id, headers) {
    return request(`/api/role/${id}`, {
      method: 'GET',
      data: null,
      headers
    })
  }
  static {id}Path = '/api/role/{id}'
  /** 删除角色 */
  static async {id}(id, headers) {
    return request(`/api/role/${id}`, {
      method: 'DELETE',
      data: null,
      headers
    })
  }
  static rolePath = '/api/role'
  /** 新增角色 */
  static async role(data,headers) {
    return request(`/api/role`, {
      method: 'POST',
      data: JSON.stringify(data),
      headers
    })
  }
  static rolePath = '/api/role'
  /** 更新角色 */
  static async role(data,headers) {
    return request(`/api/role`, {
      method: 'PUT',
      data: JSON.stringify(data),
      headers
    })
  }
  static listPath = '/api/role/list'
  /** 角色列表 */
  static async list(headers) {
    return request(`/api/role/list`, {
      method: 'GET',
      data: null,
      headers
    })
  }
}