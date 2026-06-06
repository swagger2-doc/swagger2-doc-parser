import * as defaultConfig from '../config.js';
import { resolve } from 'path';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

export interface ApiDoc {
  swagger?: string;
  openapi?: string;
  basePath?: string;
  host?: string;
  definitions?: Record<string, any>;
  components?: {
    schemas?: Record<string, any>;
  };
  paths?: Record<string, any>;
  tags?: any[];
}

export interface MergeConfigOptions {
  DEFINITION_FILE_EXT?: string;
  DEFINITION_INTERFACE_DEFINE?: string;
  definitionClassTmpl?: (className: string, classRefs: string, props: string) => string;
  definitionPropertiesTmpl?: (definition: any) => string;
  definitionClassRefsTmpl?: (refs: string[]) => string;
  shouldGenDefinition?: boolean;
  classTmpl?: (className: string, classMethods: string, refs: string) => string;
  methodTmpl?: (api: any) => string;
  nameToCaml?: (name: string) => string;
  apiDoc?: ApiDoc;
  DIR_CONTROLLERS?: string;
  DIR_DEFINITIONS?: string;
  host?: string;
}

export class MergeConfig {
  DEFINITION_FILE_EXT: string = '';
  DEFINITION_INTERFACE_DEFINE: string = '';
  definitionClassTmpl!: (className: string, classRefs: string, props: string) => string;
  definitionPropertiesTmpl!: (definition: any) => string;
  definitionClassRefsTmpl!: (refs: string[]) => string;
  shouldGenDefinition: boolean = false;
  classTmpl!: (className: string, classMethods: string, refs: string) => string;
  methodTmpl!: (api: any) => string;
  nameToCaml?: (name: string) => string;
  apiDoc: ApiDoc | null = null;
  DIR_CONTROLLERS: string = '';
  DIR_DEFINITIONS: string = '';
  host: string = '';

  constructor(config: MergeConfigOptions) {
    this.DEFINITION_FILE_EXT = config.DEFINITION_FILE_EXT || '';
    this.DEFINITION_INTERFACE_DEFINE = config.DEFINITION_INTERFACE_DEFINE || '';
    this.definitionClassTmpl = config.definitionClassTmpl || (() => '');
    this.definitionPropertiesTmpl = config.definitionPropertiesTmpl || (() => '');
    this.definitionClassRefsTmpl = config.definitionClassRefsTmpl || (() => '');
    this.shouldGenDefinition = config.shouldGenDefinition || false;
    this.classTmpl = config.classTmpl || (() => '');
    this.methodTmpl = config.methodTmpl || (() => '');
    this.nameToCaml = config.nameToCaml;
    this.apiDoc = config.apiDoc || null;
    this.DIR_CONTROLLERS = config.DIR_CONTROLLERS || '';
    this.DIR_DEFINITIONS = config.DIR_DEFINITIONS || '';
    this.host = config.host || '';
  }

  version(): string {
    return this.apiDoc?.swagger || this.apiDoc?.openapi || '';
  }

  isV2(): boolean {
    const v = this.version();
    return /^(2.\d+)/.test(v);
  }

  isV3(): boolean {
    const v = this.version();
    return /^(3.\d+)/.test(v);
  }

  getDefinitions(): Record<string, any> {
    if (this.isV2()) return this.apiDoc?.definitions || {};
    if (this.isV3()) return this.apiDoc?.components?.schemas || {};
    return {};
  }
}

let mergeConfig: MergeConfig = new MergeConfig({});

export function genMergeConfig(args: {
  config?: string;
  doc?: string;
  output: string;
  host?: string;
}): void {
  const userConfig = args.config
    ? require(resolve(process.cwd(), args.config)).default
    : {};
  const apiDoc = require(resolve(
    process.cwd(),
    args.doc || './api-doc.json'
  ));

  const host = args.host || '';
  const merged = {
    ...defaultConfig,
    ...userConfig,
    host,
    apiDoc,
    DIR_CONTROLLERS: resolve(process.cwd(), args.output),
    DIR_DEFINITIONS: resolve(process.cwd(), args.output, 'definitions'),
  };
  mergeConfig = new MergeConfig(merged);
}

export function getMergeConfig(): MergeConfig {
  return mergeConfig;
}