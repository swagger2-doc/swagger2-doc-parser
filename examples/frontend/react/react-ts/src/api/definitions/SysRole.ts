import { Definition } from './Definition';

export class SysRole extends Definition {
    roleId?: number;
  /** 角色名称 */
  roleName?: string;
  /** 角色标识 */
  roleCode?: string;
  /** 描述 */
  roleDesc?: string;
  status?: number;
  createTime?: string;

}
