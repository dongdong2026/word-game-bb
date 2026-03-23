#!/bin/bash

# 配置环境变量
export VOLCENGINE_AK="AKLTNjljZDFmYjRhOTg3NGM4MzkyZGYwYjgwMDdmNzgwYTA"
export VOLCENGINE_SK="Tm1ZeU56ZG1PR1UzTlRVNU5HRmxNamc0WTJNeE16WmtZbVkxT1RjeVpqUQ=="

# 读取缺失图片列表并逐个生成
cd /Users/dongclaw/Documents/trae_projects/word-game
node -e "
const fs = require('fs');
const missing = JSON.parse(fs.readFileSync('./missing_images.json', 'utf8'));
console.log(JSON.stringify(missing));
" | python3 -c "
import json, sys
data = json.load(sys.stdin)
for item in data:
    print(f'{item[\"index\"]}:{item[\"cn\"]}:{item[\"pinyin\"]}:{item[\"path\"]}')
" > missing.txt

echo "开始生成图片..."
