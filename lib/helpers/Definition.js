const { mkdirSync, delDir, writeFileSync } = require("./FileHelper");
const { getMergeConfig } = require("./mergeConfig");
const { refMap, nameToCaml, findRef } = require("./utils");

function Definition(_className, data) {
  this.originClassName = _className
  this.className = nameToCaml(_className)
  this.data = data;
  this.refs = []
  this.refName = `${this.refNamePrefix}${_className}`;
  this.findRef = function(ref) {
    var _ref = findRef(ref)
    if(!_ref) return null
    return _ref
  }
  Object.keys(data.properties || {}).forEach((propertyName) => {
    var property = data.properties[propertyName];
    if(property["$ref"]) {
      this.refs.push(property["$ref"])
    }
    if(property.type === "array" && property.items.$ref) {
      this.refs.push(property.items.$ref)
    }
  })
  this.properties = data.properties
  this.refs = Array.from(new Set(this.refs))
}

Definition.prototype.refNamePrefix = '#/definitions/'

module.exports.Definition = Definition;

function genDefinitions() {
  var mergeConfig = getMergeConfig()
  var refs = [];
  var definitions = []
  if(mergeConfig.isV3()) {
    Definition.prototype.refNamePrefix = '#/components/schemas/'
  }
  var configDefinitions = mergeConfig.getDefinitions()
  Object.keys(configDefinitions).forEach((_className)=> {
    var definition = new Definition(_className, configDefinitions[_className])
    if(definition.refName) 
      refMap[definition.refName] = definition;
    refs = refs.concat(definition.refs)
    definitions.push(definition);
  })

  mkdirSync(mergeConfig.DIR_CONTROLLERS)
  delDir(mergeConfig.DIR_DEFINITIONS)
  mkdirSync(mergeConfig.DIR_DEFINITIONS)

  writeFileSync(`${mergeConfig.DIR_DEFINITIONS}/Definition.${mergeConfig.DEFINITION_FILE_EXT}`, mergeConfig.DEFINITION_INTERFACE_DEFINE);

  definitions.forEach(item=> {
    var definition = item;
    var className = definition.className;
    var defineFilePath = `${mergeConfig.DIR_DEFINITIONS}/${className}.${mergeConfig.DEFINITION_FILE_EXT}`;
    var content = mergeConfig.definitionClassTmpl(
      className,
      mergeConfig.definitionClassRefsTmpl(
        definition.refs.map(ref=> definition.findRef(ref)).filter(item=> !!item).map(item => item.className)
      ),
      mergeConfig.definitionPropertiesTmpl(
        definition
      )
    )
    writeFileSync(defineFilePath, content)
  })
}

module.exports.genDefinitions = genDefinitions
