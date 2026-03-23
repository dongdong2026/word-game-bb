const gridContainer = document.querySelector('.grid-container');
const levelText = document.getElementById('current-level');
const progressBar = document.getElementById('progress-bar');

let selected = null;
let matchedPairs = 0;
let currentLevel = 1;
const totalLevels = 10;
const wordsPerLevel = 8;

// 语音合成
function speak(text) {
  const msg = new SpeechSynthesisUtterance();
  msg.text = text;
  msg.lang = 'en-US';
  msg.rate = 0.8;
  window.speechSynthesis.speak(msg);
}

// 获取当前关卡的单词
function getLevelWords() {
  const start = (currentLevel - 1) * wordsPerLevel;
  const end = start + wordsPerLevel;
  return words.slice(start, end);
}

// 创建游戏网格
function createGrid() {
  const gameWords = getLevelWords();
  const items = [];

  gameWords.forEach(word => {
    items.push({ type: 'en', value: word.en, pair: word.cn, img: null });
    items.push({ type: 'cn', value: word.cn, pair: word.en, img: word.img });
  });

  shuffle(items);

  // 清空之前的网格
  gridContainer.innerHTML = '';
  
  items.forEach(item => {
    const gridItem = document.createElement('div');
    gridItem.classList.add('grid-item', item.type === 'en' ? 'word-en' : 'word-cn');
    
    // 如果是中文卡片，添加图片
    if (item.type === 'cn' && item.img) {
      const img = document.createElement('img');
      img.src = item.img;
      img.alt = item.value;
      img.classList.add('word-img');
      gridItem.appendChild(img);
    }
    
    const textSpan = document.createElement('span');
    textSpan.textContent = item.value;
    gridItem.appendChild(textSpan);

    gridItem.dataset.value = item.value;
    gridItem.dataset.pair = item.pair;
    gridItem.dataset.type = item.type;
    
    gridItem.addEventListener('click', () => onItemClick(gridItem));
    gridContainer.appendChild(gridItem);
  });

  // 更新进度显示
  updateProgress();
}

// 洗牌算法
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

// 更新进度 UI
function updateProgress() {
  levelText.textContent = `关卡: ${currentLevel} / ${totalLevels}`;
  const progress = (currentLevel / totalLevels) * 100;
  progressBar.style.width = `${progress}%`;
}

// 处理点击事件
function onItemClick(item) {
  // 防止点击已消除或已选中的项
  if (item.classList.contains('matched') || item.classList.contains('selected')) {
    return;
  }

  // 播放语音 (仅限英文单词)
  if (item.dataset.type === 'en') {
    speak(item.dataset.value);
  }

  if (!selected) {
    selected = item;
    item.classList.add('selected');
  } else {
    // 检查是否匹配
    if (selected.dataset.pair === item.dataset.value) {
      // 匹配成功
      selected.classList.add('matched');
      item.classList.add('matched');
      selected.classList.remove('selected');
      matchedPairs++;
      checkWin();
    } else {
      // 匹配失败
      const prevSelected = selected;
      item.classList.add('selected');
      setTimeout(() => {
        prevSelected.classList.remove('selected');
        item.classList.remove('selected');
      }, 300);
    }
    selected = null;
  }
}

// 检查是否通关
function checkWin() {
  if (matchedPairs === wordsPerLevel) {
    setTimeout(() => {
      if (currentLevel < totalLevels) {
        alert(`恭喜通关第 ${currentLevel} 关！准备进入下一关。`);
        currentLevel++;
        matchedPairs = 0;
        createGrid();
      } else {
        alert('太棒了！你已经完成了所有 10 个关卡，80 个幼儿认知词汇全部掌握！');
        if (confirm('想重新挑战吗？')) {
          currentLevel = 1;
          matchedPairs = 0;
          createGrid();
        }
      }
    }, 500);
  }
}

// 初始化游戏
createGrid();
