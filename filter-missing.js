#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const allMissing = require('./missing_images.json');
const reallyMissing = allMissing.filter(item => {
  const fullPath = path.join(__dirname, item.path);
  const stats = fs.existsSync(fullPath) ? fs.statSync(fullPath) : null;
  // 如果文件小于100KB，说明是旧的占位，需要重新生成
  if (!stats || stats.size < 100 * 1024) {
    return true;
  }
  return false;
});

console.log(`过滤后还剩 ${reallyMissing.length} 张图片需要生成:`);
reallyMissing.forEach(item => {
  console.log(`  ${item.index}. ${item.cn} -> ${item.path}`);
});

fs.writeFileSync('./missing_images.json', JSON.stringify(reallyMissing, null, 2));
