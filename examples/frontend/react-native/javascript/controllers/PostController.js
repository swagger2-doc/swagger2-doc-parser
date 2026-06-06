
import request from '../utils/request';


export class PostController {

  static pagePath = '/api/post/page'
  /** Page query posts */
  static async page(headers) {
    return request(`/api/post/page`, {
      method: 'GET',
      data: null,
      headers
    })
  }
  static listPath = '/api/post/list'
  /** List posts */
  static async list(headers) {
    return request(`/api/post/list`, {
      method: 'GET',
      data: null,
      headers
    })
  }
}