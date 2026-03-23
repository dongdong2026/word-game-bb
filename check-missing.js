#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

// 读取words.js文件
const wordsContent = fs.readFileSync('/Users/dongclaw/Documents/trae_projects/word-game/words.js', 'utf8');

// 提取words数组
const match = wordsContent.match(/const words = \[([\s\S]*)\];/);
if (!match) {
  console.error('无法找到words数组');
  process.exit(1);
}

// 解析每个单词对象
const lines = match[1].split('\n');
const missingImages = [];

lines.forEach(line => {
  // 匹配 { en: "ball", cn: "球", category: "object", pinyin: "qiu", img: "images/qiu_1.png" },
  const imgMatch = line.match(/img: "([^"]+)"/);
  if (imgMatch) {
    const imgPath = imgMatch[1];
    const fullPath = path.join('/Users/dongclaw/Documents/trae_projects/word-game', imgPath);
    // 提取cn和pinyin信息
const cnMatch = line.match(/cn: "([^"]+)"/);
const pinyinMatch = line.match(/pinyin: "([^"]+)"/);
const enMatch = line.match(/en: "([^"]+)"/);
const indexMatch = imgPath.match(/_(\d+)\.png/);
const index = indexMatch ? parseInt(indexMatch[1], 10) : 0;

// 只处理第9张及以后（第一关已经处理完了）
if (index >= 9) {
  missingImages.push({
    path: imgPath,
    cn: cnMatch ? cnMatch[1] : '',
    en: enMatch ? enMatch[1] : '',
    pinyin: pinyinMatch ? pinyinMatch[1] : '',
    index: index
  });
}
  }
});

console.log(`需要生成的图片数量: ${missingImages.length}`);
console.log('列表:');
missingImages.forEach(item => {
  console.log(`  ${item.index}. ${item.cn} (${item.en}) -> ${item.path}`);
});

// 输出JSON格式方便后续处理
fs.writeFileSync('/Users/dongclaw/Documents/trae_projects/word-game/missing_images.json', JSON.stringify(missingImages, null, 2));
