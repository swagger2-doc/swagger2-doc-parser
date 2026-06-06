
const request = require('../../utils/request');


class MenuController {

  static tree() {
    return request({
      url: `/api/menu/tree`,
      method: 'GET',
      
    })
  }
}

module.exports = new MenuController();