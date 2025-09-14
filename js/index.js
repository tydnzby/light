// 获取元素
const lightsContainer = document.getElementById('lights');
const personStatus = document.getElementById('person-status');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');

// 灯的状态数组（true: 开，false: 关），索引0不用，用1~100
let lightStates = new Array(101).fill(false);
let lightSum = new Array(101).fill(0)
let isRunning = false;
let currentPerson = 0;

// 封装：等待 n 毫秒
function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// 创建100盏灯
function createLights() {
  lightsContainer.innerHTML = '';
  for (let i = 1; i <= 100; i++) {
    const li = document.createElement('li');
    li.className = 'light';
    li.id = `light-${i}`;
    li.title = `灯 ${i}`;
    // li.innerHTML = `${lightSum[i]}<br>${i}`;
    lightsContainer.appendChild(li);
  }
}

// 更新所有灯的UI
function updateLightsUI() {
  for (let i = 1; i <= 100; i++) {
    const light = document.getElementById(`light-${i}`);
    if (lightStates[i]) {
      light.classList.add('on');
    } else {
      light.classList.remove('on');
    }
  }
}

// 高亮被操作的灯（短暂效果）
function highlightLight(id) {
  const light = document.getElementById(`light-${id}`);
  light.classList.add('highlight');
  setTimeout(() => {
    light.classList.remove('highlight');
  }, 500); // 高亮0.5秒
}

// 模拟第n个人操作
async function simulatePerson(n) {
  personStatus.textContent = n;

  // 遍历n的所有倍数：n, 2n, 3n, ...
  for (let k = n; k <= 100; k += n) {
    lightStates[k] = !lightStates[k]; // 切换状态
    lightSum[k]++;
    document.getElementById(`light-${k}`).innerHTML = `${lightSum[k]}<br>${k}`;
    updateLightsUI();
    highlightLight(k);
    // await new Promise(resolve => setTimeout(resolve, 1)); // 每次操作间隔200ms
  }
}

// 开始模拟
async function startSimulation() {
  if (isRunning) return;
  isRunning = true;
  startBtn.disabled = true;

  // 从第1个人到第100个人，按顺序执行
  for (currentPerson = 1; currentPerson <= 100; currentPerson++) {
    await simulatePerson(currentPerson);
    await wait(1000);
  }

  personStatus.textContent = "完成！";
  startBtn.disabled = false;
  isRunning = false;
}

// 重置
function reset() {
  if (isRunning) return;
  lightStates = new Array(101).fill(false);
  updateLightsUI();
  personStatus.textContent = "0";
  startBtn.disabled = false;
}

// 初始化
createLights();
updateLightsUI();

// 绑定事件
startBtn.addEventListener('click', startSimulation);
resetBtn.addEventListener('click', reset);
