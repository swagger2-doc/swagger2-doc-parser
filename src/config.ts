// Default config - Dart template
const DEFINITION_FILE_EXT = 'dart';

const DEFINITION_INTERFACE_DEFINE = `
abstract class Definition {
  Map<String, dynamic> toJson();
  void fromJson(Map<String, dynamic> json);
}
`;

function definitionClassTmpl(
  CLASS_NAME: string,
  CLASS_REFS: string,
  PROPERTIES: string
): string {
  return `
import 'Definition.dart';
${CLASS_REFS}
class ${CLASS_NAME} extends Definition {
  ${PROPERTIES}
}
  `;
}

function definitionClassRefsTmpl(REFS: string[]): string {
  return REFS.map((ref) => {
    if (!ref) return '';
    return `import '${ref}.dart';\n`;
  }).join('');
}

function definitionPropertiesTmpl(definition: any): string {
  return `
${
  (() => {
    return Object.keys(definition.properties)
      .map((propertyName) => {
        const property = definition.properties[propertyName];
        if (property.$ref) {
          const className = definition.findRef(property.$ref).className;
          return `\t${className} ${propertyName};\n`;
        }
        let desc = property.description
          ? `\t/// ${property.description}\n`
          : '';
        if (property.enum) {
          desc += `\t/// 枚举值: ${property.enum.toString()}\n`;
        }
        switch (property.type) {
          case 'string':
            return `${desc}\tString ${propertyName};\n`;
          case 'integer':
            return `${desc}\tint ${propertyName};\n`;
          case 'float':
          case 'number':
            return `${desc}\tnum ${propertyName};\n`;
          case 'array':
            if (property.items.$ref) {
              console.log(
                property.items.$ref,
                definition.findRef(property.items.$ref)
              );
            }
            const className = property.items.$ref
              ? definition.findRef(property.items.$ref).className
              : 'dynamic';
            return `${desc}\tList<${className}> ${propertyName};\n`;
          default:
            return `${desc}\tdynamic ${propertyName};\n`;
        }
      })
      .join('');
  })()
}
  @override
  Map<String, dynamic> toJson() {
    return {
${
  (() => {
    return Object.keys(definition.properties)
      .map((propertyName) => {
        const property = definition.properties[propertyName];
        if (property.$ref) {
          return `\t\t\t"${propertyName}": ${propertyName}?.toJson(),\n`;
        }
        if (property.type === 'array') {
          return `\t\t\t"${propertyName}": ${propertyName}?.map((e) => e.toJson())?.toList(),\n`;
        } else {
          return `\t\t\t"${propertyName}": ${propertyName},\n`;
        }
      })
      .join('');
  })()
}
    };
  }

  @override
  void fromJson(Map<String, dynamic> json) {
${
  (() => {
    return Object.keys(definition.properties)
      .map((propertyName) => {
        const property = definition.properties[propertyName];
        if (property.$ref) {
          const className = definition.findRef(property.$ref).className;
          return `\t\t${propertyName} = json["${propertyName}"] == null ? null : (${className}()..fromJson(json["${propertyName}"]));\n`;
        }

        if (property.type === 'array') {
          if (property.items.$ref) {
            const className =
              definition.findRef(property.items.$ref).className;
            return `\t\t\t${propertyName} = (json["${propertyName}"] as List)?.map<${className}>((e) => ${className}()..fromJson(e))?.toList();\n`;
          } else {
            let className = 'dynamic';
            switch (property.items.type) {
              case 'string':
                className = 'String';
                break;
              case 'integer':
                className = 'int';
                break;
              case 'float':
              case 'number':
                className = 'num';
                break;
              default:
                break;
            }
            return `\t\t\t${propertyName} = (json["${propertyName}"] as List)?.map<${className}>((e) => e as ${className})?.toList();\n`;
          }
        } else {
          return `\t\t${propertyName} = json["${propertyName}"];\n`;
        }
      })
      .join('');
  })()
}
  }
  `;
}

function classTmpl(
  ClassName: string,
  ClassMethods: string,
  REFS: string
): string {
  return `
import 'dart:async';
import 'package:chechen/api/api_service.dart';
${REFS}

class ${ClassName} {
${ClassMethods}
}`;
}

function methodTmpl(api: any): string {
  const OperationId = api.operationId;
  const Summary = api.summary;
  const Path = api.path;
  const Method = api.method;

  const paramsRegex = /(\{\w+\})/gm;
  const params = Path.match(paramsRegex) || [];
  let _url = Path;
  const paramsArgs: string[] = [];
  for (let i = 0; i < params.length; i++) {
    const param = params[i].replace(/[\{\}]/g, '');
    _url = _url.replace(params[i], '$' + param);
    paramsArgs.push(`String ${param}, `);
  }

  const queryArgs: string[] = [];
  const queryStrArray: string[] = [];
  if (api.queryParams) {
    for (let i = 0; i < api.queryParams.length; i++) {
      const param = api.queryParams[i];
      const paramName = param.name;
      queryStrArray.push(`${paramName}=\$\{${paramName} ?? "" \}`);
      switch (param.format) {
        case 'string':
          queryArgs.push(`String ${paramName}, `);
          break;
        case 'integer':
          queryArgs.push(`int ${paramName}, `);
          break;
        case 'float':
          queryArgs.push(`num ${paramName}, `);
          break;
        default:
          queryArgs.push(`dynamic ${paramName}, `);
          break;
      }
    }
    if (queryStrArray.length > 0) {
      _url += '?' + queryStrArray.join('&');
    }
  }

  if (Method === 'post') {
    const ResponseParam =
      (api.parseResponse && api.parseResponse()) || 'dynamic';
    const ParseBodyParam = api.parseBodyParam && api.parseBodyParam();
    return `
    static String ${OperationId}Path = "${Path}";
    /// ${Summary}
    Future<${ResponseParam}> ${OperationId}(${paramsArgs.join('')}${queryArgs.join('')}${ParseBodyParam || ''}[ dynamic headers ]) {
      Completer<${ResponseParam}> completer = Completer<${ResponseParam}>();
      ApiService.post(
        ApiService.url("${_url}"), 
        ${!ParseBodyParam ? 'null,' : 'data.toJson(), '}
        headers ?? ApiService.getHeader(),
        success: (json) {
          completer.complete(
            ${
              ResponseParam !== 'dynamic'
                ? `${ResponseParam}()..fromJson(json)`
                : 'json'
            }
          );
        },
        fail: (error) {
          completer.completeError(error);
        }
      );
      return completer.future;
    }
    `;
  }

  if (Method === 'put') {
    const ResponseParam =
      (api.parseResponse && api.parseResponse()) || 'dynamic';
    const ParseBodyParam = api.parseBodyParam && api.parseBodyParam();
    return `
    static String ${OperationId}Path = "${Path}";
    /// ${Summary}
    Future<${ResponseParam}> ${OperationId}(${paramsArgs.join('')}${queryArgs.join('')}${ParseBodyParam || ''}[ dynamic headers ]) {
      Completer<${ResponseParam}> completer = Completer<${ResponseParam}>();
      ApiService.putData(
        ApiService.url("${_url}"), 
        ${!ParseBodyParam ? 'null,' : 'data.toJson(), '}
        success: (json) {
          completer.complete(
            ${
              ResponseParam !== 'dynamic'
                ? `${ResponseParam}()..fromJson(json)`
                : 'json'
            }
          );
        },
        fail: (error) {
          completer.completeError(error);
        }
      );
      return completer.future;
    }
    `;
  }

  if (Method === 'get') {
    const ResponseParam =
      (api.parseResponse && api.parseResponse()) || 'dynamic';
    return `
    static String ${OperationId}Path = "${Path}";

    Future<${ResponseParam}> ${OperationId}(${paramsArgs.join('')}${queryArgs.join('')}[dynamic headers]) {
      Completer<${ResponseParam}> completer = Completer<${ResponseParam}>();
      ApiService.getData(
        ApiService.url("${_url}"),
        success: (json) {
          completer.complete(
            ${
              ResponseParam !== 'dynamic'
                ? `${ResponseParam}()..fromJson(json)`
                : 'json'
            }
          );
        },
        fail: (error) {
          completer.completeError(error);
        }
      );
      return completer.future;
    }
    `;
  }

  if (Method === 'delete') {
    const ResponseParam =
      (api.parseResponse && api.parseResponse()) || 'dynamic';
    return `
    static String ${OperationId}Path = "${Path}";

    Future<${ResponseParam}> ${OperationId}(${paramsArgs.join('')}${queryArgs.join('')}[dynamic headers]) {
      Completer<${ResponseParam}> completer = Completer<${ResponseParam}>();
      ApiService.delete(
        ApiService.url("${_url}"),
        success: (json) {
          completer.complete(
            ${
              ResponseParam !== 'dynamic'
                ? `${ResponseParam}()..fromJson(json)`
                : 'json'
            }
          );
        },
        fail: (error) {
          completer.completeError(error);
        }
      );
      return completer.future;
    }
    `;
  }

  return '';
}

export default {
  DEFINITION_FILE_EXT,
  DEFINITION_INTERFACE_DEFINE,
  definitionClassTmpl,
  definitionPropertiesTmpl,
  definitionClassRefsTmpl,
  shouldGenDefinition: false,
  classTmpl,
  methodTmpl,
};