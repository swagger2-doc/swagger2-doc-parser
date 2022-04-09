#!/usr/bin/env bash

echo '==================1 移除 旧包============'
docker stop redis2 demo-server
docker rm redis2 demo-server
docker image rm redis:alpine cike/demo-server:latest

#回到根目录

echo '==================2 开始编译 ============'
mvn package -Dmaven.test.skip=true && mvn docker:build
echo '==================3 编译完成 ============'

echo '==================4 启动reedis和demo-server ============'
#启动组织服务
docker-compose -f docker-compose.yml up -d redis2
docker-compose -f docker-compose.yml up -d demo-server

#回到根目录
cd -
