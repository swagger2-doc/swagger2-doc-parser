import { Definition } from './Definition';

export class SysUser extends Definition {
    /** 用户ID */
  userId?: number;
  /** 用户名 */
  username?: string;
  /** 昵称 */
  nickname?: string;
  /** 手机号 */
  mobile?: string;
  /** 邮箱 */
  email?: string;
  /** 状态 0-禁用 1-启用 */
  status?: number;
  /** 部门ID */
  deptId?: number;
  /** 创建时间 */
  createTime?: string;

}
