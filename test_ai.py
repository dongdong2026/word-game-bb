import os
import requests
import time

# 测试 Pollinations AI (Flux 模型)
def test_download():
    word = "apple"
    pinyin = "pingguo"
    index = 7
    
    # 构造 Prompt：幼儿认知风格，白底，3D卡通
    prompt = f"a simple clear red apple, isolated on white background, 3D cartoon style, toddler friendly, high quality"
    encoded_prompt = requests.utils.quote(prompt)
    
    # 使用用户提供的 Flux 模型接口
    url = f"https://image.pollinations.ai/prompt/{encoded_prompt}?width=512&height=512&model=flux&nologo=true"
    
    save_path = "images/test_ai_apple.png"
    if not os.path.exists("images"):
        os.makedirs("images")
        
    print(f"🚀 正在尝试使用 Pollinations AI (Flux) 生成图片: {word}...")
    
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36"
    }
    
    try:
        response = requests.get(url, headers=headers, timeout=60)
        if response.status_code == 200:
            with open(save_path, 'wb') as f:
                f.write(response.content)
            print(f"✅ 下载成功！请查看: {save_path}")
            return True
        else:
            print(f"❌ 下载失败，状态码: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ 出错: {e}")
        return False

if __name__ == "__main__":
    test_download()
