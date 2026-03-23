import os
import requests
import time

# 从 words.js 手动提取数据（更稳妥的方式）
def parse_words_js():
    with open('words.js', 'r', encoding='utf-8') as f:
        lines = f.readlines()
    
    words = []
    index = 1
    for line in lines:
        line = line.strip()
        # 跳过注释和空行
        if not line or line.startswith('//') or line == 'const words = [' or line == '];':
            continue
        
        # 去掉末尾逗号
        if line.endswith(','):
            line = line[:-1]
        
        # 这一行是一个对象 { en: "...", cn: "...", ... }
        if line.startswith('{') and line.endswith('}'):
            # 手动解析各个字段
            en = None
            cn = None
            category = None
            pinyin = None
            img = None
            
            # 提取 en
            if 'en:' in line:
                start = line.find('en:') + 3
                end = line.find(',', start) if ',' in line[start:] else len(line)
                if end > start:
                    en_val = line[start:end].strip()
                    en = en_val.strip('"\'')
            
            # 提取 cn
            if 'cn:' in line:
                start = line.find('cn:') + 3
                end = line.find(',', start) if ',' in line[start:] else len(line)
                if end > start:
                    cn_val = line[start:end].strip()
                    cn = cn_val.strip('"\'')
            
            # 提取 pinyin
            if 'pinyin:' in line:
                start = line.find('pinyin:') + 7
                end = line.find(',', start) if ',' in line[start:] else len(line)
                if end > start:
                    py_val = line[start:end].strip()
                    pinyin = py_val.strip('"\'')
            
            # 提取 img
            if 'img:' in line:
                start = line.find('img:') + 4
                end = line.find('}', start)
                if end > start:
                    img_val = line[start:end].strip()
                    if img_val.endswith(','):
                        img_val = img_val[:-1]
                    img = img_val.strip('"\'')
            
            if en and cn and pinyin and img:
                words.append({
                    'en': en,
                    'cn': cn,
                    'pinyin': pinyin,
                    'img': img,
                    'index': index
                })
                index += 1
    
    return words if words else None

SAVE_DIR = "images"
if not os.path.exists(SAVE_DIR):
    os.makedirs(SAVE_DIR)

# 尝试从 words.js 读取
words = parse_words_js()
if not words:
    print("⚠️ 无法从 words.js 读取，使用内置列表")
    # 这里留空，让用户知道需要检查
    exit(1)

# 过滤掉已经是在线URL的单词（前8个已经用了loremflickr在线链接）
# 需要下载的是那些用本地 images/ 路径的单词
words_to_download = [w for w in words if w.get('img', '').startswith('images/')]

print(f"🚀 批量下载单词图片，使用 LoremFlickr 服务")
print(f"📋 共 {len(words)} 个单词，需要下载 {len(words_to_download)} 张到本地")

headers = {
    "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
}

success_count = 0
for item in words_to_download:
    en_word = item["en"]
    cn_word = item["cn"]
    pinyin = item["pinyin"]
    index = item["index"]
    
    filename = f"{pinyin}_{index}.png"
    filepath = os.path.join(SAVE_DIR, filename)
    
    # 使用英文关键词搜索，结果更准确
    # LoremFlickr 会根据关键词返回相关图片
    keywords = f"{en_word}"
    if ',' in en_word:
        keywords = en_word.replace(' ', ',')
    else:
        keywords = en_word.replace(' ', ',')
    
    # 使用 512x512 尺寸，适合幼儿识字卡片
    url = f"https://loremflickr.com/512/512/{keywords}/all"
    
    retries = 3
    success = False
    for i in range(retries):
        try:
            response = requests.get(url, headers=headers, timeout=30, allow_redirects=True)
            if response.status_code == 200 and len(response.content) > 1000:
                with open(filepath, 'wb') as f:
                    f.write(response.content)
                print(f"✅ [{success_count+1}/{len(words_to_download)}] 已完成: {filename} - {cn_word} ({en_word})")
                success_count += 1
                success = True
                break
            else:
                print(f"⚠️ 第 {i+1} 次尝试失败: {cn_word} (大小: {len(response.content)} bytes)")
        except requests.exceptions.RequestException as e:
            print(f"❌ 第 {i+1} 次尝试出错: {cn_word} - {e}")
        
        if i < retries - 1:
            print(f"🔄 等待 2 秒后重试...")
            time.sleep(2)
    
    if not success:
        print(f"❌ 最终失败: {cn_word} ({en_word}) 无法下载")
    
    # 限流，避免被封
    time.sleep(1)

print(f"\n✨ 下载任务完成！成功下载 {success_count} / {len(words_to_download)} 张图片")
print(f"💡 图片保存在 {SAVE_DIR}/ 目录下")
