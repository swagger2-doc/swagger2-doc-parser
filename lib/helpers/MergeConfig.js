import * as defaultConfig from '../config.js';
import { resolve } from 'path';
import module from 'module'

function MergeConfig(config) {
  this.DEFINITION_FILE_EXT = config.DEFINITION_FILE_EXT;
  this.DEFINITION_INTERFACE_DEFINE = config.DEFINITION_INTERFACE_DEFINE;
  this.definitionClassTmpl = config.definitionClassTmpl;
  this.definitionPropertiesTmpl = config.definitionPropertiesTmpl;
  this.definitionClassRefsTmpl = config.definitionClassRefsTmpl;
  this.shouldGenDefinition = config.shouldGenDefinition;
  this.classTmpl = config.classTmpl;
  this.methodTmpl = config.methodTmpl;
  this.apiDoc = config.apiDoc;
  this.DIR_CONTROLLERS = config.DIR_CONTROLLERS;
  this.DIR_DEFINITIONS = config.DIR_DEFINITIONS;
  this.nameToCaml = config.nameToCaml;
  this.host = config.host
}

MergeConfig.prototype.DEFINITION_FILE_EXT = null;
MergeConfig.prototype.DEFINITION_INTERFACE_DEFINE = null;
MergeConfig.prototype.definitionClassTmpl = function(className, classRefs, props) {
  return "";
}

MergeConfig.prototype.definitionPropertiesTmpl = function(definition) {
  return "";
}

MergeConfig.prototype.definitionClassRefsTmpl = function(refs) {
  return "";
}

MergeConfig.prototype.shouldGenDefinition = false;

MergeConfig.prototype.classTmpl = function(className, classMethods, refs){
  return "";
} 

MergeConfig.prototype.methodTmpl = function(api) {
  return "";
}

MergeConfig.prototype.apiDoc = null;

MergeConfig.prototype.DIR_CONTROLLERS = null;
MergeConfig.prototype.DIR_DEFINITIONS = null;

MergeConfig.prototype.nameToCaml = function(name) {
  return name;
}

MergeConfig.prototype.version = function() {
  return this.apiDoc.swagger || this.apiDoc.openapi
}

MergeConfig.prototype.isV2 = function() {
  const version = this.version()
  return /^(2.\d+)/.test(version)
}

MergeConfig.prototype.isV3 = function() {
  const version = this.version()
  return /^(3.\d+)/.test(version)
}

MergeConfig.prototype.getDefinitions = function() {
  if(this.isV2()) return this.apiDoc.definitions
  if(this.isV3()) return this.apiDoc.components.schemas
  return []
}

export default MergeConfig

var mergeConfig = {}

export function genMergeConfig(args) {
  var require = module.createRequire(import.meta.url)
  var config = args.config ? require(resolve(process.cwd(), args.config)).default : {};
  var apiDoc = require(resolve(process.cwd(), args.doc || './api-doc.json'));

  var host = args.host || ""
  var _mergeConfig = {
    ...defaultConfig, 
    ...config,
    host: host,
    apiDoc: apiDoc,
    DIR_CONTROLLERS: resolve(process.cwd() , args.output),
    DIR_DEFINITIONS: resolve(process.cwd() , args.output , "definitions")
  };
  mergeConfig = new MergeConfig(_mergeConfig)
}
export function getMergeConfig() {
  return mergeConfig;
}