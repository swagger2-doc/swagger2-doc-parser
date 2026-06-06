
import request from '../utils/request';


export class 菜单管理 {

  static treePath = '/api/menu/tree'
  /** 菜单树形结构 */
  static async tree(headers) {
    return request(`/api/menu/tree`, {
      method: 'GET',
      data: null,
      headers
    })
  }
  static {id}Path = '/api/menu/{id}'
  /** 根据ID查询菜单 */
  static async {id}(id, headers) {
    return request(`/api/menu/${id}`, {
      method: 'GET',
      data: null,
      headers
    })
  }
}