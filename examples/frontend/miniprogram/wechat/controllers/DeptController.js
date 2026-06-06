
const request = require('../../utils/request');


class DeptController {

  static tree() {
    return request({
      url: `/api/dept/tree`,
      method: 'GET',
      
    })
  }
  static dept() {
    return request({
      url: `/api/dept`,
      method: 'POST',
      
    })
  }
}

module.exports = new DeptController();