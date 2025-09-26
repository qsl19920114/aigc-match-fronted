<template>
  <div class="leather-making">
    <!-- 简洁的主界面 -->
    <div class="main-container">
      <!-- 背景图片 -->
      <div class="background-image"></div>
      
      <!-- 皮料图片区域 -->
      <div class="leather-display">
        <!-- 初始状态图片 -->
        <img 
          src="/assets/zhipi.png" 
          alt="未处理皮料" 
          class="leather-image initial-leather"
          :class="{ 'fade-out': cleaningProgress >= 100 }"
        />
        <!-- 完成状态图片 -->
        <img 
          src="/assets/zhipidone.png" 
          alt="已处理皮料" 
          class="leather-image completed-leather"
          :class="{ 'fade-in': cleaningProgress >= 100 }"
        />
        <!-- 渐变过渡遮罩 -->
        <div class="gradient-overlay" :style="{ opacity: transitionOpacity }"></div>
        
        <!-- 交互区域 -->
        <div 
          class="interactive-area"
          @mousedown="startCleaning"
          @mousemove="continueCleaning"
          @mouseup="stopCleaning"
          @touchstart="startCleaning"
          @touchmove="continueCleaning"
          @touchend="stopCleaning"
        >
          <!-- 清理轨迹显示 -->
          <div 
            v-for="track in cleaningTracks" 
            :key="track.id"
            class="cleaning-track"
            :style="{ left: track.x + 'px', top: track.y + 'px' }"
          ></div>
        </div>
      </div>
      
      <!-- 垂直标题 -->
      <div class="vertical-title">制皮</div>
      
      <!-- 底部描述和指示器 -->
      <div class="bottom-instruction">
        <div class="instruction-indicator"></div>
        <span class="instruction-text">拖拽将牛皮刮干净</span>
      </div>
      
      <!-- 进度显示 -->
      <div class="progress-display" v-if="!isCompleted">
        <div class="progress-circle">
          <svg class="progress-svg" viewBox="0 0 36 36">
            <path class="progress-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"/>
            <path class="progress-bar" :stroke-dasharray="`${cleaningProgress}, 100`" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"/>
          </svg>
          <div class="progress-text">{{ Math.round(cleaningProgress) }}%</div>
        </div>
      </div>
      
      <!-- 完成指示器 -->
      <div class="completion-indicator" v-if="isCompleted" @click="continueToNext">
        <div class="pulsing-dot"></div>
        <div class="completion-text">已处理干净</div>
      </div>
    </div>
    
    <!-- 可隐藏的工具侧边栏 -->
    <div class="tool-sidebar" :class="{ 'sidebar-open': sidebarOpen }">
      <button class="sidebar-toggle" @click="toggleSidebar">
        <span class="toggle-icon">{{ sidebarOpen ? '×' : '🛠️' }}</span>
      </button>
      
      <div class="sidebar-content" v-if="sidebarOpen">
        <h3 class="sidebar-title">选择工具</h3>
        <div class="tool-list">
          <div 
            class="tool-item" 
            v-for="tool in tools" 
            :key="tool.id"
            :class="{ active: selectedTool === tool.id }"
            @click="selectTool(tool.id)"
          >
            <div class="tool-icon">{{ tool.icon }}</div>
            <span class="tool-name">{{ tool.name }}</span>
            <div class="tool-efficiency">效率: {{ tool.efficiency }}x</div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 返回按钮 -->
    <button class="back-button" @click="goBack">
      <span class="back-arrow">←</span>
    </button>
    
    <!-- 简化的完成提示（可选，可以完全移除） -->
    <!-- 现在使用右下角的完成指示器替代复杂的弹窗 -->
  </div>
</template>

<script>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

export default {
  name: 'LeatherMakingPage',
  setup() {
    const router = useRouter()
    
    // 工具列表
    const tools = ref([
      { id: 'scraper', name: '刮刀', icon: '🔪', efficiency: 2 },
      { id: 'brush', name: '刷子', icon: '🧽', efficiency: 1.5 },
      { id: 'cloth', name: '抹布', icon: '🧻', efficiency: 1 }
    ])
    
    const selectedTool = ref('scraper')
    
    // 清理状态和进度
    const cleaningProgress = ref(0)
    const isTransitioning = ref(false)
    const isCleaning = ref(false)
    const cleaningTracks = ref([])
    const trackIdCounter = ref(0)
    
    // 移除复杂的欣赏和通知状态，简化为直接跳转
    
    // 侧边栏状态
    const sidebarOpen = ref(false)
    
    // 移除旧的图片计算属性，现在使用双图片渐变
    
    // 是否完成
    const isCompleted = computed(() => {
      return cleaningProgress.value >= 100
    })
    
    // 开始清理
    const startCleaning = (event) => {
      if (cleaningProgress.value >= 100) return
      
      isCleaning.value = true
      addCleaningTrack(event)
    }
    
    // 继续清理
    const continueCleaning = (event) => {
      if (!isCleaning.value || cleaningProgress.value >= 100) return
      
      addCleaningTrack(event)
      updateCleaningProgress()
    }
    
    // 停止清理
    const stopCleaning = () => {
      isCleaning.value = false
    }
    
    // 添加清理轨迹
    const addCleaningTrack = (event) => {
      const rect = event.currentTarget.getBoundingClientRect()
      const x = (event.clientX || event.touches[0].clientX) - rect.left
      const y = (event.clientY || event.touches[0].clientY) - rect.top
      
      cleaningTracks.value.push({
        id: trackIdCounter.value++,
        x,
        y
      })
      
      // 限制轨迹数量以保持性能
      if (cleaningTracks.value.length > 50) {
        cleaningTracks.value = cleaningTracks.value.slice(-30)
      }
    }
    
    // 过渡透明度
    const transitionOpacity = ref(0)
    
    // 更新清理进度
    const updateCleaningProgress = () => {
      const tool = tools.value.find(t => t.id === selectedTool.value)
      const increment = tool.efficiency * 0.5 // 调整进度增长速度
      
      cleaningProgress.value = Math.min(100, cleaningProgress.value + increment)
      
      // 渐进式过渡效果
      if (cleaningProgress.value >= 80) {
        transitionOpacity.value = (cleaningProgress.value - 80) / 20
      }
      
      // 当达到100%时完成处理
      if (cleaningProgress.value >= 100) {
        setTimeout(() => {
          completeProcess()
        }, 500) // 短暂延迟让用户看到完成效果
      }
    }
    
    // 直接完成处理（简化流程）
    const completeDirectly = () => {
      // 直接跳转到下一个流程
      continueToNext()
    }
    
    // 切换侧边栏
    const toggleSidebar = () => {
      sidebarOpen.value = !sidebarOpen.value
    }
    
    // 选择工具
    const selectTool = (toolId) => {
      selectedTool.value = toolId
      console.log(`选择了工具: ${toolId}`)
    }
    
    // 完成流程
    const completeProcess = () => {
      console.log('制皮流程完成!')
      
      // 发送完成事件给父页面
      window.dispatchEvent(new CustomEvent('processCompleted', {
        detail: { processType: 'leather' }
      }))
      
      // 保存完成状态到localStorage
      const progress = JSON.parse(localStorage.getItem('shadowPlayProgress') || '{}')
      progress.leather = true
      localStorage.setItem('shadowPlayProgress', JSON.stringify(progress))
    }
    
    // 继续下一步
    const continueToNext = () => {
      router.push('/game-hub')
    }
    
    // 返回工坊
    const backToHub = () => {
      router.push('/game-hub')
    }
    
    // 返回按钮
    const goBack = () => {
      router.back()
    }
    
    // 重置清理状态
    const resetCleaningState = () => {
      cleaningProgress.value = 0
      isTransitioning.value = false
      isCleaning.value = false
      cleaningTracks.value = []
      trackIdCounter.value = 0
      transitionOpacity.value = 0
    }
    
    // 键盘事件处理
    const handleKeyPress = (event) => {
      switch(event.key) {
        case '1':
          selectTool('scraper')
          break
        case '2':
          selectTool('brush')
          break
        case '3':
          selectTool('cloth')
          break
        case 'Escape':
          goBack()
          break
      }
    }
    
    onMounted(() => {
      // 添加键盘事件监听
      window.addEventListener('keydown', handleKeyPress)
      
      // 检查是否已经完成过
      const progress = JSON.parse(localStorage.getItem('shadowPlayProgress') || '{}')
      if (progress.leather) {
        // 如果已经完成过，直接显示完成状态
        cleaningProgress.value = 100
      }
    })
    
    onUnmounted(() => {
      window.removeEventListener('keydown', handleKeyPress)
    })
    
    return {
      tools,
      selectedTool,
      cleaningProgress,
      isCompleted,
      isTransitioning,
      isCleaning,
      cleaningTracks,
      sidebarOpen,
      selectTool,
      startCleaning,
      continueCleaning,
      stopCleaning,
      resetCleaningState,
      toggleSidebar,
      continueToNext,
      backToHub,
      goBack,
      transitionOpacity,
      completeDirectly
    }
  }
}
</script>

<style scoped>
/* 导入字体 */
@import url('https://fonts.googleapis.com/css2?family=Ma+Shan+Zheng&display=swap');

.leather-making {
  width: 100vw;
  height: 100vh;
  position: relative;
  overflow: hidden;
}

/* 主容器 */
.main-container {
  position: relative;
  width: 393px;
  height: 852px;
  margin: 0 auto;
  background: #E2D5C5;
}

/* 背景图片 */
.background-image {
  position: absolute;
  width: 617px;
  height: 886px;
  left: -179px;
  top: 0px;
  background: url('/assets/516ddef1-4967-4fd2-9657-388750ca2292.png') no-repeat center;
  background-size: cover;
}

/* 皮料显示区域 */
.leather-display {
  position: absolute;
  width: 347px;
  height: 464px;
  left: 23px;
  top: 211px;
}

.leather-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: opacity 2s ease-in-out;
}

.initial-leather {
  opacity: 1;
  z-index: 1;
}

.initial-leather.fade-out {
  opacity: 0;
}

.completed-leather {
  opacity: 0;
  z-index: 2;
}

.completed-leather.fade-in {
  opacity: 1;
}

.gradient-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(45deg, 
    transparent 0%, 
    rgba(255, 255, 255, 0.1) 25%, 
    rgba(255, 255, 255, 0.3) 50%, 
    rgba(255, 255, 255, 0.1) 75%, 
    transparent 100%);
  z-index: 3;
  pointer-events: none;
  transition: opacity 1s ease-in-out;
}

/* 垂直标题 */
.vertical-title {
  position: absolute;
  width: 50px;
  height: 137px;
  left: 306px;
  top: 63px;
  font-family: 'nzgrKangxi', 'Ma Shan Zheng', cursive;
  font-style: normal;
  font-weight: 400;
  font-size: 48px;
  line-height: 54px;
  color: #64463F;
  writing-mode: vertical-rl;
  text-orientation: upright;
}

/* 底部说明 */
.bottom-instruction {
  position: absolute;
  width: 160px;
  height: 25px;
  left: calc(50% - 160px/2 - 54.5px);
  top: 740px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.instruction-indicator {
  position: absolute;
  width: 17px;
  height: 17px;
  left: 38px;
  top: 744px;
  background: #A02D18;
  border-radius: 50%;
}

.instruction-text {
  font-family: 'KingHwa_OldSong', serif;
  font-style: normal;
  font-weight: 400;
  font-size: 20px;
  line-height: 26px;
  color: #64463F;
  margin-left: 20px;
}

/* 交互区域 */
.interactive-area {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  cursor: crosshair;
  z-index: 10;
  user-select: none;
  touch-action: none;
}

.interactive-area:active {
  cursor: grabbing;
}

/* 清理轨迹 */
.cleaning-track {
  position: absolute;
  width: 15px;
  height: 15px;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.3) 50%, transparent 100%);
  border-radius: 50%;
  pointer-events: none;
  animation: fadeOut 2s ease-out forwards;
  transform: translate(-50%, -50%);
}

/* 进度显示 */
.progress-display {
  position: absolute;
  top: 20px;
  right: 20px;
  z-index: 100;
}

.progress-circle {
  position: relative;
  width: 60px;
  height: 60px;
}

.progress-svg {
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

.progress-bg {
  fill: none;
  stroke: rgba(255, 255, 255, 0.2);
  stroke-width: 2;
}

.progress-bar {
  fill: none;
  stroke: #4CAF50;
  stroke-width: 2;
  stroke-linecap: round;
  transition: stroke-dasharray 0.3s ease;
}

.progress-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 12px;
  font-weight: bold;
  color: #64463F;
}

/* 完成指示器 */
.completion-indicator {
  position: absolute;
  bottom: 30px;
  right: 30px;
  display: flex;
  align-items: center;
  gap: 10px;
  background: rgba(255, 255, 255, 0.9);
  padding: 12px 20px;
  border-radius: 25px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  z-index: 100;
}

.completion-indicator:hover {
  background: rgba(255, 255, 255, 1);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
}

.pulsing-dot {
  width: 12px;
  height: 12px;
  background: #A02D18;
  border-radius: 50%;
  animation: pulse-glow 1.5s ease-in-out infinite;
}

.completion-text {
  font-family: 'KingHwa_OldSong', serif;
  font-size: 14px;
  color: #64463F;
  font-weight: 500;
  white-space: nowrap;
}

/* 工具侧边栏 */
.tool-sidebar {
  position: fixed;
  top: 0;
  left: -300px;
  width: 300px;
  height: 100vh;
  background: rgba(100, 70, 63, 0.95);
  backdrop-filter: blur(10px);
  transition: left 0.3s ease;
  z-index: 1000;
}

.tool-sidebar.sidebar-open {
  left: 0;
}

.sidebar-toggle {
  position: absolute;
  top: 50%;
  right: -50px;
  width: 50px;
  height: 50px;
  background: rgba(100, 70, 63, 0.9);
  border: none;
  border-radius: 0 10px 10px 0;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  transform: translateY(-50%);
  transition: all 0.3s ease;
}

.sidebar-toggle:hover {
  background: rgba(100, 70, 63, 1);
}

.sidebar-content {
  padding: 30px 20px;
  height: 100%;
  overflow-y: auto;
}

.sidebar-title {
  color: #FFD700;
  font-size: 1.5rem;
  margin-bottom: 30px;
  text-align: center;
}

.tool-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.tool-item {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  padding: 15px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.tool-item:hover {
  background: rgba(255, 255, 255, 0.15);
}

.tool-item.active {
  background: rgba(255, 215, 0, 0.2);
  border-color: #FFD700;
}

.tool-icon {
  font-size: 2rem;
  text-align: center;
  margin-bottom: 10px;
}

.tool-name {
  color: white;
  font-size: 1.2rem;
  font-weight: bold;
  display: block;
  text-align: center;
  margin-bottom: 5px;
}

.tool-efficiency {
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.9rem;
  text-align: center;
}

/* 返回按钮 */
.back-button {
  position: fixed;
  top: 20px;
  right: 20px;
  width: 50px;
  height: 50px;
  background: rgba(100, 70, 63, 0.8);
  border: none;
  border-radius: 50%;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  z-index: 100;
}

.back-button:hover {
  background: rgba(100, 70, 63, 1);
  transform: scale(1.1);
}

/* 过渡动画 */
.transition-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.5) 50%, transparent 70%);
  background-size: 200% 200%;
  animation: sweep 1.5s ease-in-out;
  z-index: 5;
}

.cleaning-animation {
  position: relative;
  width: 100%;
  height: 100%;
}

.cleaning-particle {
  position: absolute;
  width: 8px;
  height: 8px;
  background: rgba(255, 215, 0, 0.8);
  border-radius: 50%;
  animation: sparkle 1.5s ease-out infinite;
}

.cleaning-particle:nth-child(1) { left: 20%; top: 30%; animation-delay: 0s; }
.cleaning-particle:nth-child(2) { left: 40%; top: 20%; animation-delay: 0.2s; }
.cleaning-particle:nth-child(3) { left: 60%; top: 40%; animation-delay: 0.4s; }
.cleaning-particle:nth-child(4) { left: 30%; top: 60%; animation-delay: 0.6s; }
.cleaning-particle:nth-child(5) { left: 70%; top: 50%; animation-delay: 0.8s; }
.cleaning-particle:nth-child(6) { left: 50%; top: 70%; animation-delay: 1s; }
.cleaning-particle:nth-child(7) { left: 80%; top: 30%; animation-delay: 1.2s; }
.cleaning-particle:nth-child(8) { left: 25%; top: 80%; animation-delay: 0.3s; }
.cleaning-particle:nth-child(9) { left: 65%; top: 15%; animation-delay: 0.7s; }
.cleaning-particle:nth-child(10) { left: 85%; top: 65%; animation-delay: 0.9s; }

/* 移除复杂的弹窗样式，使用简洁的完成指示器 */

/* 动画 */
@keyframes fadeOut {
  0% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(1.5);
  }
}

@keyframes shimmer {
  0% {
    filter: brightness(1) contrast(1);
  }
  50% {
    filter: brightness(1.2) contrast(1.1);
  }
  100% {
    filter: brightness(1) contrast(1);
  }
}

@keyframes sweep {
  0% {
    background-position: -200% -200%;
  }
  100% {
    background-position: 200% 200%;
  }
}

@keyframes sparkle {
  0%, 100% {
    opacity: 0;
    transform: scale(0) rotate(0deg);
  }
  50% {
    opacity: 1;
    transform: scale(1) rotate(180deg);
  }
}

@keyframes fadeInUp {
  0% {
    opacity: 0;
    transform: translateY(50px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes circleGlow {
  0%, 100% {
    box-shadow: 0 0 20px rgba(76, 175, 80, 0.3);
    border-color: rgba(76, 175, 80, 0.3);
  }
  50% {
    box-shadow: 0 0 40px rgba(76, 175, 80, 0.6);
    border-color: rgba(76, 175, 80, 0.6);
  }
}

@keyframes checkmarkAppear {
  0% {
    opacity: 0;
    transform: scale(0);
  }
  50% {
    opacity: 1;
    transform: scale(1.2);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes pulse-glow {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(160, 45, 24, 0.4);
  }
  50% {
    opacity: 0.8;
    transform: scale(1.1);
    box-shadow: 0 0 0 8px rgba(160, 45, 24, 0);
  }
}

/* 响应式设计 */
@media (max-width: 768px) {
  .main-container {
    width: 100%;
    height: 100vh;
  }
  
  .leather-display {
    width: 80%;
    left: 10%;
  }
  
  .vertical-title {
    font-size: 36px;
  }
  
  .instruction-text {
    font-size: 16px;
  }
  
  .tool-sidebar {
    width: 250px;
    left: -250px;
  }
}

@media (max-width: 480px) {
  .leather-display {
    width: 90%;
    left: 5%;
  }
  
  .vertical-title {
    font-size: 28px;
  }
  
  .instruction-text {
    font-size: 14px;
  }
  
  .progress-circle {
    width: 50px;
    height: 50px;
  }
  
  .progress-text {
    font-size: 10px;
  }
}
</style>