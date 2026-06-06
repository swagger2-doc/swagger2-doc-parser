import { getMergeConfig } from './mergeConfig.js';

export function nameToClassName(str: string): string | null {
  if (!str || str === '') {
    return null;
  }
  if (str.includes('«')) {
    str = str.replace(/«/gi, '<');
  }
  if (str.includes('»')) {
    str = str.replace(/»/gi, '>');
  }
  return str;
}

export function nameToCaml(str: string): string | null {
  if (!str || str === '') {
    return null;
  }
  let result = str;
  const mergeConfig = getMergeConfig();
  if (mergeConfig.nameToCaml) {
    result = mergeConfig.nameToCaml(result);
  }
  while (result.indexOf('_') !== -1) {
    const index = result.indexOf('_');
    result =
      result.slice(0, index) +
      result.slice(index + 1, index + 2).toLocaleUpperCase() +
      result.slice(index + 2);
  }
  while (result.indexOf('-') !== -1) {
    const index = result.indexOf('-');
    result =
      result.slice(0, index) +
      result.slice(index + 1, index + 2).toLocaleUpperCase() +
      result.slice(index + 2);
  }
  if (result.includes('«')) {
    result = result.replace(/«/gi, '');
  }
  if (result.includes('»')) {
    result = result.replace(/»/gi, '');
  }
  if (result.includes(',')) {
    result = result.replace(/,/gi, '');
  }
  result = result[0].toUpperCase() + result.slice(1, result.length);
  return result;
}

export function nameToLowerCaseCaml(str: string): string {
  let result = str.replace(/_\d+$/, '');
  while (result.indexOf('_') !== -1) {
    const index = result.indexOf('_');
    result =
      result.slice(0, index) +
      result.slice(index + 1, index + 2).toLocaleUpperCase() +
      result.slice(index + 2);
  }
  while (result.indexOf('-') !== -1) {
    const index = result.indexOf('-');
    result =
      result.slice(0, index) +
      result.slice(index + 1, index + 2).toLocaleUpperCase() +
      result.slice(index + 2);
  }
  result = result[0].toLowerCase() + result.slice(1, result.length);
  return result;
}

// Global refMap used across the application
const _refMap: Record<string, any> = {};
export { _refMap as refMap };

export function findRef(refName: string): any {
  return _refMap[refName];
}