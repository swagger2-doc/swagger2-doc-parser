
import request from '@/utils/request';


export class PostController {

  static pagePath = '/api/post/page'
  /** Page query posts */
  static async page(headers) {
    return request({
      url: `/api/post/page`,
      method: 'GET',
      
      header: headers,
    })
  }
  static listPath = '/api/post/list'
  /** List posts */
  static async list(headers) {
    return request({
      url: `/api/post/list`,
      method: 'GET',
      
      header: headers,
    })
  }
}