import { Definition } from './Definition';

export class SysPost extends Definition {
    postId?: number;
  /** 岗位名称 */
  postName?: string;
  /** 岗位编码 */
  postCode?: string;
  /** 排序 */
  postSort?: number;

}
