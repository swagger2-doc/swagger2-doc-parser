
const request = require('../../utils/request');


class 岗位管理 {

  static page(page, size, ) {
    return request({
      url: `/api/post/page?${param.name}=${page || '' }&${param.name}=${size || '' }`,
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

module.exports = new 岗位管理();