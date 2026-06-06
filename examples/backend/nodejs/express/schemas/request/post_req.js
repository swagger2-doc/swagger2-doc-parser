/**
 * 岗位请求参数验证
 */

function validateCreate(body) {
  const errors = [];
  if (!body.postName) errors.push('postName is required');
  if (!body.postCode) errors.push('postCode is required');
  return errors;
}

module.exports = { validateCreate };