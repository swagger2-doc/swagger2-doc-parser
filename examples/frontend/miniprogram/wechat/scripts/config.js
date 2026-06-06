// 微信小程序配置示例
export default {
  DEFINITION_FILE_EXT: 'js',
  shouldGenDefinition: false,

  classTmpl(ClassName, ClassMethods, REFS) {
    return `
const request = require('../../utils/request');
${REFS}

class ${ClassName} {
${ClassMethods}
}

module.exports = new ${ClassName}();`;
  },

  methodTmpl(api) {
    const params = (api.path.match(/(\{\w+\})/gm) || []);
    let _url = api.basePath + api.path;
    const paramsArgs = params.map(p => {
      const pName = p.replace(/[\{\}]/g, '');
      _url = _url.replace(p, '\${' + pName + '}');
      return `${pName}, `;
    });

    const queryArgs = [];
    const queryStrArray = [];
    (api.queryParams || []).forEach(param => {
      queryStrArray.push(`\${param.name}=\$\{${param.name} || '' \}`);
      queryArgs.push(`${param.name}, `);
    });
    if (queryStrArray.length) _url += '?' + queryStrArray.join('&');

    const ParseBodyParam = api.parseBodyParamJs?.() || '';

    return `
  static ${api.operationId}(${paramsArgs.join('')}${queryArgs.join('')}${ParseBodyParam}) {
    return request({
      url: \`${_url}\`,
      method: '${api.method.toUpperCase()}',
      ${!ParseBodyParam ? '' : 'data,'}
    })
  }`;
  },
};