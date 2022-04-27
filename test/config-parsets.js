var DEFINITION_FILE_EXT = 'ts'

var DEFINITION_INTERFACE_DEFINE = `
export abstract class Definition {
  page?: number;
  limit?: number;

  initWithObject(fields: any) {
    Object.keys(fields).forEach(key=> {
        let value = fields[key];
        this[key] = value;
      });
  }

  toObject() {
    var obj = {};
    Object.keys(this).forEach(key=> {
      let value = this[key];
      obj[key] = value;
    });
    return obj;
  }
}
`

function definitionClassTmpl(CLASS_NAME, CLASS_REFS, PROPERTIES) {
  return `
import { Definition } from './Definition';
${CLASS_REFS}
export class ${CLASS_NAME} extends Definition {
  ${PROPERTIES}
}
  `
}

function definitionClassRefsTmpl(REFS) {
  return REFS.map((ref) => {
    if (!ref) return ''
    var list = ref.split('/')
    var className = list[list.length - 1]
    return `import type { ${className} } from './${ref}';\n`
  }).join('')
}

function definitionPropertiesTmpl(definition) {
  return `
${(() => {
  return Object.keys(definition.properties || {})
    .map((propertyName) => {
      var property = definition.properties[propertyName]
      var desc = property.description ? `\t/// ${property.description}\n` : ''
      if (property.$ref) {
        var className = definition.findRef(property.$ref).className
        return `${desc}\t${propertyName}?: ${className};\n`
      }
      if (property.enum) {
        desc += `\t/// 枚举值: ${property.enum.toString()}\n`
      }
      switch (property.type) {
        case 'string':
          return `${desc}\t${propertyName}?: string;\n`
        case 'integer':
          return `${desc}\t${propertyName}?: number;\n`
        case 'float':
        case 'number':
          return `${desc}\t${propertyName}?: number;\n`
        case 'array':
          var className = property.items.$ref
            ? definition.findRef(property.items.$ref).className
            : 'any'
          return `${desc}\t${propertyName}?: ${className}[];\n`
        default:
          return `${desc}\t${propertyName}?: any;\n`
      }
    })
    .join('')
})()}
  `
}

function classTmpl(ClassName, ClassMethods, REFS) {
  return `/* eslint-disable @typescript-eslint/no-unused-vars */
import request from '@/utils/request';
${REFS}

export class ${ClassName} {
${ClassMethods}
}`
}

function methodTmpl(api) {
  var OperationId = api.operationId.replace(/\_\d+$/, '')
  var Summary = api.summary
  var Path = api.path
  var Method = api.method
  var UpperMethod = Method.toUpperCase()

  var paramsRegex = /(\{\w+\})/gm
  var params = Path.match(paramsRegex) || []
  var _url = '/v1' + Path
  var pathUrl = '/v1' + Path
  var paramsArgs = []
  for (var i = 0; i < params.length; i++) {
    var param = params[i].replace(/[\{\}]/g, '')
    _url = _url.replace(params[i], '${' + param + '}')
    paramsArgs.push(`${param}: string, `)
  }

  var queryArgs = []
  var queryStrArray = []
  if (api.queryParams) {
    for (var i = 0; i < api.queryParams.length; i++) {
      var param = api.queryParams[i]
      var paramName = param.name
      queryStrArray.push(`${paramName}=\$\{${paramName} ?? "" \}`)
      switch (param.format) {
        case 'string':
          queryArgs.push(`${paramName}: string, `)
          break
        case 'integer':
          queryArgs.push(`${paramName}: number, `)
          break
        case 'float':
          queryArgs.push(`${paramName}: number, `)
          break
        default:
          queryArgs.push(`${paramName}: any, `)
          break
      }
    }
    if (queryStrArray.length > 0) {
      _url += '?' + queryStrArray.join('&')
    }
  }

  if (Method == 'post' || Method == 'put') {
    var ResponseParam = (api.parseResponseTs && api.parseResponseTs()) || 'any'
    var ParseBodyParam = api.parseBodyParamTs && api.parseBodyParamTs()
    return `
    static ${OperationId}Path: string = "${pathUrl}";
    /// ${Summary}
    async ${OperationId}(${paramsArgs.join('')}${queryArgs.join('')}${
      ParseBodyParam ?? ''
    } headers?: any):  Promise<${ResponseParam}> {
      return request(\`${_url}\`, {
        method: "${UpperMethod}",
        data: ${!ParseBodyParam ? 'null' : 'JSON.stringify(data)'} ,
        headers,
      });
    }
    `
  }

  if (Method == 'get' || Method == 'delete') {
    var ResponseParam = (api.parseResponseTs && api.parseResponseTs()) || 'any'
    return `
    static ${OperationId}Path: string = "${pathUrl}";

    async ${OperationId}(${paramsArgs.join('')}${queryArgs.join(
      ''
    )} headers?: any): Promise<${ResponseParam}> {
      return request(\`${_url}\`, {
        method: "${UpperMethod}",
        headers,
      });
    }
    `
  }

  return ''
}

function nameToCaml(str) {
  if (str.includes('接口返回对象')) {
    str = str.replace('接口返回对象', 'Result')
  }
  if (str.includes('对象')) {
    str = str.replace('对象', 'VO')
  }
  return str
}

module.exports = {
  DEFINITION_FILE_EXT: DEFINITION_FILE_EXT,
  DEFINITION_INTERFACE_DEFINE: DEFINITION_INTERFACE_DEFINE,
  definitionClassTmpl: definitionClassTmpl,
  definitionPropertiesTmpl: definitionPropertiesTmpl,
  definitionClassRefsTmpl: definitionClassRefsTmpl,
  shouldGenDefinition: true,
  classTmpl: classTmpl,
  methodTmpl: methodTmpl,
  nameToCaml: nameToCaml
}
