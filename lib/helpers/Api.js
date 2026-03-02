import { writeFileSync, delDir, mkdirSync } from "./FileHelper.js";
import { getMergeConfig } from "./mergeConfig.js";
import { nameToCaml, findRef, nameToLowerCaseCaml } from "./utils.js";

const OnlyEnglishAndNumberExg = /^[A-Za-z][0-9A-Za-z\-\_]+$/gm

function Api(method, path, apiInstance) {
  this.queryParams = [];
  this.bodyParam = null;
  this.formDataParam = []
  this.refs = [];
  this.path = path;
  this.method = method;
  this.tag = apiInstance.tagsMap[apiInstance.tags[0]] || apiInstance.tags[0];
  this.summary = apiInstance.summary;
  this.consumes = apiInstance.consumes;
  this.operationId = nameToLowerCaseCaml(apiInstance.operationId || this.path.split('/').pop());
  OnlyEnglishAndNumberExg.lastIndex = 0
  const isOnly = OnlyEnglishAndNumberExg.test(this.tag)
  this.className = isOnly ? nameToCaml(this.tag) : (path.split("/")[1] + 'Controller');
  this.parameters = apiInstance.parameters;
  if(apiInstance.requestBody) {
    this.requestBody = apiInstance.requestBody['content']['application/json']
  }
  this.responses = apiInstance.responses;
  this.basePath = apiInstance.basePath || ""
  this.host = apiInstance.host || ""
  if(this.basePath == "/") this.basePath = ""
  var schemaRef = this.getSchemaRef()
  if(schemaRef) this.refs.push(schemaRef)
  if(this.parameters) {
    /// required 优先排在前面
    this.parameters = this.parameters.sort((a, b)=> {
      if(b.required) return 1;
      if(a.required) return -1;
      return 0;
    })
    this.parameters.forEach(param=> {
      if(param.in == "query") {
        if(param.schema && param.schema.type) {
          param.format = param.schema.type
        }
        this.queryParams.push(param);
      }
      if(param.in == "body" && (param.schema.$ref || param.schema.type)) {
        if(!this.bodyParam) {
          this.bodyParam = param;
        }
      }
      if(param.in == "formData") {
        this.formDataParam.push(param)
      }
      if(param.schema && param.schema.$ref) {
        this.refs.push(param.schema.$ref)
      }
    })
  }
  if(this.requestBody) {
    var param = this.requestBody
    if(param.schema.$ref || param.schema.type) {
      this.bodyParam = param;
    }
    if(param.schema && param.schema.$ref) {
      this.refs.push(param.schema.$ref)
    }
  }
}

Api.prototype.getSchemaRef = function() {
  if(this.responses[200].schema) {
    return this.responses[200].schema.$ref
  }
  if(this.responses[200].content && this.responses[200].content["*/*"] && this.responses[200].content["*/*"].schema) {
    return this.responses[200].content["*/*"].schema.$ref
  }
  if(this.responses[200].content && this.responses[200].content["application/json"] && this.responses[200].content["application/json"].schema) {
    return this.responses[200].content["application/json"].schema.$ref
  }
  return null
}

Api.prototype.findRef = function(ref) {
  var _ref = findRef(ref)
  if(!_ref) return null
  return _ref
}

Api.prototype.parseResponse = function() {
  var ref = this.getSchemaRef()
  if(ref) {
    if(this.findRef(ref)) {
      var className = this.findRef(ref).className;
      return className;
    }
  }
  return 'dynamic';
}

Api.prototype.parseResponseTs = function() {
  var ref = this.getSchemaRef()
  if(ref) {
    if(!this.findRef(ref)) return 'any'
    var className = this.findRef(ref).className;
    return className;
  } else {
    return 'any';
  }
}

Api.prototype.parseBodyParam = function() {
  if(this.bodyParam && this.bodyParam.schema.$ref) {
    if(!this.findRef(this.bodyParam.schema.$ref)) return '';
    var refClassName = nameToCaml(this.findRef(this.bodyParam.schema.$ref).className);
    return `${refClassName} data,`
  }
  if(this.bodyParam && this.bodyParam.schema.type) {
    return 'dynamic data,'
  }

  return '';
}

Api.prototype.parseBodyParamTs = function() {
  if(this.bodyParam && this.bodyParam.schema.$ref) {
    if(!this.findRef(this.bodyParam.schema.$ref)) return '';
    var refClassName = nameToCaml(this.findRef(this.bodyParam.schema.$ref).className);
    return `data?: ${refClassName},`
  }
  if(this.bodyParam && this.bodyParam.schema.type) {
    return 'data?: any,'
  }
  if(this.formDataParam && this.formDataParam.length) {
    return 'data?: any,'
  }
  return ''
}

Api.prototype.parseBodyParamJs = function() {
  if(!this.bodyParam || !(this.bodyParam.schema.$ref || this.bodyParam.schema.type === 'array')) return '';
  return `data,`
}

const _Api = Api;
export { _Api as Api };

function genApiControllers() {
  var mergeConfig = getMergeConfig()
  var apis = [];
  var tagsMap = {}
  var tags = mergeConfig.apiDoc.tags || []
  tags.forEach((tag) => {
    if(!tag.name || !tag.description) return
    tagsMap[tag.name] = tag.description.replace(/\s/g, '')
  })

  Object.keys(mergeConfig.apiDoc.paths).forEach((_path)=> {
      Object.keys(mergeConfig.apiDoc.paths[_path]).forEach((method) => {
          var apiInstance = mergeConfig.apiDoc.paths[_path][method];
          apiInstance.basePath = mergeConfig.apiDoc.basePath
          apiInstance.host = mergeConfig.host
          apiInstance.tagsMap = tagsMap
          var api = new Api(method, _path, apiInstance)
          apis.push(api);
      })
  })

  var classList = {}
  apis.forEach((_api)=> {
    if(classList[_api.className] == null)
      classList[_api.className] = [];
    classList[_api.className].push(_api)
  })

  Object.keys(classList).map(key=> {
    var classString = "";
    var methodsString = "";
    var refs = [];
    classList[key].map(item=> {
      refs = refs.concat(item.refs || []);
      methodsString += mergeConfig.methodTmpl(item);
    })
    var arrayRef = Array.from(new Set(refs)).map((ref)=> {
      var $ref = findRef(ref);
      if(!$ref) return "";
      return "definitions/" + $ref.className
    })

    classString = mergeConfig.classTmpl(
      nameToCaml(key),
      methodsString,
      mergeConfig.shouldGenDefinition ?
      mergeConfig.definitionClassRefsTmpl(Array.from(new Set(arrayRef))) : ""
    );
    if(classString != "") {
      var controllerFilePath = `${mergeConfig.DIR_CONTROLLERS}/${nameToCaml(key)}.${mergeConfig.DEFINITION_FILE_EXT}`;
      writeFileSync(controllerFilePath, classString)
    }
  })
}

const _genApiControllers = genApiControllers;
export { _genApiControllers as genApiControllers };
