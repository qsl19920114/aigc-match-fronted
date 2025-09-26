<template>
  <div class="game-hub">
    <div class="hub-container" ref="scrollContainer">
      <!-- 顶部装饰圆形背景 -->
      <div class="top-circle"></div>
      
      <!-- 顶部装饰元素 -->
      <div class="top-decoration">
        <div class="decoration-icon"></div>
        <div class="decoration-line left"></div>
        <div class="decoration-line right"></div>
      </div>

      <!-- 游戏流程列表 -->
      <div class="process-list">
        <!-- 制皮流程 -->
        <div class="process-item leather-process" @click="enterProcess('leather-making')">
          <div class="process-card-container">
            <div class="process-image-mask">
              <img src="/assets/20250917-131832.png" alt="制皮工艺" class="process-bg-image" />
              <img src="/assets/20250917-131832.png" alt="制皮装饰" class="process-decoration" />
            </div>
            <div class="process-title-vertical">制皮</div>
            <div class="process-description-vertical">
              <span class="desc-line">在春天选料，经浸泡、绷框、</span>
              <span class="desc-line">反复刮毛处理后，再按影人</span>
              <span class="desc-line">特点选取背腰等不同皮质以备</span>
              <span class="desc-line">雕刻。</span>
            </div>
          </div>
        </div>

        <!-- 画稿流程 -->
        <div class="process-item drawing-process" @click="enterProcess('drawing')" :class="{ disabled: !processStatus.leather }">
          <div class="process-card-container rotated-slight-left">
            <div class="process-image-mask">
              <img src="/assets/20250917-131840.png" alt="画稿设计" class="process-bg-image" />
            </div>
            <div class="process-title-vertical">画稿</div>
          </div>
        </div>

        <!-- 雕刻流程 -->
        <div class="process-item carving-process" @click="enterProcess('carving')" :class="{ disabled: !processStatus.drawing }">
          <div class="process-card-container rotated-slight-left">
            <div class="process-image-mask">
              <img src="/assets/20250917-131840.png" alt="雕刻工艺" class="process-bg-image" />
            </div>
            <div class="process-title-vertical">雕刻</div>
          </div>
        </div>

        <!-- 敷彩流程 -->
        <div class="process-item coloring-process" @click="enterProcess('coloring')" :class="{ disabled: !processStatus.carving }">
          <div class="process-card-container rotated-slight-right">
            <div class="process-image-mask">
              <img src="/assets/20250917-131846.png" alt="敷彩上色" class="process-bg-image" />
            </div>
            <div class="process-title-vertical">敷<br>彩</div>
          </div>
        </div>

        <!-- 装签流程 -->
        <div class="process-item mounting-process" @click="enterProcess('mounting')" :class="{ disabled: !processStatus.coloring }">
          <div class="process-card-container rotated-slight-left-more">
            <div class="process-image-mask">
              <img src="/assets/20250917-131913.png" alt="装签组装" class="process-bg-image" />
            </div>
            <div class="process-title-vertical">装签</div>
          </div>
        </div>

        <!-- 结缀流程 -->
        <div class="process-item finishing-process" @click="enterProcess('finishing')" :class="{ disabled: !processStatus.mounting }">
          <div class="process-card-container rotated-slight-right-less">
            <div class="process-image-mask">
              <img src="/assets/20250917-131920.png" alt="结缀完成" class="process-bg-image" />
            </div>
            <div class="process-title-vertical">结缀</div>
          </div>
        </div>
      </div>

      <!-- 底部按钮 -->
      <div class="bottom-button">
        <button class="action-button" @click="handleBottomButtonClick()" v-if="!allProcessesCompleted">
          {{ getBottomButtonText() }}
        </button>
        
        <!-- 完成后的按钮组 -->
        <div class="completed-buttons" v-if="allProcessesCompleted">
          <button class="action-button performance-btn" @click="startPerformance()">
            开始表演
          </button>
          <button class="action-button restart-btn" @click="restartGame()">
            重新开始
          </button>
        </div>
      </div>

      <!-- 底部装饰 -->
      <div class="bottom-decoration"></div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

export default {
  name: 'GameHubPage',
  setup() {
    const router = useRouter()
    const scrollContainer = ref(null)
    
    // 流程完成状态
    const processStatus = ref({
      leather: false,
      drawing: false,
      carving: false,
      coloring: false,
      mounting: false,
      finishing: false
    })

    // 计算完成进度
    const completedCount = computed(() => {
      return Object.values(processStatus.value).filter(status => status).length
    })

    const progressPercentage = computed(() => {
      return (completedCount.value / 6) * 100
    })

    const allProcessesCompleted = computed(() => {
      return completedCount.value === 6
    })

    // 进入特定流程
    const enterProcess = (processType) => {
      // 如果是第一个流程（制皮），且所有流程都已完成，则重置状态
      if (processType === 'leather-making' && allProcessesCompleted.value) {
        resetGameState()
      }
      
      // 检查是否可以进入该流程
      const processes = ['leather', 'drawing', 'carving', 'coloring', 'mounting', 'finishing']
      const currentIndex = processes.indexOf(processType.replace('-making', ''))
      
      // 检查前置条件
      if (currentIndex > 0) {
        const previousProcess = processes[currentIndex - 1]
        if (!processStatus.value[previousProcess]) {
          return // 不允许跳过流程
        }
      }

      console.log(`进入${processType}流程`)
      
      // 根据流程类型跳转到对应页面
      switch(processType) {
        case 'leather-making':
          router.push('/leather-making')
          break
        case 'drawing':
          router.push('/drawing')
          break
        case 'carving':
          router.push('/carving')
          break
        case 'coloring':
          router.push('/coloring')
          break
        case 'mounting':
          router.push('/mounting')
          break
        case 'finishing':
          router.push('/finishing')
          break
      }
    }

    // 重置游戏状态
    const resetGameState = () => {
      processStatus.value = {
        leather: false,
        drawing: false,
        carving: false,
        coloring: false,
        mounting: false,
        finishing: false
      }
      saveProgress()
      console.log('游戏状态已重置')
    }

    // 开始表演
    const startPerformance = () => {
      console.log('开始皮影戏表演')
      router.push('/performance')
    }

    // 重新开始游戏
    const restartGame = () => {
      resetGameState()
      // 滚动到顶部
      if (scrollContainer.value) {
        scrollContainer.value.scrollTop = 0
      }
    }

    // 滚动到下一个未完成的流程
    const scrollToNext = () => {
      const processes = ['leather', 'drawing', 'carving', 'coloring', 'mounting', 'finishing']
      const nextProcess = processes.find(process => !processStatus.value[process])
      
      if (nextProcess) {
        const processIndex = processes.indexOf(nextProcess)
        const processElement = document.querySelector(`.process-item:nth-child(${processIndex + 1})`)
        if (processElement) {
          processElement.scrollIntoView({ behavior: 'smooth', block: 'center' })
        }
      }
    }

    // 从localStorage恢复进度
    const loadProgress = () => {
      const saved = localStorage.getItem('shadowPlayProgress')
      if (saved) {
        try {
          const progress = JSON.parse(saved)
          processStatus.value = { ...processStatus.value, ...progress }
        } catch (e) {
          console.error('Failed to load progress:', e)
        }
      }
    }

    // 保存进度到localStorage
    const saveProgress = () => {
      localStorage.setItem('shadowPlayProgress', JSON.stringify(processStatus.value))
    }

    onMounted(() => {
      loadProgress()
      
      // 监听来自子页面的完成事件
      window.addEventListener('processCompleted', (event) => {
        const { processType } = event.detail
        processStatus.value[processType] = true
        saveProgress()
      })

      // 添加滚动提示动画
      const scrollHint = document.querySelector('.scroll-hint')
      if (scrollHint) {
        setTimeout(() => {
          scrollHint.classList.add('animate')
        }, 1000)
      }
    })

    // 处理底部按钮点击
    const handleBottomButtonClick = () => {
      scrollToNext()
    }

    // 获取底部按钮文字
    const getBottomButtonText = () => {
      return '继续制作'
    }

    return {
      scrollContainer,
      processStatus,
      completedCount,
      progressPercentage,
      allProcessesCompleted,
      enterProcess,
      startPerformance,
      scrollToNext,
      resetGameState,
      restartGame,
      handleBottomButtonClick,
      getBottomButtonText
    }
  }
}
</script>

<style scoped>
/* 导入字体 */
@import url('https://fonts.googleapis.com/css2?family=Ma+Shan+Zheng&display=swap');

.game-hub {
  width: 100vw;
  height: 100vh;
  background: #64463F;
  overflow: hidden;
  position: relative;
}

.hub-container {
  width: 393px;
  height: 2197px;
  margin: 0 auto;
  overflow-y: auto;
  overflow-x: hidden;
  scroll-behavior: smooth;
  position: relative;
}

/* 自定义滚动条 */
.hub-container::-webkit-scrollbar {
  width: 4px;
}

.hub-container::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 2px;
}

.hub-container::-webkit-scrollbar-thumb {
  background: rgba(255, 215, 0, 0.6);
  border-radius: 2px;
}

.hub-container::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 215, 0, 0.8);
}

/* 顶部装饰圆形背景 */
.top-circle {
  position: absolute;
  width: 393px;
  height: 418px;
  left: 0;
  top: -258px;
  background: #A02D18;
  border-radius: 50%;
  z-index: 1;
}

/* 顶部装饰元素 */
.top-decoration {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 160px;
  z-index: 2;
}

.decoration-icon {
  position: absolute;
  width: 83px;
  height: 111px;
  left: 157px;
  top: 0;
  background: url('/assets/111.png') no-repeat center;
  background-size: contain;
}

.decoration-line {
  position: absolute;
  width: 91px;
  height: 1px;
  background: #D9D9D9;
  top: 51px;
}

.decoration-line.left {
  left: 49px;
}

.decoration-line.right {
  left: 254px;
}


/* 流程列表 */
.process-list {
  position: relative;
  width: 393px;
  height: 2197px;
  z-index: 3;
}

.process-item {
  position: absolute;
  cursor: pointer;
  transition: all 0.3s ease;
}

.process-item.disabled {
  opacity: 0.6;
  cursor: not-allowed;
  pointer-events: none;
}

.process-item:hover:not(.disabled) {
  transform: scale(1.05);
}

/* 流程卡片容器 */
.process-card-container {
  position: absolute;
  width: 184px;
  height: 221px;
}

/* 制皮流程 - 第一个 */
.leather-process {
  left: 0;
  top: 0;
}

.leather-process .process-card-container {
  left: 32px;
  top: 208px;
}

/* 画稿流程 - 第二个，轻微左旋转 */
.drawing-process {
  left: 0;
  top: 0;
}

.drawing-process .process-card-container {
  left: 37px;
  top: 468px;
  transform: rotate(-0.25deg);
}

/* 雕刻流程 - 第三个，轻微左旋转 */
.carving-process {
  left: 0;
  top: 0;
}

.carving-process .process-card-container {
  left: 41px;
  top: 733px;
  transform: rotate(-0.25deg);
}

/* 敷彩流程 - 第四个，轻微右旋转 */
.coloring-process {
  left: 0;
  top: 0;
}

.coloring-process .process-card-container {
  left: 40px;
  top: 996px;
  transform: rotate(-0.32deg);
}

/* 装签流程 - 第五个，轻微左旋转更多 */
.mounting-process {
  left: 0;
  top: 0;
}

.mounting-process .process-card-container {
  left: 38px;
  top: 1265px;
  transform: rotate(0.47deg);
}

/* 结缀流程 - 第六个，轻微右旋转较少 */
.finishing-process {
  left: 0;
  top: 0;
}

.finishing-process .process-card-container {
  left: 46px;
  top: 1524px;
  transform: rotate(-0.2deg);
}

/* 图片遮罩区域 */
.process-image-mask {
  position: absolute;
  width: 184px;
  height: 221px;
  background: #D9D9D9;
  border-radius: 40px;
  overflow: hidden;
  z-index: 1;
}

.process-bg-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  position: absolute;
  top: 0;
  left: 0;
}

.process-decoration {
  position: absolute;
  top: -89px;
  left: -11px;
  width: 233px;
  height: 310px;
  object-fit: contain;
  z-index: 2;
}

/* 垂直标题样式 */
.process-title-vertical {
  position: absolute;
  left: 300px;
  width: 50px;
  height: 137px;
  font-family: 'nzgrKangxi', 'Ma Shan Zheng', cursive;
  font-size: 48px;
  line-height: 54px;
  color: #FFFFFF;
  text-align: center;
  writing-mode: vertical-rl;
  text-orientation: upright;
  z-index: 4;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.8);
}

/* 垂直描述文字 */
.process-description-vertical {
  position: absolute;
  width: 16px;
  height: 187px;
  z-index: 4;
}

.desc-line {
  position: absolute;
  font-family: 'KingHwa_OldSong', serif;
  font-size: 12px;
  line-height: 16px;
  color: #FFFFFF;
  writing-mode: vertical-rl;
  text-orientation: mixed;
  white-space: nowrap;
}

.desc-line:nth-child(1) {
  left: 276px;
}

.desc-line:nth-child(2) {
  left: 260px;
}

.desc-line:nth-child(3) {
  left: 244px;
}

.desc-line:nth-child(4) {
  left: 228px;
}

/* 底部按钮 */
.bottom-button {
  position: absolute;
  left: calc(50% - 312px/2 - 2.5px);
  top: 1814px;
  text-align: center;
  z-index: 3;
}

.action-button {
  width: 312px;
  height: 60px;
  background: #F3EEEE;
  border-radius: 62px;
  border: none;
  font-family: 'Ma Shan Zheng', cursive;
  font-size: 20px;
  color: #64463F;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.action-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
  background: #E8E3E3;
}

/* 完成后的按钮组 */
.completed-buttons {
  display: flex;
  flex-direction: column;
  gap: 15px;
  align-items: center;
}

.performance-btn {
  background: #4CAF50;
  color: white;
}

.performance-btn:hover {
  background: #45a049;
  color: white;
}

.restart-btn {
  background: #FF6B6B;
  color: white;
  width: 200px;
  height: 50px;
  font-size: 18px;
}

.restart-btn:hover {
  background: #ff5252;
  color: white;
}

/* 动画定义 */
@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(50px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-10px);
  }
  60% {
    transform: translateY(-5px);
  }
}

/* 响应式设计 */
@media (max-width: 480px) {
  .hub-container {
    max-width: 100%;
    padding: 0 10px;
  }
  
  .process-card-container {
    width: 160px;
    height: 190px;
  }
  
  .process-image-mask {
    width: 160px;
    height: 190px;
  }
  
  .process-title-vertical {
    font-size: 36px;
    line-height: 42px;
    right: -60px;
  }
  
  .process-description-vertical {
    right: -100px;
  }
  
  .desc-line {
    font-size: 10px;
    line-height: 14px;
  }
  
  .action-button {
    width: 200px;
    height: 50px;
    font-size: 18px;
  }
}

/* 为各个流程添加特殊定位 */
.leather-process .process-title-vertical {
  top: 209px;
}

.leather-process .process-description-vertical {
  display: block;
  top: 209px;
}

.drawing-process .process-title-vertical {
  top: 471px;
}

.drawing-process .process-description-vertical {
  top: 468px;
}

.carving-process .process-title-vertical {
  top: 733px;
}

.carving-process .process-description-vertical {
  top: 732px;
}

.coloring-process .process-title-vertical {
  top: 996px;
}

.coloring-process .process-description-vertical {
  top: 991px;
}

.mounting-process .process-title-vertical {
  top: 1265px;
}

.mounting-process .process-description-vertical {
  top: 1266px;
}

.finishing-process .process-title-vertical {
  top: 1524px;
}

.finishing-process .process-description-vertical {
  top: 1531px;
}

/* 底部装饰 */
.bottom-decoration {
  position: absolute;
  width: 98.25px;
  height: 110.59px;
  left: 152px;
  top: 1988px;
  background: url('/assets/111.png') no-repeat center;
  background-size: contain;
  transform: rotate(-89.73deg);
  z-index: 3;
}
</style>
