#!/usr/bin/env node
const { SignatureV4 } = require('@smithy/signature-v4');
const { Sha256 } = require('@aws-crypto/sha256-js');
const { HttpRequest } = require('@smithy/protocol-http');
const { fetch } = require('undici');
const fs = require('fs');
const path = require('path');

// ========== 配置 ==========
const AK = process.env.VOLCENGINE_AK;
const SK = process.env.VOLCENGINE_SK;

if (!AK || !SK) {
  console.log(JSON.stringify({
    success: false,
    error: {
      code: 'MISSING_CREDENTIALS',
      message: 'Please set VOLCENGINE_AK and VOLCENGINE_SK'
    }
  }));
  process.exit(1);
}

// 读取缺失图片列表
const missingImages = require('/Users/dongclaw/Documents/trae_projects/word-game/missing_images.json');

const versionMap = {
  v30: 'jimeng-v3.0',
  v31: 'jimeng-v3.1',
  v40: 'jimeng-v4.0',
};

async function generateImage(prompt, version, ratio, count, outputDir) {
  const [w, h] = ratio.split(':').map(Number);
  const maxSide = 1024;
  let width, height;
  if (w >= h) {
    width = maxSide;
    height = Math.round((h / w) * maxSide);
  } else {
    height = maxSide;
    width = Math.round((w / h) * maxSide);
  }

  const body = {
    Action: 'CreateImageTask',
    Version: '2021-09-01',
    Prompt: prompt,
    ModelVersion: versionMap[version] || versionMap.v40,
    Count: count,
    Width: width,
    Height: height,
  };

  const endpoint = 'open.volcengineapi.com';
  const query = new URLSearchParams({
    Action: 'CreateImageTask',
    Version: '2021-09-01',
  });
  const url = `https://${endpoint}/?${query.toString()}`;

  const hostname = endpoint;
  const pathname = '/';
  const method = 'POST';

  const request = new HttpRequest({
    method,
    hostname,
    path: pathname + '?' + query.toString(),
    body: JSON.stringify(body),
    headers: {
      'content-type': 'application/json',
      host: hostname,
    },
  });

  const signer = new SignatureV4({
    credentials: {
      accessKeyId: AK,
      secretAccessKey: SK,
    },
    region: 'cn-north-1',
    service: 'douliang',
    sha256: Sha256,
  });

  const signed = await signer.sign(request);
  const response = await fetch(url, {
    method,
    headers: signed.headers,
    body: JSON.stringify(body),
  });

  return response.json();
}

async function queryResult(taskId) {
  const body = {
    TaskId: taskId,
  };

  const endpoint = 'open.volcengineapi.com';
  const query = new URLSearchParams({
    Action: 'GetImageTaskResult',
    Version: '2021-09-01',
  });
  const url = `https://${endpoint}/?${query.toString()}`;

  const hostname = endpoint;
  const pathname = '/';
  const method = 'POST';

  const request = new HttpRequest({
    method,
    hostname,
    path: pathname + '?' + query.toString(),
    body: JSON.stringify(body),
    headers: {
      'content-type': 'application/json',
      host: hostname,
    },
  });

  const signer = new SignatureV4({
    credentials: {
      accessKeyId: AK,
      secretAccessKey: SK,
    },
    region: 'cn-north-1',
    service: 'douliang',
    sha256: Sha256,
  });

  const signed = await signer.sign(request);
  const response = await fetch(url, {
    method,
    headers: signed.headers,
    body: JSON.stringify(body),
  });

  return response.json();
}

async function processItem(item) {
  const { cn, pinyin, index, path: imgPath } = item;
  const fullPath = `/Users/dongclaw/Documents/trae_projects/word-game/${imgPath}`;
  
  // 提示词：简洁清晰的{cn}示意图，扁平化设计，纯色背景，主体居中，适合儿童识字卡片
  const prompt = `${cn}，简洁清晰的${cn}示意图，扁平化设计，纯色浅色背景，主体居中，适合儿童识字卡片`;
  console.log(`[${index}] 开始生成: ${cn} - ${prompt}`);

  try {
    const data = await generateImage(prompt, 'v40', '1:1', 1, path.dirname(fullPath));
    
    if (data.Error) {
      console.error(`[${index}] 生成失败:`, data.Error);
      return { item, success: false, error: data.Error };
    }

    if (!data.Result || !data.Result.TaskId) {
      console.error(`[${index}] 响应格式错误:`, data);
      return { item, success: false, error: 'Invalid response' };
    }

    const taskId = data.Result.TaskId;
    console.log(`[${index}] 任务已提交: ${taskId}，等待生成...`);

    // 等待一会儿查询结果
    await sleep(3000);

    for (let i = 0; i < 20; i++) { // 最多等待 20 * 3s = 60s
      const queryData = await queryResult(taskId);
      
      if (queryData.Error) {
        console.error(`[${index}] 查询失败:`, queryData.Error);
        return { item, success: false, error: queryData.Error };
      }

      if (!queryData.Result) {
        console.error(`[${index}] 查询响应格式错误`);
        return { item, success: false, error: 'Invalid query response' };
      }

      const status = queryData.Result.Status;

      if (status === 'succeeded') {
        // 下载图片
        if (queryData.Result.Contents && queryData.Result.Contents.length > 0) {
          const content = queryData.Result.Contents[0];
          if (content.BinaryDataBase64) {
            const buffer = Buffer.from(content.BinaryDataBase64, 'base64');
            fs.writeFileSync(fullPath, buffer);
            console.log(`[${index}] ✅ 成功生成: ${fullPath}`);
            return { item, success: true, path: fullPath };
          }
        }
      }

      if (status === 'failed') {
        console.error(`[${index}] ❌ 生成失败: ${queryData.Result.ErrorMessage || 'unknown error'}`);
        return { item, success: false, error: queryData.Result.ErrorMessage || 'Generation failed' };
      }

      // still processing
      console.log(`[${index}] ⏳ 正在处理中 (${i + 1}/20)... status: ${status}`);
      await sleep(5000);
    }

    console.error(`[${index}] ⏱️ 超时`);
    return { item, success: false, error: 'Timeout' };
  } catch (e) {
    console.error(`[${index}] 💥 异常:`, e.message);
    return { item, success: false, error: e.message };
  }
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// 主函数
async function main() {
  console.log(`开始批量生成，共 ${missingImages.length} 张图片`);

  const results = [];
  for (const item of missingImages) {
    const result = await processItem(item);
    results.push(result);
    await sleep(2000); // 间隔请求避免限流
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

  console.log('\n完成！');
}

main().catch(e => {
  console.error('💥 全局异常:', e.message);
  process.exit(1);
});
