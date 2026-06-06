const request = (url, data = {}, method = 'GET') => {
  return new Promise((resolve, reject) => {
    wx.request({
      url: `http://localhost:8080${url}`,
      data,
      method,
      header: { 'content-type': 'application/json' },
      success: res => resolve(res.data),
      fail: reject
    });
  });
};
module.exports = request;
