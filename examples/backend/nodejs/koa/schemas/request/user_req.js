/**
 * 用户请求参数验证
 */

/** 创建用户参数 */
function validateCreate(body) {
  const errors = [];
  if (!body.username) errors.push('username is required');
  if (!body.password) errors.push('password is required');
  return errors;
}

/** 更新用户参数 */
function validateUpdate(body) {
  const errors = [];
  if (!body.userId) errors.push('userId is required');
  return errors;
}

module.exports = { validateCreate, validateUpdate };