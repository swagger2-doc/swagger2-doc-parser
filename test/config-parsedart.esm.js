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
    return `import 'Definition.dart';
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
    if (definition.enum) return definition;
    return Object.keys(definition.properties || {}).map(propertyName => {
      const p = definition.properties[propertyName];
      if (p.$ref) return `\t${definition.findRef(p.$ref)?.className ?? 'dynamic'}? ${propertyName};\n`;
      const desc = p.description ? `\t/// ${p.description}\n` : '';
      switch (p.type) {
        case 'string': return `${desc}\tString? ${propertyName};\n`;
        case 'integer': return `${desc}\tint? ${propertyName};\n`;
        case 'number':  return `${desc}\tnum? ${propertyName};\n`;
        case 'array':
          const c = p.items?.$ref ? (definition.findRef(p.items.$ref)?.className ?? 'dynamic') : 'dynamic';
          return `${desc}\tList<${c}>? ${propertyName};\n`;
        default: return `${desc}\tdynamic? ${propertyName};\n`;
      }
    }).join('');
  },
  classTmpl(ClassName, ClassMethods, REFS) {
    return `import 'dart:async';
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
    (api.queryParams || []).forEach(param => {
      switch (param.format) {
        case 'string': queryArgs.push(`String ${param.name}, `); break;
        case 'integer': queryArgs.push(`int ${param.name}, `); break;
        default: queryArgs.push(`dynamic ${param.name}, `); break;
      }
    });
    const ResponseParam = api.parseResponse?.() || 'dynamic';
    const ParseBodyParam = api.parseBodyParam?.() || '';
    const host = api.host || '';

    return `
  static String ${api.operationId}Path = "${host}${api.path}";
  Future<${ResponseParam}> ${api.operationId}(${paramsArgs.join('')}${queryArgs.join('')}${ParseBodyParam}[dynamic headers]) async {
    var response = await ApiService.${api.method}("${host}${_url}", ${!ParseBodyParam ? 'null' : 'data.toJson()'}, headers);
    return ${ResponseParam !== 'dynamic' ? `${ResponseParam}()..fromJson(response)` : 'response'};
  }`;
  },
};