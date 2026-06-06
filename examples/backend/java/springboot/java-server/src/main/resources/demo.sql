/*
SQLyog Ultimate v12.09 (64 bit)
MySQL - 5.6.38 : Database - demo
*********************************************************************
*/


/*!40101 SET NAMES utf8 */;

/*!40101 SET SQL_MODE=''*/;

/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;
CREATE DATABASE /*!32312 IF NOT EXISTS*/`demo` /*!40100 DEFAULT CHARACTER SET utf8 */;

USE `demo`;

/*Table structure for table `t_user` */

DROP TABLE IF EXISTS `t_user`;

CREATE TABLE `t_user` (
  `id` varchar(50) NOT NULL COMMENT '唯一编号',
  `name` varchar(50) DEFAULT NULL COMMENT '账号名称',
  `nickname` varchar(50) DEFAULT NULL COMMENT '昵称',
  `mobile` varchar(50) DEFAULT NULL COMMENT '手机号码',
  `password` varchar(50) DEFAULT NULL COMMENT '密码',
  `type` int(11) DEFAULT '0' COMMENT '类型， 0-超级管理员 1-普通用户',
  `status` int(11) DEFAULT '1' COMMENT '状态，0-离职 1-普通员工 2-试用员工 3-外包人员',
  `avatar` varchar(500) DEFAULT NULL COMMENT '头像',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  `login_time` timestamp NULL DEFAULT CURRENT_TIMESTAMP COMMENT '上次登录时间',
  `open_id` varchar(50) DEFAULT NULL COMMENT '微信公众号OpenId',
  `union_id` varchar(50) DEFAULT NULL COMMENT '微信公众号UnionId',
  `birthday` date DEFAULT NULL COMMENT '生日',
  `email` varchar(100) DEFAULT NULL COMMENT '邮件',

  `manager_id` varchar(50) DEFAULT NULL COMMENT '直属上级',
  `company_id` varchar(50) DEFAULT NULL COMMENT '公司ID',
  `department_id` varchar(50) DEFAULT NUll COMMENT '部门ID',

  `deleted` int(11) DEFAULT '0' COMMENT '是否删除',
  `updated_time` timestamp NULL DEFAULT CURRENT_TIMESTAMP COMMENT '更新时间',
  `updated_by` varchar(50) DEFAULT NULL COMMENT '更新人',
  `created_time` timestamp NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `created_by` varchar(50) DEFAULT NULL COMMENT '创建人',
  PRIMARY KEY (`id`),
  UNIQUE KEY `mobile` (`mobile`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='用户表';

DROP TABLE IF EXISTS `t_organization`;

CREATE TABLE `t_organization` (
  `id` varchar(50) NOT NULL COMMENT '唯一编号',
  `parent_id` varchar(50) DEFAULT NULL COMMENT '上级ID',
  `name` varchar(50) DEFAULT NULL COMMENT '组织名称',
  `type` int(11) DEFAULT '0' COMMENT '类型，0-公司 1-部门',
  `status` int(11) DEFAULT '1' COMMENT '状态， 0-禁用 1-启用',

  `deleted` int(11) DEFAULT '0' COMMENT '是否删除',
  `updated_time` timestamp NULL DEFAULT CURRENT_TIMESTAMP COMMENT '更新时间',
  `updated_by` varchar(50) DEFAULT NULL COMMENT '更新人',
  `created_time` timestamp NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `created_by` varchar(50) DEFAULT NULL COMMENT '创建人',
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='组织架构表';

DROP TABLE IF EXISTS `t_role`;

CREATE TABLE `t_role` (
  `id` varchar(50) NOT NULL COMMENT '唯一编号',
  `name` varchar(50) DEFAULT NULL COMMENT '角色名称',
  `deleted` int(11) DEFAULT '0' COMMENT '是否删除',
  `updated_time` timestamp NULL DEFAULT CURRENT_TIMESTAMP COMMENT '更新时间',
  `updated_by` varchar(50) DEFAULT NULL COMMENT '更新人',
  `created_time` timestamp NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `created_by` varchar(50) DEFAULT NULL COMMENT '创建人',
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='角色表';

DROP TABLE IF EXISTS `t_user_role`;

CREATE TABLE `t_user_role` (
  `id` varchar(50) NOT NULL COMMENT '唯一编号',
  `role_id` varchar(50) DEFAULT NULL COMMENT '角色编号',
  `user_id` varchar(50) DEFAULT NULL COMMENT '用户编号',
  `deleted` int(11) DEFAULT '0' COMMENT '是否删除',
  `updated_time` timestamp NULL DEFAULT CURRENT_TIMESTAMP COMMENT '更新时间',
  `updated_by` varchar(50) DEFAULT NULL COMMENT '更新人',
  `created_time` timestamp NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `created_by` varchar(50) DEFAULT NULL COMMENT '创建人',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='用户角色关联表';

DROP TABLE IF EXISTS `t_permission`;

CREATE TABLE `t_permission` (
  `id` varchar(50) NOT NULL COMMENT '唯一编号',
  `name` varchar(50) DEFAULT NULL COMMENT '权限名称',
  `code` varchar(50) DEFAULT NULL COMMENT '权限Code',
  `deleted` int(11) DEFAULT '0' COMMENT '是否删除',
  `updated_time` timestamp NULL DEFAULT CURRENT_TIMESTAMP COMMENT '更新时间',
  `updated_by` varchar(50) DEFAULT NULL COMMENT '更新人',
  `created_time` timestamp NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `created_by` varchar(50) DEFAULT NULL COMMENT '创建人',
  PRIMARY KEY (`id`),
  UNIQUE KEY `code` (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='权限表';

DROP TABLE IF EXISTS `t_role_permission`;

CREATE TABLE `t_role_permission` (
  `id` varchar(50) NOT NULL COMMENT '唯一编号',
  `role_id` varchar(50) DEFAULT NULL COMMENT '角色编号',
  `permission_id` varchar(50) DEFAULT NULL COMMENT '权限编号',
  `deleted` int(11) DEFAULT '0' COMMENT '是否删除',
  `updated_time` timestamp NULL DEFAULT CURRENT_TIMESTAMP COMMENT '更新时间',
  `updated_by` varchar(50) DEFAULT NULL COMMENT '更新人',
  `created_time` timestamp NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `created_by` varchar(50) DEFAULT NULL COMMENT '创建人',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='角色权限关联表';


INSERT INTO `t_user` (id, name, password, nickname, mobile, avatar) VALUES (
  '0852a68b-3989-4e3c-b15b-946816fb9d42',
  'admin',
  md5('123456'),
  '管理员',
  '13648091632',
  'https://gimg2.baidu.com/image_search/src=http%3A%2F%2Fc-ssl.duitang.com%2Fuploads%2Fblog%2F202107%2F23%2F20210723221807_5e5d1.thumb.1000_0.jpg&refer=http%3A%2F%2Fc-ssl.duitang.com&app=2002&size=f9999,10000&q=a80&n=0&g=0n&fmt=auto?sec=1652076508&t=5933c35bacaf4f3b320ba4b90444e583'
)

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;
