// React TypeScript 配置示例
export default {
  DEFINITION_FILE_EXT: 'ts',
  shouldGenDefinition: true,

  DEFINITION_INTERFACE_DEFINE: `
export interface Definition {
  [key: string]: any;
}
`,

  definitionClassTmpl(CLASS_NAME, CLASS_REFS, PROPERTIES) {
    return `
${CLASS_REFS}
export interface ${CLASS_NAME} {
  ${PROPERTIES}
}
`;
  },

  definitionClassRefsTmpl(REFS) {
    return REFS.map(ref => ref ? `import type { ${ref} } from './${ref}';\n` : '').join('');
  },

  definitionPropertiesTmpl(definition) {
    return Object.keys(definition.properties || {}).map(prop => {
      const p = definition.properties[prop];
      if (p.$ref) return `\t${prop}?: ${definition.findRef(p.$ref)?.className ?? 'any'};\n`;
      switch (p.type) {
        case 'string': return `\t${prop}?: string;\n`;
        case 'integer': return `\t${prop}?: number;\n`;
        case 'number': return `\t${prop}?: number;\n`;
        case 'array':
          return `\t${prop}?: ${p.items?.$ref ? definition.findRef(p.items.$ref)?.className ?? 'any' : 'any'}[];\n`;
        default: return `\t${prop}?: any;\n`;
      }
    }).join('');
  },

  classTmpl(ClassName, ClassMethods, REFS) {
    return `
import axios from '@/utils/http/axios';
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
      return `${pName}?: string, `;
    });

    const queryArgs = [];
    const queryStrArray = [];
    (api.queryParams || []).forEach(param => {
      queryStrArray.push(`\${param.name}=\$\{${param.name} ?? "" \}`);
      queryArgs.push(`${param.name}?: any, `);
    });
    if (queryStrArray.length) _url += '?' + queryStrArray.join('&');

    const ResponseParam = api.parseResponseTs?.() || 'any';
    const ParseBodyParam = api.parseBodyParamTs?.() || '';
    const Method = api.method.toUpperCase();

    return `
  static ${api.operationId}Path: string = '${api.path}';
  /** ${api.summary || ''} */
  static async ${api.operationId}(${paramsArgs.join('')}${queryArgs.join('')}${ParseBodyParam}headers?: any): Promise<${ResponseParam}> {
    return axios.${api.method}(\`${_url}\`, {
      method: '${Method}',
      ${!ParseBodyParam ? 'data: {},' : ''}
      headers
    });
  }`;
  },
};