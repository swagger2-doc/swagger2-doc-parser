"""SQLAlchemy ORM models — mirrors sys_user / sys_role / sys_dept / sys_menu / sys_post."""
from sqlalchemy import Column, BigInteger, String, Integer, DateTime
from sqlalchemy.sql import func
from utils.db import Base


class SysUser(Base):
    __tablename__ = 'sys_user'
    __table_args__ = {'extend_existing': True}
    user_id = Column(BigInteger, primary_key=True, autoincrement=True)
    username = Column(String(64))
    password = Column(String(256))
    nickname = Column(String(64), nullable=True)
    mobile = Column(String(32), nullable=True)
    email = Column(String(128), nullable=True)
    status = Column(Integer, default=0)
    dept_id = Column(BigInteger, nullable=True)
    del_flag = Column(Integer, default=0)
    create_time = Column(DateTime, server_default=func.now())


class SysRole(Base):
    __tablename__ = 'sys_role'
    __table_args__ = {'extend_existing': True}
    role_id = Column(BigInteger, primary_key=True, autoincrement=True)
    role_name = Column(String(64))
    role_code = Column(String(64))
    role_desc = Column(String(256), nullable=True)
    status = Column(Integer, default=0)
    del_flag = Column(Integer, default=0)
    create_time = Column(DateTime, server_default=func.now())


class SysDept(Base):
    __tablename__ = 'sys_dept'
    __table_args__ = {'extend_existing': True}
    dept_id = Column(BigInteger, primary_key=True, autoincrement=True)
    name = Column(String(64))
    parent_id = Column(BigInteger, nullable=True)
    sort_order = Column(Integer, default=0)
    del_flag = Column(Integer, default=0)


class SysMenu(Base):
    __tablename__ = 'sys_menu'
    __table_args__ = {'extend_existing': True}
    menu_id = Column(BigInteger, primary_key=True, autoincrement=True)
    name = Column(String(64))
    parent_id = Column(BigInteger, nullable=True)
    path = Column(String(256), nullable=True)
    icon = Column(String(128), nullable=True)
    sort_order = Column(Integer, default=0)
    type = Column(String(16), nullable=True)
    permission = Column(String(128), nullable=True)
    del_flag = Column(Integer, default=0)


class SysPost(Base):
    __tablename__ = 'sys_post'
    __table_args__ = {'extend_existing': True}
    post_id = Column(BigInteger, primary_key=True, autoincrement=True)
    post_name = Column(String(64))
    post_code = Column(String(64))
    post_sort = Column(Integer, default=0)
    del_flag = Column(Integer, default=0)