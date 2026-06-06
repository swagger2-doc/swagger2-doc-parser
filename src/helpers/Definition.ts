import {
  mkdirSync,
  delDir,
  writeFileSync,
} from './FileHelper.js';
import { getMergeConfig } from './mergeConfig.js';
import {
  refMap,
  nameToCaml,
  findRef,
  nameToClassName,
} from './utils.js';

export class Definition {
  isMap?: boolean;
  noRef?: boolean;
  mapClassName?: string | null;
  originClassName: string;
  className: string;
  data: any;
  refs: string[] = [];
  refName: string;
  refNamePrefix: string = '#/definitions/';
  properties: any;
  findRef: (ref: string) => any;

  constructor(_className: string, data: any) {
    if (_className.startsWith('Map')) {
      this.isMap = true;
      this.noRef = true;
      this.mapClassName = nameToClassName(_className);
    }
    this.originClassName = _className;
    this.className = nameToCaml(_className) || _className;
    this.data = data;
    this.refName = `${this.refNamePrefix}${_className}`;
    this.properties = data.properties;
    this.findRef = function (ref: string) {
      const _ref = findRef(ref);
      if (!_ref) return null;
      return _ref;
    };

    if (!this.noRef) {
      Object.keys(data.properties || {}).forEach((propertyName) => {
        const property = data.properties[propertyName];
        if (property['$ref']) {
          this.refs.push(property['$ref']);
        }
        if (property.type === 'array' && property.items?.$ref) {
          this.refs.push(property.items.$ref);
        }
        if (property.allOf) {
          property.allOf.forEach((item: any) => {
            if (item.$ref) {
              this.refs.push(item.$ref);
            }
          });
        }
      });
      this.refs = Array.from(new Set(this.refs));
    }
  }
}

export function genDefinitions(): void {
  const mergeConfig = getMergeConfig();
  let refs: string[] = [];
  const definitions: Definition[] = [];

  if (mergeConfig.isV3()) {
    Definition.prototype.refNamePrefix = '#/components/schemas/';
  }

  const configDefinitions = mergeConfig.getDefinitions();
  Object.keys(configDefinitions).forEach((_className) => {
    const definition = new Definition(
      _className,
      configDefinitions[_className]
    );
    if (definition.refName) refMap[definition.refName] = definition;
    refs = refs.concat(definition.refs);
    definitions.push(definition);
  });

  mkdirSync(mergeConfig.DIR_CONTROLLERS);
  delDir(mergeConfig.DIR_DEFINITIONS);
  mkdirSync(mergeConfig.DIR_DEFINITIONS);

  writeFileSync(
    `${mergeConfig.DIR_DEFINITIONS}/Definition.${mergeConfig.DEFINITION_FILE_EXT}`,
    mergeConfig.DEFINITION_INTERFACE_DEFINE
  );

  definitions.forEach((item) => {
    if (item.isMap) return;
    const definition = item;
    const className = definition.className;
    const defineFilePath = `${mergeConfig.DIR_DEFINITIONS}/${className}.${mergeConfig.DEFINITION_FILE_EXT}`;
    const content = mergeConfig.definitionClassTmpl(
      className,
      mergeConfig.definitionClassRefsTmpl(
        definition.refs
          .map((ref) => definition.findRef(ref))
          .filter(
            (item: any) => !!item && item.className !== className
          )
          .map((item: any) => item.className)
      ),
      mergeConfig.definitionPropertiesTmpl(definition)
    );
    writeFileSync(defineFilePath, content);
  });
}