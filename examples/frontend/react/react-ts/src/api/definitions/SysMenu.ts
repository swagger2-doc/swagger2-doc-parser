import { Definition } from './Definition';

export class SysMenu extends Definition {
    menuId?: number;
  /** 菜单名称 */
  name?: string;
  parentId?: number;
  path?: string;
  icon?: string;
  sortOrder?: number;
  /** 0-目录 1-菜单 2-按钮 */
  type?: number;
  /** 权限标识 */
  permission?: string;

}
