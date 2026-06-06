import { genApiCode } from '../src/api-gen.js';
import { existsSync, readdirSync, readFileSync, statSync } from 'fs';
import { resolve } from 'path';

function main(): void {
  const doc = process.argv[2] || './test/api-doc.json';
  const config = process.argv[3] || './test/config-parsets.esm.js';
  const output = process.argv[4] || './test/output';

  console.log('='.repeat(60));
  console.log('swagger2-doc-parser 测试 - 代码生成');
  console.log('='.repeat(60));
  console.log(`文档: ${doc}`);
  console.log(`配置: ${config}`);
  console.log(`输出: ${output}`);

  // 1. 验证输入文件存在
  if (!existsSync(resolve(doc))) {
    console.error(`❌ 错误: 文档文件 "${doc}" 不存在`);
    process.exit(1);
  }
  if (!existsSync(resolve(config))) {
    console.error(`❌ 错误: 配置文件 "${config}" 不存在`);
    process.exit(1);
  }

  console.log('\n✅ 输入文件验证通过');

  // 2. 生成代码
  try {
    genApiCode({
      doc,
      config,
      output,
      host: process.env.API_HOST || '',
    });
    console.log('\n✅ 代码生成成功');
  } catch (err) {
    console.error(`\n❌ 代码生成失败:`, err);
    process.exit(1);
  }

  // 3. 验证输出文件
  if (!existsSync(resolve(output))) {
    console.error(`❌ 错误: 输出目录 "${output}" 未创建`);
    process.exit(1);
  }

  const files = readdirSync(resolve(output));
  console.log(`\n📁 生成的文件 (${files.length} 个):`);

  let hasApi = false;
  let hasDefs = false;

  files.forEach((file) => {
    const filePath = resolve(output, file);
    if (statSync(filePath).isDirectory()) {
      if (file === 'definitions') {
        hasDefs = true;
        const defFiles = readdirSync(filePath);
        console.log(`   📁 definitions/ (${defFiles.length} 个文件)`);
        defFiles.forEach(f => console.log(`      📄 ${f}`));
      }
      return;
    }
    if (file.endsWith('.ts') || file.endsWith('.dart') || file.endsWith('.js') || file.endsWith('.py') || file.endsWith('.java') || file.endsWith('.go')) {
      hasApi = true;
      const content = readFileSync(filePath, 'utf-8');
      const lines = content.split('\n').length;
      console.log(`   📄 ${file} (${lines} 行)`);
    }
  });

  if (hasApi) {
    console.log('\n✅ API 接口文件生成成功');
  } else if (hasDefs) {
    console.log('\n⚠️ 只生成了 definitions 文件（未识别 API 控制器）');
  } else {
    console.error('\n❌ 未生成任何代码文件');
    process.exit(1);
  }

  console.log('\n🎉 全部测试通过！');
}

main();