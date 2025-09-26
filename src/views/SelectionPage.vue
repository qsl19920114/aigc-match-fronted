<template>
  <div class="selection-container">
    <div class="selection-screen">
      <div class="selection-content">
        <!-- 背景 -->
        <div class="selection-background"></div>
        
        <!-- 顶部装饰 -->
        <div class="top-decoration">
          <img 
            src="/assets/ad7c3081-3c5d-464b-8163-f6ec40073d13.png" 
            alt="顶部装饰" 
            class="top-decoration-img"
          />
        </div>
        
        <!-- 主要选择区域 -->
        <div class="main-selection-area">
          <!-- 历史渊源按钮 -->
          <div class="selection-button history-button" @click="goToHistory">
            <div class="button-background history-bg"></div>
            <div class="button-text">
              <span class="button-title">历史渊源</span>
            </div>
          </div>
          
          <!-- 制作流程按钮 -->
          <div class="selection-button process-button" @click="goToGameHub">
            <div class="button-background process-bg"></div>
            <div class="button-text">
              <span class="button-title">制作流程</span>
            </div>
          </div>
        </div>
        
        <!-- 左侧装饰 -->
        <div class="left-decoration">
          <img 
            src="/assets/cfc20c0a-37b1-4f08-bfbc-e985ed724afc.png" 
            alt="左侧装饰" 
            class="left-decoration-img"
          />
        </div>
        
        <!-- 右侧装饰 -->
        <div class="right-decoration">
          <img 
            src="/assets/1f84792e-8fcc-4ec7-b81a-a10e4253e399.png" 
            alt="右侧装饰" 
            class="right-decoration-img"
          />
        </div>
        
        <!-- 底部装饰 -->
        <div class="bottom-decoration">
          <img 
            src="/assets/b868447f-2184-4f3c-8f98-b3c6f7ad1ade.png" 
            alt="底部装饰" 
            class="bottom-decoration-img"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { useRouter } from 'vue-router'

export default {
  name: 'SelectionPage',
  setup() {
    const router = useRouter()

    const goToHistory = () => {
      console.log('前往历史渊源页面!')
      router.push('/history')
    }

    const goToGameHub = () => {
      console.log('前往制作流程页面!')
      router.push('/game-hub')
    }

    return {
      goToHistory,
      goToGameHub
    }
  }
}
</script>

<style scoped>
.selection-container {
  width: 100vw;
  height: 100vh;
  background: #EFEFEFF1;
  overflow: hidden;
  position: relative;
}

.selection-screen {
  width: 100%;
  max-width: 393px;
  height: 100%;
  max-height: 852px;
  position: relative;
  margin: 0 auto;
  background: #EFEFEFF1;
  overflow: hidden;
}

.selection-content {
  width: 100%;
  height: 100%;
  position: relative;
}

.selection-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: url('/assets/0b166055-053b-42d6-8743-e6392589a977.png') no-repeat center;
  background-size: cover;
  z-index: 1;
}

.top-decoration {
  position: absolute;
  top: 8px;
  left: 50%;
  transform: translateX(-50%);
  width: 456px;
  height: 203px;
  z-index: 2;
}

.top-decoration-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.main-selection-area {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 570px;
  height: 570px;
  z-index: 3;
  display: flex;
  flex-direction: column;
  gap: 0;
}

.selection-button {
  width: 570px;
  height: 285px;
  position: relative;
  cursor: pointer;
  transition: all 0.3s ease;
}

.selection-button:hover {
  transform: scale(1.02);
}

.button-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  border-radius: 50%;
}

.history-bg {
  background-image: url('/assets/79d778ad-0d71-4ccf-b4a2-28423728ddb6.png');
}

.process-bg {
  background-image: url('/assets/b08ee310-061c-44bf-a8d0-7955cb29c23b.png');
}

.button-text {
  position: absolute;
  top: 50%;
  right: 20%;
  transform: translateY(-50%);
  z-index: 2;
}

.button-title {
  font-family: 'KingHwa_OldSong', serif;
  font-size: 64px;
  color: #FFFFFF;
  font-weight: 400;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
  writing-mode: vertical-rl;
  text-orientation: upright;
  letter-spacing: 8px;
}

.process-button .button-title {
  font-size: 56px;
  letter-spacing: 6px;
}

.left-decoration {
  position: absolute;
  top: 336px;
  left: 0;
  width: 133px;
  height: 377px;
  z-index: 2;
}

.left-decoration-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.right-decoration {
  position: absolute;
  top: 332px;
  right: 0;
  width: 118px;
  height: 380px;
  z-index: 2;
}

.right-decoration-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.bottom-decoration {
  position: absolute;
  bottom: 60px;
  left: 50%;
  transform: translateX(-50%);
  width: 536px;
  height: 324px;
  z-index: 2;
}

.bottom-decoration-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .selection-screen {
    max-width: 100vw;
    max-height: 100vh;
  }
  
  .main-selection-area {
    width: 300px;
    height: 300px;
  }
  
  .selection-button {
    width: 300px;
    height: 150px;
  }
  
  .button-title {
    font-size: 36px;
    letter-spacing: 4px;
  }
  
  .process-button .button-title {
    font-size: 32px;
    letter-spacing: 3px;
  }
  
  .top-decoration {
    width: 250px;
    height: 110px;
  }
  
  .left-decoration {
    width: 80px;
    height: 200px;
    top: 250px;
  }
  
  .right-decoration {
    width: 70px;
    height: 190px;
    top: 250px;
  }
  
  .bottom-decoration {
    width: 300px;
    height: 180px;
    bottom: 30px;
  }
}

@media (max-width: 480px) {
  .main-selection-area {
    width: 250px;
    height: 250px;
  }
  
  .selection-button {
    width: 250px;
    height: 125px;
  }
  
  .button-title {
    font-size: 28px;
    letter-spacing: 2px;
  }
  
  .process-button .button-title {
    font-size: 24px;
    letter-spacing: 2px;
  }
}

/* 动画效果 */
.selection-button {
  animation: fadeInUp 0.6s ease-out;
}

.history-button {
  animation-delay: 0.2s;
}

.process-button {
  animation-delay: 0.4s;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
