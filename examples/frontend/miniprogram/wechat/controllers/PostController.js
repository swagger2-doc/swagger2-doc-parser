
const request = require('../../utils/request');


class PostController {

  static page() {
    return request({
      url: `/api/post/page`,
      method: 'GET',
      
    })
  }
  static list() {
    return request({
      url: `/api/post/list`,
      method: 'GET',
      
    })
  }
}

module.exports = new PostController();