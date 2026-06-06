-- =====================================================
-- swagger2-doc 统一数据库Schema
-- 支持后端项目: Java SpringBoot / Golang Gin / Python Flask / Node.js Express
-- =====================================================

CREATE DATABASE IF NOT EXISTS `swagger2_doc` DEFAULT CHARSET utf8mb4 COLLATE utf8mb4_general_ci;
USE `swagger2_doc`;

-- 1. 用户表
DROP TABLE IF EXISTS `sys_user`;
CREATE TABLE `sys_user` (
  `user_id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '用户ID',
  `username` VARCHAR(64) NOT NULL COMMENT '用户名',
  `password` VARCHAR(128) NOT NULL COMMENT '密码',
  `nickname` VARCHAR(64) DEFAULT NULL COMMENT '昵称',
  `mobile` VARCHAR(20) DEFAULT NULL COMMENT '手机号',
  `avatar` VARCHAR(255) DEFAULT NULL COMMENT '头像',
  `email` VARCHAR(128) DEFAULT NULL COMMENT '邮箱',
  `status` TINYINT DEFAULT 1 COMMENT '状态: 0-禁用 1-有效',
  `dept_id` BIGINT DEFAULT NULL COMMENT '所属部门',
  `create_by` VARCHAR(64) DEFAULT NULL COMMENT '创建人',
  `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_by` VARCHAR(64) DEFAULT NULL COMMENT '更新人',
  `update_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `del_flag` TINYINT DEFAULT 0 COMMENT '删除标记: 0-正常 1-已删除',
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `uk_username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表';

-- 2. 组织表
DROP TABLE IF EXISTS `sys_dept`;
CREATE TABLE `sys_dept` (
  `dept_id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '部门ID',
  `name` VARCHAR(64) NOT NULL COMMENT '部门名称',
  `parent_id` BIGINT DEFAULT 0 COMMENT '父部门ID',
  `sort_order` INT DEFAULT 0 COMMENT '排序',
  `leader` VARCHAR(64) DEFAULT NULL COMMENT '负责人',
  `phone` VARCHAR(20) DEFAULT NULL COMMENT '联系电话',
  `status` TINYINT DEFAULT 1 COMMENT '状态: 0-禁用 1-有效',
  `create_by` VARCHAR(64) DEFAULT NULL,
  `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `update_by` VARCHAR(64) DEFAULT NULL,
  `update_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `del_flag` TINYINT DEFAULT 0,
  PRIMARY KEY (`dept_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='组织表';

-- 3. 菜单表
DROP TABLE IF EXISTS `sys_menu`;
CREATE TABLE `sys_menu` (
  `menu_id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '菜单ID',
  `name` VARCHAR(64) NOT NULL COMMENT '菜单名称',
  `parent_id` BIGINT DEFAULT 0 COMMENT '父菜单ID',
  `path` VARCHAR(255) DEFAULT NULL COMMENT '路由路径',
  `component` VARCHAR(255) DEFAULT NULL COMMENT '前端组件',
  `icon` VARCHAR(64) DEFAULT NULL COMMENT '图标',
  `sort_order` INT DEFAULT 0 COMMENT '排序',
  `type` TINYINT DEFAULT 0 COMMENT '类型: 0-目录 1-菜单 2-按钮',
  `permission` VARCHAR(128) DEFAULT NULL COMMENT '权限标识',
  `status` TINYINT DEFAULT 1 COMMENT '状态',
  `visible` TINYINT DEFAULT 1 COMMENT '是否可见',
  `create_by` VARCHAR(64) DEFAULT NULL,
  `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `update_by` VARCHAR(64) DEFAULT NULL,
  `update_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `del_flag` TINYINT DEFAULT 0,
  PRIMARY KEY (`menu_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='菜单表';

-- 4. 角色表
DROP TABLE IF EXISTS `sys_role`;
CREATE TABLE `sys_role` (
  `role_id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '角色ID',
  `role_name` VARCHAR(64) NOT NULL COMMENT '角色名称',
  `role_code` VARCHAR(64) NOT NULL COMMENT '角色标识',
  `role_desc` VARCHAR(255) DEFAULT NULL COMMENT '角色描述',
  `status` TINYINT DEFAULT 1 COMMENT '状态',
  `create_by` VARCHAR(64) DEFAULT NULL,
  `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `update_by` VARCHAR(64) DEFAULT NULL,
  `update_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `del_flag` TINYINT DEFAULT 0,
  PRIMARY KEY (`role_id`),
  UNIQUE KEY `uk_role_code` (`role_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='角色表';

-- 5. 岗位表
DROP TABLE IF EXISTS `sys_post`;
CREATE TABLE `sys_post` (
  `post_id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '岗位ID',
  `post_name` VARCHAR(64) NOT NULL COMMENT '岗位名称',
  `post_code` VARCHAR(64) NOT NULL COMMENT '岗位编码',
  `post_sort` INT DEFAULT 0 COMMENT '排序',
  `status` TINYINT DEFAULT 1 COMMENT '状态',
  `remark` VARCHAR(255) DEFAULT NULL COMMENT '备注',
  `create_by` VARCHAR(64) DEFAULT NULL,
  `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `update_by` VARCHAR(64) DEFAULT NULL,
  `update_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `del_flag` TINYINT DEFAULT 0,
  PRIMARY KEY (`post_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='岗位表';

-- 6. 菜单-用户关联表
DROP TABLE IF EXISTS `sys_menu_user`;
CREATE TABLE `sys_menu_user` (
  `id` BIGINT NOT NULL AUTO_INCREMENT,
  `menu_id` BIGINT NOT NULL COMMENT '菜单ID',
  `user_id` BIGINT NOT NULL COMMENT '用户ID',
  PRIMARY KEY (`id`),
  KEY `idx_menu_id` (`menu_id`),
  KEY `idx_user_id` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='菜单-用户关联表';

-- 7. 菜单-岗位关联表
DROP TABLE IF EXISTS `sys_menu_post`;
CREATE TABLE `sys_menu_post` (
  `id` BIGINT NOT NULL AUTO_INCREMENT,
  `menu_id` BIGINT NOT NULL COMMENT '菜单ID',
  `post_id` BIGINT NOT NULL COMMENT '岗位ID',
  PRIMARY KEY (`id`),
  KEY `idx_menu_id` (`menu_id`),
  KEY `idx_post_id` (`post_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='菜单-岗位关联表';

-- 8. 菜单-组织关联表
DROP TABLE IF EXISTS `sys_menu_dept`;
CREATE TABLE `sys_menu_dept` (
  `id` BIGINT NOT NULL AUTO_INCREMENT,
  `menu_id` BIGINT NOT NULL COMMENT '菜单ID',
  `dept_id` BIGINT NOT NULL COMMENT '组织ID',
  PRIMARY KEY (`id`),
  KEY `idx_menu_id` (`menu_id`),
  KEY `idx_dept_id` (`dept_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='菜单-组织关联表';

-- 9. 菜单接口表
DROP TABLE IF EXISTS `sys_menu_api`;
CREATE TABLE `sys_menu_api` (
  `id` BIGINT NOT NULL AUTO_INCREMENT,
  `menu_id` BIGINT NOT NULL COMMENT '菜单ID',
  `api_path` VARCHAR(255) NOT NULL COMMENT '接口路径',
  `api_method` VARCHAR(10) NOT NULL COMMENT '请求方法: GET/POST/PUT/DELETE',
  `api_desc` VARCHAR(255) DEFAULT NULL COMMENT '接口描述',
  PRIMARY KEY (`id`),
  KEY `idx_menu_id` (`menu_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='菜单接口表';

-- 10. Casbin权限表 (p: role->api, g: dept/user/post->role)
DROP TABLE IF EXISTS `casbin_rule`;
CREATE TABLE `casbin_rule` (
  `id` BIGINT NOT NULL AUTO_INCREMENT,
  `ptype` VARCHAR(10) NOT NULL COMMENT 'p=策略, g=角色分配',
  `v0` VARCHAR(255) DEFAULT NULL COMMENT '主体(subject)',
  `v1` VARCHAR(255) DEFAULT NULL COMMENT '客体(object/role)',
  `v2` VARCHAR(255) DEFAULT NULL COMMENT '动作(action)',
  `v3` VARCHAR(255) DEFAULT NULL,
  `v4` VARCHAR(255) DEFAULT NULL,
  `v5` VARCHAR(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_ptype` (`ptype`),
  KEY `idx_v0` (`v0`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='Casbin权限规则表';

-- =====================================================
-- 初始数据
-- =====================================================

-- 管理员用户 (密码: admin123)
INSERT INTO `sys_user` (`user_id`, `username`, `password`, `nickname`, `status`, `dept_id`) VALUES
(1, 'admin', '{bcrypt}$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5Eh', '超级管理员', 1, 1);

-- 默认组织
INSERT INTO `sys_dept` (`dept_id`, `name`, `parent_id`, `sort_order`) VALUES
(1, '总公司', 0, 0),
(2, '技术部', 1, 1),
(3, '市场部', 1, 2);

-- 默认角色
INSERT INTO `sys_role` (`role_id`, `role_name`, `role_code`, `role_desc`) VALUES
(1, '超级管理员', 'ROLE_ADMIN', '拥有所有权限'),
(2, '普通用户', 'ROLE_USER', '普通用户权限');

-- 默认岗位
INSERT INTO `sys_post` (`post_id`, `post_name`, `post_code`, `post_sort`) VALUES
(1, '技术总监', 'CTO', 1),
(2, '开发工程师', 'DEV', 2),
(3, '产品经理', 'PM', 3);

-- Casbin规则示例: 角色->API权限
-- p, ROLE_ADMIN, /api/**, ALL
-- p, ROLE_USER, /api/user/**, GET
-- g, sys_dept:1, ROLE_ADMIN  (部门1 -> 管理员角色)
-- g, sys_user:1, ROLE_ADMIN  (用户1 -> 管理员角色)
-- g, sys_post:1, ROLE_ADMIN  (岗位1 -> 管理员角色)
INSERT INTO `casbin_rule` (`ptype`, `v0`, `v1`, `v2`) VALUES
('p', 'ROLE_ADMIN', '/api/.*', 'ALL'),
('p', 'ROLE_USER', '/api/user/.*', 'GET'),
('g', 'sys_dept:1', 'ROLE_ADMIN', NULL),
('g', 'sys_user:1', 'ROLE_ADMIN', NULL),
('g', 'sys_post:1', 'ROLE_ADMIN', NULL);