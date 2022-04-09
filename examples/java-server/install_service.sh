#!/usr/bin/env bash

echo '==================1 移除 旧包============'
docker stop  demo-server
docker rm  demo-server
docker image  cike/demo-server:latest

#回到根目录

echo '==================2 开始编译 ============'
mvn package -Dmaven.test.skip=true && mvn docker:build
echo '==================3 编译完成 ============'

echo '==================4 启动reedis和demo-server ============'
#启动组织服务
docker-compose -f docker-compose.yml up -d demo-server

#回到根目录
cd -
