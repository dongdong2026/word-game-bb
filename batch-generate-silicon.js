#!/usr/bin/node
const fs = require('fs');
const path = require('path');

// 硅基流动配置
const API_KEY = 'sk-ellauxhctzxugpwnzontcipvmnqqlfyjzmdimoafqqpvzifj';
const API_URL = 'https://api.siliconflow.cn/v1/images/generations';

// 读取缺失图片列表
const missingImages = require('./jingcha-retry.json');

// 生成配置
const model = 'Kwai-Kolors/Kolors';
const image_size = '1024x1024';
const batch_size = 1;

async function generateImage(prompt) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model,
      prompt,
      image_size,
      batch_size,
      num_inference_steps: 20,
      guidance_scale: 7.5
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`API error: ${response.status} - ${error}`);
  }

  return response.json();
}

async function processItem(item) {
  const { cn, pinyin, index, path: imgPath } = item;
  const fullPath = path.join('/Users/dongclaw/Documents/trae_projects/word-game', imgPath);
  
  const prompt = `扁平化卡通，${cn}，儿童卡片`;
  
  console.log(`[${index}] 开始生成: ${cn} - ${prompt}`);
  
  try {
    const data = await generateImage(prompt);
    
    if (!data.images || data.images.length === 0) {
      console.error(`[${index}] 生成失败: 没有返回图片`);
      return { item, success: false, error: 'No images returned' };
    }

    // 获取第一张图片
    const imageUrl = data.images[0].url;
    
    // 下载图片
    const imageResponse = await fetch(imageUrl);
    if (!imageResponse.ok) {
      throw new Error(`Failed to download image: ${imageResponse.status}`);
    }

    const arrayBuffer = await imageResponse.arrayBuffer();
    fs.writeFileSync(fullPath, Buffer.from(arrayBuffer));

    console.log(`[${index}] ✅ 成功保存: ${fullPath}`);
    return { item, success: true, path: fullPath };
  } catch (error) {
    console.error(`[${index}] ❌ 生成失败: ${error.message}`);
    return { item, success: false, error: error.message };
  }
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function main() {
  console.log(`开始批量生成，共 ${missingImages.length} 张图片\n`);

  const results = [];
  for (const item of missingImages) {
    const result = await processItem(item);
    results.push(result);
    await sleep(10000); // 间隔10秒，避免触发IPM限流
  }

  console.log('\n========== 批量生成完成 ==========');
  const success = results.filter(r => r.success);
  const failed = results.filter(r => !r.success);

  console.log(`✅ 成功: ${success.length} 张`);
  console.log(`❌ 失败: ${failed.length} 张`);

  if (failed.length > 0) {
    console.log('\n失败列表:');
    failed.forEach(r => {
      console.log(`  - ${r.item.cn} (${r.item.index}): ${r.error}`);
    });
  }

  console.log('\n完成!');
}

main().catch(e => {
  console.error('💥 全局错误:', e.message);
  process.exit(1);
});
