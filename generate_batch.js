// 批量生成脚本
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// 配置环境变量
process.env.VOLCENGINE_AK = "AKLTNjljZDFmYjRhOTg3NGM4MzkyZGYwYjgwMDdmNzgwYTA";
process.env.VOLCENGINE_SK = "Tm1ZeU56ZG1PR1UzTlRVNU5HRmxNamc0WTJNeE16WmtZbVkxT1RjeVpqUQ==";

// 读取缺失图片列表
const missingImages = JSON.parse(fs.readFileSync('./missing_images.json', 'utf8'));

// 即梦生成脚本路径
const generatorPath = '/Users/dongclaw/.openclaw/skills/jimeng-ai/scripts/text2image.ts';

console.log(`开始为 ${missingImages.length} 个单词生成图片...`);

// 逐个提交生成任务
for (const item of missingImages) {
  // 构建提示词 - 简单清晰的示意图，适合儿童识字游戏
  const prompt = `${item.cn}，简洁清晰的${item.cn}示意图，扁平化设计，纯色背景，主体居中，适合儿童识字卡片`;
  const outputDir = path.dirname(item.path);
  const outputFullDir = `/Users/dongclaw/Documents/trae_projects/word-game/${outputDir}`;
  
  console.log(`\n===== 正在生成: ${item.index} - ${item.cn} =====`);
  console.log(`提示词: ${prompt}`);
  
  try {
    const command = `npx ts-node "${generatorPath}" "${prompt}" --version v40 --ratio 1:1 --count 1 --output "${outputFullDir}"`;
    const result = execSync(command, { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });
    console.log(result);
    
    // 解析结果，看是否完成
    try {
      const json = JSON.parse(result);
      if (json.success && json.images && json.images.length > 0) {
        // 移动图片到正确位置
        const generatedPath = json.images[0];
        const targetPath = `/Users/dongclaw/Documents/trae_projects/word-game/${item.path}`;
        console.log(`移动 ${generatedPath} -> ${targetPath}`);
        fs.copyFileSync(generatedPath, targetPath);
        console.log(`✓ ${item.cn} 已完成`);
      } else if (json.submitted) {
        console.log(`⏳ ${item.cn} 任务已提交，需要后续查询结果`);
      }
    } catch (e) {
      // 不是JSON输出，忽略
    }
    
  } catch (e) {
    console.error(`✗ 生成 ${item.cn} 失败:`, e.message);
  }
  
  // 等待一下避免请求过于频繁
  console.log('等待 3 秒...');
  execSync('sleep 3');
}

console.log('\n所有任务已提交，请等待一会儿后重新运行此脚本查询结果。');
