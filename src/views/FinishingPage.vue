<template>
  <div class="finishing-page">
    <div class="game-screen">
      <div class="top-nav">
        <button class="back-button" @click="goBack">
          <span class="back-arrow">←</span>
          <span>返回</span>
        </button>
        <h1 class="page-title">结缀完成</h1>
        <div class="progress-info">
          <span>6/6</span>
        </div>
      </div>

      <div class="main-content">
        <div class="instruction-section">
          <div class="instruction-card">
            <h2 class="instruction-title">结缀完成流程</h2>
            <div class="instruction-content">
              <p>最后的细节处理，检查整体质量，完成皮影制作。</p>
            </div>
          </div>
        </div>

        <div class="game-area">
          <div class="finishing-workspace">
            <div class="workspace-image">
              <img src="/assets/808e5fa6-efc2-4e4e-bb42-7dcc56679d49.png" alt="结缀完成" />
            </div>
            <div class="coming-soon">
              <div class="coming-soon-content">
                <h3>✨ 结缀完成</h3>
                <p>该功能正在开发中...</p>
                <button class="complete-button" @click="completeProcess">
                  完成制作
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { useRouter } from 'vue-router'

export default {
  name: 'FinishingPage',
  setup() {
    const router = useRouter()

    const goBack = () => {
      router.back()
    }

    const completeProcess = () => {
      window.dispatchEvent(new CustomEvent('processCompleted', {
        detail: { processType: 'finishing' }
      }))
      
      const progress = JSON.parse(localStorage.getItem('shadowPlayProgress') || '{}')
      progress.finishing = true
      localStorage.setItem('shadowPlayProgress', JSON.stringify(progress))
      
      router.push('/game-hub')
    }

    return {
      goBack,
      completeProcess
    }
  }
}
</script>

<style scoped>
.finishing-page {
  width: 100vw;
  height: 100vh;
  background: linear-gradient(135deg, #2c1810 0%, #4a2c1a 50%, #2c1810 100%);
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
  background: rgba(255, 215, 0, 0.2);
  color: #ffd700;
  padding: 8px 16px;
  border-radius: 20px;
  font-weight: 600;
  border: 1px solid rgba(255, 215, 0, 0.5);
}

.main-content {
  flex: 1;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.instruction-section {
  max-width: 800px;
  margin: 0 auto;
}

.instruction-card {
  background: rgba(160, 45, 24, 0.9);
  border-radius: 15px;
  padding: 25px;
  border: 2px solid rgba(255, 215, 0, 0.3);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.instruction-title {
  color: #ffd700;
  font-size: 1.5rem;
  margin-bottom: 15px;
  font-weight: bold;
}

.instruction-content {
  color: rgba(255, 255, 255, 0.9);
  font-size: 1.1rem;
  line-height: 1.6;
}

.game-area {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}

.finishing-workspace {
  position: relative;
  max-width: 600px;
  width: 100%;
}

.workspace-image {
  width: 100%;
  text-align: center;
  margin-bottom: 30px;
}

.workspace-image img {
  max-width: 100%;
  height: auto;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.coming-soon {
  text-align: center;
}

.coming-soon-content {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 40px;
  backdrop-filter: blur(10px);
  border: 2px solid rgba(255, 215, 0, 0.3);
}

.coming-soon-content h3 {
  color: #ffd700;
  font-size: 2rem;
  margin-bottom: 15px;
}

.coming-soon-content p {
  color: rgba(255, 255, 255, 0.8);
  font-size: 1.2rem;
  margin-bottom: 30px;
}

.complete-button {
  background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%);
  color: white;
  border: none;
  padding: 15px 30px;
  font-size: 1.1rem;
  font-weight: 600;
  border-radius: 25px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(76, 175, 80, 0.3);
}

.complete-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(76, 175, 80, 0.5);
}
</style>
