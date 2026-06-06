
import request from '../utils/request';


export class 岗位管理 {

  static pagePath = '/api/post/page'
  /** 岗位分页查询 */
  static async page(page, size, headers) {
    return request(`/api/post/page?${param.name}=${page || '' }&${param.name}=${size || '' }`, {
      method: 'GET',
      data: null,
      headers
    })
  }
  static listPath = '/api/post/list'
  /** 岗位列表 */
  static async list(headers) {
    return request(`/api/post/list`, {
      method: 'GET',
      data: null,
      headers
    })
  }
}