
import request from '@/utils/request';


export class MenuController {

  static treePath = '/api/menu/tree'
  /** Menu tree */
  static async tree(headers) {
    return request({
      url: `/api/menu/tree`,
      method: 'GET',
      
      header: headers,
    })
  }
}