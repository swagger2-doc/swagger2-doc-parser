import { Definition } from './Definition';

export class SysDept extends Definition {
    deptId?: number;
  /** 部门名称 */
  name?: string;
  /** 父部门ID */
  parentId?: number;
  /** 排序 */
  sortOrder?: number;
  /** 负责人 */
  leader?: string;
  /** 联系电话 */
  phone?: string;

}
