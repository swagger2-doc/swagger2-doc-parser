/**
 * 部门请求参数验证
 */

function validateCreate(body) {
  const errors = [];
  if (!body.name) errors.push('name is required');
  return errors;
}

module.exports = { validateCreate };