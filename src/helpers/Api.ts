import { writeFileSync, mkdirSync } from './FileHelper.js';
import { getMergeConfig } from './mergeConfig.js';
import { nameToCaml, findRef, nameToLowerCaseCaml } from './utils.js';

export class Api {
  queryParams: any[] = [];
  bodyParam: any = null;
  formDataParam: any[] = [];
  refs: string[] = [];
  path: string;
  method: string;
  tag: string;
  classDesc: string;
  summary: string;
  consumes: string[];
  operationId: string;
  className: string;
  parameters: any[];
  requestBody: any;
  responses: any;
  basePath: string;
  host: string;

  constructor(method: string, path: string, apiInstance: any) {
    this.path = path;
    this.method = method;
    this.tag = apiInstance.tags[0];
    this.classDesc = apiInstance.tagsMap[apiInstance.tags[0]] || '';
    this.summary = apiInstance.summary;
    this.consumes = apiInstance.consumes;
    this.operationId = nameToLowerCaseCaml(
      apiInstance.operationId || this.path.split('/').pop()
    ) || '';
    this.className = nameToCaml(this.tag) || '';
    this.parameters = apiInstance.parameters || [];
    if (apiInstance.requestBody) {
      this.requestBody =
        apiInstance.requestBody['content']?.['application/json'];
    }
    this.responses = apiInstance.responses;
    this.basePath = apiInstance.basePath || '';
    this.host = apiInstance.host || '';
    if (this.basePath === '/') this.basePath = '';

    const schemaRef = this.getSchemaRef();
    if (schemaRef) this.refs.push(schemaRef);

    if (this.parameters) {
      // required 优先排在前面
      this.parameters = this.parameters.sort((a: any, b: any) => {
        if (b.required) return 1;
        if (a.required) return -1;
        return 0;
      });
      this.parameters.forEach((param: any) => {
        if (param.in === 'query') {
          if (param.schema && param.schema.type) {
            param.format = param.schema.type;
          }
          this.queryParams.push(param);
        }
        if (
          param.in === 'body' &&
          (param.schema?.$ref || param.schema?.type)
        ) {
          if (!this.bodyParam) {
            this.bodyParam = param;
          }
        }
        if (param.in === 'formData') {
          this.formDataParam.push(param);
        }
        if (param.schema && param.schema.$ref) {
          this.refs.push(param.schema.$ref);
        }
      });
    }
    if (this.requestBody) {
      const param = this.requestBody;
      if (param.schema?.$ref || param.schema?.type) {
        this.bodyParam = param;
      }
      if (param.schema && param.schema.$ref) {
        this.refs.push(param.schema.$ref);
      }
    }
  }

  getSchemaRef(): string | null {
    if (this.responses['200']?.schema) {
      return this.responses['200'].schema.$ref;
    }
    if (
      this.responses['200']?.content?.['*/*']?.schema
    ) {
      return this.responses['200'].content['*/*'].schema.$ref;
    }
    if (
      this.responses['200']?.content?.['application/json']?.schema
    ) {
      return this.responses['200'].content['application/json'].schema.$ref;
    }
    return null;
  }

  findRef(ref: string): any {
    const _ref = findRef(ref);
    if (!_ref) return null;
    return _ref;
  }

  parseResponse(): string {
    const ref = this.getSchemaRef();
    if (ref) {
      if (this.findRef(ref)) {
        const className = this.findRef(ref).className;
        return className;
      }
    }
    return 'dynamic';
  }

  parseResponseTs(): string {
    const ref = this.getSchemaRef();
    if (ref) {
      if (!this.findRef(ref)) return 'any';
      const className = this.findRef(ref).className;
      return className;
    } else {
      return 'any';
    }
  }

  parseBodyParam(): string {
    if (this.bodyParam && this.bodyParam.schema?.$ref) {
      if (!this.findRef(this.bodyParam.schema.$ref)) return '';
      const refClassName = nameToCaml(
        this.findRef(this.bodyParam.schema.$ref).className
      );
      return `${refClassName} data,`;
    }
    if (this.bodyParam && this.bodyParam.schema?.type) {
      return 'dynamic data,';
    }
    return '';
  }

  parseBodyParamTs(): string {
    if (this.bodyParam && this.bodyParam.schema?.$ref) {
      if (!this.findRef(this.bodyParam.schema.$ref)) return '';
      const refClassName = nameToCaml(
        this.findRef(this.bodyParam.schema.$ref).className
      );
      return `data?: ${refClassName},`;
    }
    if (this.bodyParam && this.bodyParam.schema?.type) {
      return 'data?: any,';
    }
    if (this.formDataParam && this.formDataParam.length) {
      return 'data?: any,';
    }
    return '';
  }

  parseBodyParamJs(): string {
    if (
      !this.bodyParam ||
      !(this.bodyParam.schema?.$ref || this.bodyParam.schema?.type === 'array')
    )
      return '';
    return 'data,';
  }
}

export function genApiControllers(): void {
  const mergeConfig = getMergeConfig();
  const apis: Api[] = [];
  const tagsMap: Record<string, string> = {};
  const tags = mergeConfig.apiDoc?.tags || [];

  tags.forEach((tag: any) => {
    if (!tag.name || !tag.description) return;
    tagsMap[tag.name] = tag.description.replace(/\s/g, '');
  });

  if (mergeConfig.apiDoc?.paths) {
    Object.keys(mergeConfig.apiDoc.paths).forEach((_path) => {
      Object.keys(mergeConfig.apiDoc!.paths![_path]).forEach((method) => {
        const apiInstance = mergeConfig.apiDoc!.paths![_path][method];
        apiInstance.basePath = mergeConfig.apiDoc?.basePath;
        apiInstance.host = mergeConfig.host;
        apiInstance.tagsMap = tagsMap;
        const api = new Api(method, _path, apiInstance);
        apis.push(api);
      });
    });
  }

  const classList: Record<string, Api[]> = {};
  apis.forEach((_api) => {
    if (classList[_api.className] == null) classList[_api.className] = [];
    classList[_api.className].push(_api);
  });

  Object.keys(classList).forEach((key) => {
    let classString = '';
    let methodsString = '';
    let refs: string[] = [];

    classList[key].forEach((item) => {
      refs = refs.concat(item.refs || []);
      methodsString += mergeConfig.methodTmpl(item);
    });

    const arrayRef = Array.from(new Set(refs))
      .map((ref) => {
        const $ref = findRef(ref);
        if (!$ref) return '';
        return 'definitions/' + $ref.className;
      })
      .filter(Boolean);

    classString = mergeConfig.classTmpl(
      nameToCaml(key) || key,
      methodsString,
      mergeConfig.shouldGenDefinition
        ? mergeConfig.definitionClassRefsTmpl(
            Array.from(new Set(arrayRef))
          )
        : ''
    );

    if (classString !== '') {
      const controllerFilePath = `${mergeConfig.DIR_CONTROLLERS}/${nameToCaml(key)}.${mergeConfig.DEFINITION_FILE_EXT}`;
      writeFileSync(controllerFilePath, classString);
    }
  });
}