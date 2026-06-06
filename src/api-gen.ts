import { genApiControllers } from './helpers/Api.js';
import { genDefinitions } from './helpers/Definition.js';
import { delDir, mkdirSync } from './helpers/FileHelper.js';
import { genMergeConfig, getMergeConfig } from './helpers/mergeConfig.js';

export function genApiCode(args: {
  config?: string;
  doc?: string;
  output: string;
  host?: string;
}): void {
  // 1. 获取配置
  genMergeConfig(args);
  const mergeConfig = getMergeConfig();
  // 删除原有文件夹
  delDir(mergeConfig.DIR_CONTROLLERS);
  // 重新创建文件夹
  mkdirSync(mergeConfig.DIR_CONTROLLERS);
  // 2. 生成实体定义文件(可选)
  if (mergeConfig.shouldGenDefinition) {
    genDefinitions();
  }
  // 3. 生成接口定义文件
  genApiControllers();
}