package com.neko.seed.demo.mapper;

import com.baomidou.mybatisplus.core.conditions.Wrapper;
import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.baomidou.mybatisplus.core.metadata.IPage;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.neko.seed.demo.entity.User;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

/**
 * 用户表(User)
 *
 * @author monik
 * @since 2021-01-24 19:49:40
 */
@Mapper
public interface UserMapper extends BaseMapper<User> {
    @Select("SELECT *" +
            " FROM t_user" +
            " ${ew.customSqlSegment}")
    IPage<User> getPageByParam(Page<User> page, @Param("ew") Wrapper queryWrapper);

    @Select("select t.*,(select count(1) from t_house_view where user_id = t.id) as houseViewNum  from t_user t " +
            " ${ew.customSqlSegment}")
    IPage<User> getPageByParamForAdmin(Page page, @Param("ew") QueryWrapper<User> queryWrapper);
}
