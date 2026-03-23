import os
import replicate
import requests
import time

# 设置 API Token
os.environ["REPLICATE_API_TOKEN"] = "r8_doOyfd7Ibfq44RuiFaPX69ftFRkPWZG3DOR3x"

# 从 words.js 解析单词列表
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
            
            # 提取 img 路径，提取序号
            if 'img:' in line:
                start = line.find('img:') + 4
                end = line.find('}', start)
                if end > start:
                    img_val = line[start:end].strip()
                    if img_val.endswith(','):
                        img_val = img_val[:-1]
                    img = img_val.strip('"\'')
            
            if en and pinyin:
                # 从 img 路径提取序号，比如 images/qiu_1.png → 1
                index_from_path = 1
                if img:
                    basename = os.path.basename(img)
                    if '_' in basename:
                        try:
                            index_str = basename.split('_')[1].split('.')[0]
                            index_from_path = int(index_str)
                        except:
                            pass
                words.append({
                    'en': en,
                    'cn': cn,
                    'pinyin': pinyin,
                    'index': index_from_path
                })
    
    return words

SAVE_DIR = "images"
if not os.path.exists(SAVE_DIR):
    os.makedirs(SAVE_DIR)

# 从 words.js 读取单词列表
word_list = parse_words_js()
if not word_list:
    print("⚠️ 无法从 words.js 读取单词列表")
    exit(1)

# 检查哪些已经生成过了，跳过已存在的文件
words_to_generate = []
for item in word_list:
    filename = f"{item['pinyin']}_{item['index']}.png"
    filepath = os.path.join(SAVE_DIR, filename)
    if not os.path.exists(filepath) or os.path.getsize(filepath) < 1000:
        words_to_generate.append(item)

def download_image(url, filepath):
    try:
        response = requests.get(url, timeout=30)
        if response.status_code == 200:
            # Flux 返回的是 webp，但我们保存为 png 保持和原有命名一致
            with open(filepath, 'wb') as f:
                f.write(response.content)
            return True
    except Exception as e:
        print(f"下载失败: {e}")
    return False

print(f"🚀 正在使用 Replicate Flux [schnell] 生成单词图片...")
print(f"📋 words.js 共 {len(word_list)} 个单词，需要生成 {len(words_to_generate)} 张（跳过已存在）")
print()

success_count = 0
for idx, item in enumerate(words_to_generate, 1):
    word = item["en"]
    cn_word = item["cn"]
    filename = f"{item['pinyin']}_{item['index']}.png"
    filepath = os.path.join(SAVE_DIR, filename)
    
    # 构造适合幼儿识字卡片的 Prompt
    prompt = f"A simple clear {word}, colorful 3D cartoon style, isolated on pure white background, high resolution, toddler friendly, soft shadows, vibrant colors, easy to recognize"
    
    print(f"🎨 [{idx}/{len(words_to_generate)}] 正在生图: {cn_word} ({word})...")
    
    try:
        # 使用 flux-schnell 模型 (速度快，便宜，质量好)
        output = replicate.run(
            "black-forest-labs/flux-schnell",
            input={
                "prompt": prompt,
                "aspect_ratio": "1:1",
                "output_format": "png",
                "output_quality": 90
            }
        )
        
        # 获取图片 URL (output 是一个列表)
        if output and len(output) > 0:
            image_url = output[0]
            if download_image(image_url, filepath):
                print(f"✅ 已保存: {filename}")
                success_count += 1
            else:
                print(f"❌ 下载图片失败: {cn_word}")
        else:
            print(f"❌ 生图未返回结果: {cn_word}")
            
    except Exception as e:
        print(f"❌ 生图出错: {cn_word} - {e}")
    
    # 限流，避免触发 Replicate 限制
    time.sleep(2)

print(f"\n✨ 任务结束！成功生成 {success_count} / {len(words_to_generate)} 张高质量图片")
print(f"💡 图片保存在 {SAVE_DIR}/ 目录下，全部命名和 words.js 对应，可以直接使用")
