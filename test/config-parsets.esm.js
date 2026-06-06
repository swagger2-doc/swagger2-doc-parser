export default {
  DEFINITION_FILE_EXT: 'ts',
  shouldGenDefinition: true,

  DEFINITION_INTERFACE_DEFINE: `
export abstract class Definition {
  initWithObject?(fields: any) {
    Object.keys(fields).forEach(key=> { this[key] = fields[key]; });
  }
  toObject?() {
    var obj = {};
    Object.keys(this).forEach(key=> { obj[key] = this[key]; });
    return obj;
  }
}
`,

  definitionClassTmpl(CLASS_NAME, CLASS_REFS, PROPERTIES) {
    return `import { Definition } from './Definition';
${CLASS_REFS}
export class ${CLASS_NAME} extends Definition {
  ${PROPERTIES}
}
`;
  },

  definitionClassRefsTmpl(REFS) {
    return REFS.map(ref => ref ? `import type { ${ref} } from './${ref}';\n` : '').join('');
  },

  definitionPropertiesTmpl(definition) {
    return Object.keys(definition.properties || {}).map(propertyName => {
      const property = definition.properties[propertyName];
      const desc = property.description ? `  /** ${property.description} */\n` : '';
      if (property.$ref) {
        const className = definition.findRef(property.$ref)?.className ?? 'any';
        return `${desc}  ${propertyName}?: ${className};\n`;
      }
      switch (property.type) {
        case 'string': return `${desc}  ${propertyName}?: string;\n`;
        case 'integer': return `${desc}  ${propertyName}?: number;\n`;
        case 'number': return `${desc}  ${propertyName}?: number;\n`;
        case 'array':
          const itemType = property.items?.$ref
            ? (definition.findRef(property.items.$ref)?.className ?? 'any')
            : 'any';
          return `${desc}  ${propertyName}?: ${itemType}[];\n`;
        default: return `${desc}  ${propertyName}?: any;\n`;
      }
    }).join('');
  },

  classTmpl(ClassName, ClassMethods, REFS) {
    return `/* eslint-disable */
import axios from '@/utils/http/axios';
${REFS}
export class ${ClassName} {
${ClassMethods}
}`;
  },

  methodTmpl(api) {
    const params = (api.path.match(/(\{\w+\})/gm) || []);
    let _url = (api.basePath || '') + api.path;
    const paramsArgs = params.map(p => {
      const pName = p.replace(/[\{\}]/g, '');
      _url = _url.replace(p, '${' + pName + '}');
      return `${pName}?: string, `;
    });
    const queryArgs = [];
    (api.queryParams || []).forEach(param => {
      switch (param.format) {
        case 'string': queryArgs.push(`${param.name}?: string, `); break;
        case 'integer': queryArgs.push(`${param.name}?: number, `); break;
        default: queryArgs.push(`${param.name}?: any, `); break;
      }
    });
    const ResponseParam = api.parseResponseTs?.() || 'any';
    const ParseBodyParam = api.parseBodyParamTs?.() || '';
    return `
  static ${api.operationId}Path: string = "${api.path}";
  /** ${api.summary || ''} */
  static async ${api.operationId}(${paramsArgs.join('')}${queryArgs.join('')}${ParseBodyParam}headers?: any): Promise<${ResponseParam}> {
    return axios.${api.method}(\`${_url}\`, ${!ParseBodyParam ? '{}' : 'data'}, { headers });
  }`;
  },
};