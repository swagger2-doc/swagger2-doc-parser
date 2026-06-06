
import request from '../utils/request';


export class 部门管理 {

  static treePath = '/api/dept/tree'
  /** 部门树形结构 */
  static async tree(headers) {
    return request(`/api/dept/tree`, {
      method: 'GET',
      data: null,
      headers
    })
  }
  static {id}Path = '/api/dept/{id}'
  /** 根据ID查询部门 */
  static async {id}(id, headers) {
    return request(`/api/dept/${id}`, {
      method: 'GET',
      data: null,
      headers
    })
  }
  static {id}Path = '/api/dept/{id}'
  /** 删除部门 */
  static async {id}(id, headers) {
    return request(`/api/dept/${id}`, {
      method: 'DELETE',
      data: null,
      headers
    })
  }
  static deptPath = '/api/dept'
  /** 新增部门 */
  static async dept(data,headers) {
    return request(`/api/dept`, {
      method: 'POST',
      data: JSON.stringify(data),
      headers
    })
  }
}