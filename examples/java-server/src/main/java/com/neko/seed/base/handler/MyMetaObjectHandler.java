package com.neko.seed.base.handler;

import com.baomidou.mybatisplus.core.handlers.MetaObjectHandler;
import org.apache.ibatis.reflection.MetaObject;
import org.springframework.stereotype.Component;

import java.util.Date;

/**
 * MybatisPlus自动写入参数配置
 *
 * @author Li Jinhui
 * @update 2018/12/28 10:46
 * @since 2018/12/6 10:00
 */
@Component
public class MyMetaObjectHandler implements MetaObjectHandler {


    /**
     * 自动插入创建时间到create_time字段
     */
    @Override
    public void insertFill(MetaObject metaObject) {
        // 默认插入的时间戳对应数据库的int类型
        // 若要使用精确到秒级的时间戳请将getCurrentUnixTimestamp()改成System.currentTimeMillis()并在数据库中设置long类型的create_time字段
        Object createTime = getFieldValByName("createdTime", metaObject);
        if (createTime == null) {
            setFieldValByName("createdTime", new Date(), metaObject);
        }

        Object createdBy = getFieldValByName("createdBy", metaObject);
        if (createTime == null) {
            setFieldValByName("createdBy", new Date(), metaObject);
        }
    }

    /**
     * 自动插入更新时间到update_time字段
     */
    @Override
    public void updateFill(MetaObject metaObject) {
        // 默认插入的时间戳对应数据库的int类型
        // 若要使用精确到秒级的时间戳请将getCurrentUnixTimestamp()改成System.currentTimeMillis()并在数据库中设置long类型的create_time字段
        this.setFieldValByName("updateTime",new Date(), metaObject);
    }

}
