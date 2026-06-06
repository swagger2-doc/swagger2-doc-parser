// Flutter/Dart 配置示例
export default {
  DEFINITION_FILE_EXT: 'dart',
  shouldGenDefinition: true,

  DEFINITION_INTERFACE_DEFINE: `
abstract class Definition {
  Map<String, dynamic> toJson();
  void fromJson(Map<String, dynamic> json);
}
`,

  definitionClassTmpl(CLASS_NAME, CLASS_REFS, PROPERTIES) {
    return `
import 'Definition.dart';
${CLASS_REFS}
class ${CLASS_NAME} extends Definition {
  ${PROPERTIES}
}
`;
  },

  definitionClassRefsTmpl(REFS) {
    return REFS.map(ref => ref ? `import '${ref}.dart';\n` : '').join('');
  },

  definitionPropertiesTmpl(definition) {
    return Object.keys(definition.properties || {}).map(prop => {
      const p = definition.properties[prop];
      if (p.$ref) return `\t${definition.findRef(p.$ref)?.className ?? 'dynamic'} ${prop};\n`;
      switch (p.type) {
        case 'string': return `\tString ${prop};\n`;
        case 'integer': return `\tint ${prop};\n`;
        case 'number': return `\tnum ${prop};\n`;
        case 'array':
          return `\tList<${p.items?.$ref ? definition.findRef(p.items.$ref)?.className ?? 'dynamic' : 'dynamic'}> ${prop};\n`;
        default: return `\tdynamic ${prop};\n`;
      }
    }).join('');
  },

  classTmpl(ClassName, ClassMethods, REFS) {
    return `
import 'dart:async';
import '../services/api_service.dart';
${REFS}

class ${ClassName} {
${ClassMethods}
}`;
  },

  methodTmpl(api) {
    const params = (api.path.match(/(\{\w+\})/gm) || []);
    let _url = api.path;
    const paramsArgs = params.map(p => {
      const pName = p.replace(/[\{\}]/g, '');
      _url = _url.replace(p, '\${' + pName + '}');
      return `String ${pName}, `;
    });

    const queryArgs = [];
    const queryStrArray = [];
    (api.queryParams || []).forEach(param => {
      queryStrArray.push(`\${param.name}=\$\{${param.name} ?? "" \}`);
      switch (param.format) {
        case 'string': queryArgs.push(`String ${param.name}, `); break;
        case 'integer': queryArgs.push(`int ${param.name}, `); break;
        default: queryArgs.push(`dynamic ${param.name}, `); break;
      }
    });
    if (queryStrArray.length) _url += '?' + queryStrArray.join('&');

    const ResponseParam = api.parseResponse?.() || 'dynamic';
    const ParseBodyParam = api.parseBodyParam?.() || '';

    if (api.method === 'post' || api.method === 'put') {
      return `
  /// ${api.summary || ''}
  Future<${ResponseParam}> ${api.operationId}(${paramsArgs.join('')}${queryArgs.join('')}${ParseBodyParam}[dynamic headers]) async {
    final response = await ApiService.${api.method}('${_url}', ${!ParseBodyParam ? 'null' : 'data.toJson()'}, headers);
    return ${ResponseParam !== 'dynamic' ? `${ResponseParam}()..fromJson(response)` : 'response'};
  }`;
    }

    return `
  /// ${api.summary || ''}
  Future<${ResponseParam}> ${api.operationId}(${paramsArgs.join('')}${queryArgs.join('')}[dynamic headers]) async {
    final response = await ApiService.${api.method}('${_url}', headers);
    return ${ResponseParam !== 'dynamic' ? `${ResponseParam}()..fromJson(response)` : 'response'};
  }`;
  },
};