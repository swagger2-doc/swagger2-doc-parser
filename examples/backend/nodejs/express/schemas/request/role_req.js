/**
 * 角色请求参数验证
 */

function validateCreate(body) {
  const errors = [];
  if (!body.roleName) errors.push('roleName is required');
  if (!body.roleCode) errors.push('roleCode is required');
  return errors;
}

function validateUpdate(body) {
  const errors = [];
  if (!body.roleId) errors.push('roleId is required');
  return errors;
}

module.exports = { validateCreate, validateUpdate };