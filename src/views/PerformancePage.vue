<template>
  <div class="performance-page">
    <div class="game-screen">
      <div class="top-nav">
        <button class="back-button" @click="goBack">
          <span class="back-arrow">←</span>
          <span>返回工坊</span>
        </button>
        <h1 class="page-title">皮影戏表演</h1>
        <div class="progress-info">
          <span>表演中</span>
        </div>
      </div>

      <div class="main-content">
        <div class="performance-section">
          <div class="performance-card">
            <h2 class="performance-title">🎭 恭喜完成！</h2>
            <div class="performance-content">
              <p>你已经完成了皮影戏制作的全部流程！</p>
              <p>从制皮、画稿、雕刻、敷彩、装签到结缀，</p>
              <p>每一个步骤都体现了传统工艺的精髓。</p>
            </div>
          </div>
        </div>

        <div class="performance-area">
          <div class="performance-stage">
            <div class="stage-background">
              <div class="stage-light"></div>
              <div class="performance-screen">
                <h3>🎪 皮影戏表演台</h3>
                <p>你的作品正在这里精彩演出...</p>
                <div class="performance-animation">
                  <div class="shadow-puppet puppet-1"></div>
                  <div class="shadow-puppet puppet-2"></div>
                  <div class="shadow-puppet puppet-3"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="performance-actions">
          <button class="action-btn restart-btn" @click="restartJourney">
            重新体验
          </button>
          <button class="action-btn share-btn" @click="shareWork">
            分享作品
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { useRouter } from 'vue-router'

export default {
  name: 'PerformancePage',
  setup() {
    const router = useRouter()

    const goBack = () => {
      router.push('/game-hub')
    }

    const restartJourney = () => {
      // 清除进度
      localStorage.removeItem('shadowPlayProgress')
      router.push('/game-hub')
    }

    const shareWork = () => {
      alert('分享功能开发中...')
    }

    return {
      goBack,
      restartJourney,
      shareWork
    }
  }
}
</script>

<style scoped>
.performance-page {
  width: 100vw;
  height: 100vh;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  overflow: hidden;
}

.game-screen {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.top-nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 30px;
  background: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 215, 0, 0.3);
}

.back-button {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 215, 0, 0.5);
  color: white;
  padding: 10px 20px;
  border-radius: 25px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.back-button:hover {
  background: rgba(255, 215, 0, 0.2);
  transform: translateX(-5px);
}

.page-title {
  font-size: 1.8rem;
  color: #ffd700;
  font-weight: bold;
  margin: 0;
}

.progress-info {
  background: rgba(76, 175, 80, 0.2);
  color: #4CAF50;
  padding: 8px 16px;
  border-radius: 20px;
  font-weight: 600;
  border: 1px solid rgba(76, 175, 80, 0.5);
}

.main-content {
  flex: 1;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.performance-section {
  text-align: center;
}

.performance-card {
  background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%);
  border-radius: 25px;
  padding: 40px;
  max-width: 600px;
  margin: 0 auto;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
  animation: pulseGlow 2s ease-in-out infinite alternate;
}

.performance-title {
  font-size: 2.5rem;
  color: white;
  margin-bottom: 20px;
  font-weight: bold;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
}

.performance-content {
  color: rgba(255, 255, 255, 0.95);
  font-size: 1.2rem;
  line-height: 1.8;
}

.performance-area {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}

.performance-stage {
  width: 100%;
  max-width: 800px;
  height: 300px;
  position: relative;
}

.stage-background {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #2c1810 0%, #4a2c1a 100%);
  border-radius: 20px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
}

.stage-light {
  position: absolute;
  top: -50px;
  left: 50%;
  transform: translateX(-50%);
  width: 200px;
  height: 100px;
  background: radial-gradient(ellipse, rgba(255, 255, 200, 0.3) 0%, transparent 70%);
  border-radius: 50%;
}

.performance-screen {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  color: white;
  z-index: 2;
}

.performance-screen h3 {
  font-size: 2rem;
  margin-bottom: 15px;
  color: #ffd700;
}

.performance-screen p {
  font-size: 1.2rem;
  margin-bottom: 30px;
  opacity: 0.9;
}

.performance-animation {
  display: flex;
  justify-content: center;
  gap: 30px;
  align-items: flex-end;
  height: 100px;
}

.shadow-puppet {
  width: 60px;
  height: 80px;
  background: rgba(0, 0, 0, 0.8);
  border-radius: 10px 10px 5px 5px;
  position: relative;
  animation: puppetDance 3s ease-in-out infinite;
}

.puppet-1 {
  animation-delay: 0s;
}

.puppet-2 {
  animation-delay: 1s;
}

.puppet-3 {
  animation-delay: 2s;
}

.shadow-puppet::before {
  content: '';
  position: absolute;
  top: -20px;
  left: 50%;
  transform: translateX(-50%);
  width: 30px;
  height: 30px;
  background: rgba(0, 0, 0, 0.8);
  border-radius: 50%;
}

.performance-actions {
  display: flex;
  justify-content: center;
  gap: 30px;
  padding: 20px 0;
}

.action-btn {
  padding: 15px 30px;
  font-size: 1.2rem;
  font-weight: 600;
  border-radius: 25px;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 150px;
}

.restart-btn {
  background: linear-gradient(135deg, #FF6B35 0%, #F7931E 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(255, 107, 53, 0.3);
}

.restart-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(255, 107, 53, 0.5);
}

.share-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
}

.share-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.5);
}

@keyframes pulseGlow {
  0% {
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
  }
  100% {
    box-shadow: 0 20px 50px rgba(76, 175, 80, 0.4);
  }
}

@keyframes puppetDance {
  0%, 100% {
    transform: translateY(0) rotate(0deg);
  }
  25% {
    transform: translateY(-10px) rotate(-5deg);
  }
  50% {
    transform: translateY(-15px) rotate(0deg);
  }
  75% {
    transform: translateY(-10px) rotate(5deg);
  }
}

@media (max-width: 768px) {
  .performance-actions {
    flex-direction: column;
    align-items: center;
    gap: 15px;
  }
  
  .action-btn {
    width: 100%;
    max-width: 280px;
  }
  
  .performance-stage {
    height: 250px;
  }
  
  .performance-animation {
    gap: 20px;
  }
  
  .shadow-puppet {
    width: 40px;
    height: 60px;
  }
}
</style>
