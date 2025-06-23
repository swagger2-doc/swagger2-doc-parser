

var DEFINITION_INTERFACE_DEFINE = `
abstract class Definition {
  Map<String, dynamic> toJson();
  void fromJson(Map<String, dynamic> json);
}
`;

function definitionClassTmpl(CLASS_NAME, CLASS_REFS, PROPERTIES) {
  if(PROPERTIES.enum) {
    var values = PROPERTIES.enum.map((value, index) => {
      var name = PROPERTIES['x-enum-varnames'][index]
      return `\t\t${value}: "${name}"`
    }).join('\n,')
    var properties = PROPERTIES.enum.map((value, index) => {
      var name = PROPERTIES['x-enum-varnames'][index]
      return `\tstatic ${CLASS_NAME} ${name} = ${CLASS_NAME}("${name}", ${value});`
    }).join('\n')

    return `
import 'Definition.dart';
class ${CLASS_NAME} extends BaseEnum {

  ${CLASS_NAME}([super.name, super.value]);

  @override
  var values = {
${values}
  };

${properties}
}`
  }

  return `
import 'Definition.dart';
${CLASS_REFS}
class ${CLASS_NAME} extends Definition {
  ${PROPERTIES}
}
  `;
}

function definitionClassRefsTmpl(REFS) {
  return REFS.map(ref=> {
    if(!ref) return "";
    return `import '${ref}.dart';\n`
  }).join("");
}

function definitionPropertiesTmpl(definition) {
  if (definition.enum) return definition;
  return `
${
  (()=> {
    return Object.keys(definition.properties).map((propertyName)=> {
      var property = definition.properties[propertyName];
      if(property.$ref) {
        var className = definition.findRef(property.$ref).className;
        return `\t${className}? ${propertyName};\n`;
      }
      var desc = property.description ? `\t/// ${property.description}\n` : "";
      if(property.enum) {
        desc += `\t/// 枚举值: ${property.enum.toString()}\n`;
      }
      switch (property.type) {
        case 'string':
          return `${desc}\tString? ${propertyName};\n`;
        case 'integer':
          return `${desc}\tint? ${propertyName};\n`;
        case 'float':
        case 'number':
          return `${desc}\tnum? ${propertyName};\n`;
        case 'array':
          var className = property.items.$ref ?
            definition.findRef(property.items.$ref).className :
            'dynamic'
          ;
          return `${desc}\tList<${className}>? ${propertyName};\n`;
        default:
          return `${desc}\tdynamic ${propertyName};\n`;
      }
    }).join("")
  })()
}
  @override
  Map<String, dynamic> toJson() {
    return {
${
  (()=> {
    return Object.keys(definition.properties).map((propertyName)=> {
      var property = definition.properties[propertyName];
      if(property.$ref) {
        // var className = definition.findRef(property.$ref).className;
        return `\t\t\t"${propertyName}": ${propertyName}?.toJson(),\n`;
      } if(property.type === "array") {
        return `\t\t\t"${propertyName}": ${propertyName}?.map((e) => e.toJson()).toList(),\n`
      } else {
        return `\t\t\t"${propertyName}": ${propertyName},\n`
      }
    }).join("")
  })()
}
    };
  }

  @override
  void fromJson(Map<String, dynamic> json) {
${
  (()=> {
    return Object.keys(definition.properties).map((propertyName)=> {
      var property = definition.properties[propertyName];
      if(property.$ref) {
        var className = definition.findRef(property.$ref).className;
        return `\t\t${propertyName} = json["${propertyName}"] == null ? null : (${className}()..fromJson(json["${propertyName}"]));\n`;
      } if(property.type === "array") {
        if(property.items.$ref) {
          var className = definition.findRef(property.items.$ref).className;
          return `\t\t\t${propertyName} = (json["${propertyName}"] as List).map<${className}>((e) => ${className}()..fromJson(e)).toList();\n`
        } else {
          var className = 'dynamic'
          switch (property.items.type) {
            case 'string':
                className = 'String';
              break;
              case 'integer':
                className = 'int';
              case 'float':
              case 'number':
                className = 'num';
            default:
              break;
          }
          return `\t\t${propertyName} = (json["${propertyName}"] as List).map<${className}>((e) => e as ${className}).toList();\n`
        ;
        }
      } else {
        return `\t\t${propertyName} = json["${propertyName}"];\n`;
      }
    }).join("")
  })()
}
  }
  `;
}



function classTmpl(ClassName, ClassMethods, REFS){
  return `
import 'dart:async';
import 'package:camera/utils/ApiService.dart';
${REFS}

class ${ClassName} {
${ClassMethods}
}`
} 
  
function methodTmpl(api){
  var OperationId = api.operationId.replace(/\_\d+$/, '');
  var Summary = api.summary;
  var Path = api.path;
  var Method = api.method;
  var host = api.host

  var paramsRegex = /(\{\w+\})/gm;
  var params = Path.match(paramsRegex) || [];
  var _url = Path;
  var paramsArgs = [];
  for(var i=0;i<params.length;i++) {
    var param = params[i].replace(/[\{\}]/g, "");
    _url = _url.replace(params[i], "$"+param);
    paramsArgs.push(`String ${param}, `);
  }

  var queryArgs = [];
  var queryStrArray = [];
  if(api.queryParams) {
    for(var i=0;i< api.queryParams.length;i++) {
      var param = api.queryParams[i];
      var paramName = param.name;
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
    if(queryStrArray.length>0) {
      _url += "?" + queryStrArray.join("&");
    }
  }

  if(Method == "put" || Method == "post") {
    var ResponseParam = api.parseResponse && api.parseResponse() || "dynamic";
    var ParseBodyParam = api.parseBodyParam && api.parseBodyParam();
    return `
    static String ${OperationId}Path = "${host}${Path}";
    /// ${Summary}
    Future<${ResponseParam}> ${OperationId}(${paramsArgs.join("")}${queryArgs.join("")}${ParseBodyParam || ""}[ dynamic headers ]) async {
      var response = await ApiService.${Method}("${host}${_url}", ${!ParseBodyParam ? "null" : "data.toJson() "}, headers);
      return ${
        ResponseParam != "dynamic" ? `${ResponseParam}()..fromJson(response.data)` : "response.data"
      };
    }
    `
  }

  if(Method == "get" || Method == "delete") {
    var ResponseParam = api.parseResponse && api.parseResponse() || "dynamic";
    return `
    static String ${OperationId}Path = "${Path}";
    /// ${Summary}
    Future<${ResponseParam}> ${OperationId}(${paramsArgs.join("")}${queryArgs.join("")}[dynamic headers]) async {
      var response = await ApiService.${Method}("${host}${_url}", {}, headers);
      return ${
        ResponseParam != "dynamic" ? `${ResponseParam}()..fromJson(response.data)` : "response.data"
      };
    }
    `
  }

  return "";
}

const nameMaps = {
  '接口返回对象': 'Result',
  '对象': 'VO',
}

function nameToCaml (str) {
  Object.keys(nameMaps).map((key) => {
    if (str.includes(key)) {
      str = str.replace(key, nameMaps[key])
    }
  })
  return str
}

module.exports = {
  DEFINITION_INTERFACE_DEFINE: DEFINITION_INTERFACE_DEFINE,
  definitionClassTmpl: definitionClassTmpl,
  definitionPropertiesTmpl: definitionPropertiesTmpl,
  definitionClassRefsTmpl: definitionClassRefsTmpl,
  classTmpl: classTmpl,
  shouldGenDefinition: true,
  methodTmpl: methodTmpl,
  nameToCaml
}