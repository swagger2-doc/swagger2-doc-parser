// React Native JavaScript 配置示例
export default {
  DEFINITION_FILE_EXT: 'js',
  shouldGenDefinition: false,

  classTmpl(ClassName, ClassMethods, REFS) {
    return `
import request from '../utils/request';
${REFS}

export class ${ClassName} {
${ClassMethods}
}`;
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
  static ${api.operationId}Path = '${api.path}'
  /** ${api.summary || ''} */
  static async ${api.operationId}(${paramsArgs.join('')}${queryArgs.join('')}${ParseBodyParam}headers) {
    return request(\`${_url}\`, {
      method: '${api.method.toUpperCase()}',
      ${!ParseBodyParam ? 'data: null,' : 'data: JSON.stringify(data),'}
      headers
    })
  }`;
  },
};