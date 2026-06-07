var DEFINITION_FILE_EXT = 'ts'


function nameToCaml(name) {
    if(name.includes('.')) {
        return name.split('.').pop()
    }
    return name
}


function classTmpl(ClassName, ClassMethods, REFS) {
  return `/* eslint-disable */
import request from '~/utils/request';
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
  var Host = api.host
  var UpperMethod = Method.toUpperCase()

  var paramsRegex = /(\{\w+\})/gm
  var params = Path.match(paramsRegex) || []
  var _url = Path
  var pathUrl = Path
  var paramsArgs = []
  for (var i = 0; i < params.length; i++) {
    var param = params[i].replace(/[\{\}]/g, '')
    _url = _url.replace(params[i], '${' + param + '}')
    paramsArgs.push(`${param}, `)
  }

  var queryArgs = []
  var queryStrArray = []
  if (api.queryParams) {
    for (var i = 0; i < api.queryParams.length; i++) {
      var param = api.queryParams[i]
      var paramName = param.name
      queryStrArray.push(`${paramName}=\$\{${paramName} ?? "" \}`)
      queryArgs.push(`${paramName}, `)
    }
    if (queryStrArray.length > 0) {
      _url += '?' + queryStrArray.join('&')
    }
  }

  if (Method === 'post' || Method === 'put') {
    var ParseBodyParam = api.parseBodyParamJs && api.parseBodyParamJs()
    return `
  static ${OperationId}Path = '${pathUrl}'
  /** ${Summary} */
  static async ${OperationId} (${paramsArgs.join('')}${queryArgs.join('')}${ParseBodyParam || ''}headers) {
    return request(\`${_url}\`, {
      baseURL: ${Host},
      method: '${UpperMethod}',
      data: ${!ParseBodyParam ? 'null' : 'JSON.stringify(data)'},
      headers: headers
    })
  }`
  }
  if (Method === 'get' || Method === 'delete') {
    return `
  static ${OperationId}Path = '${pathUrl}'
  /** ${Summary} */
  static async ${OperationId} (${paramsArgs.join('')}${queryArgs.join('')}headers) {
    return request(\`${_url}\`, {
      baseURL: ${Host},
      method: '${UpperMethod}',
      headers: headers
    })
  }`
  }

  return ''
}

module.exports = {
  DEFINITION_FILE_EXT: DEFINITION_FILE_EXT,
  shouldGenDefinition: false,
  classTmpl: classTmpl,
  methodTmpl: methodTmpl,
  nameToCaml: nameToCaml
}