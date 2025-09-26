<template>
  <div class="history-container">
    <div class="history-screen">
      <div class="history-content">
        <!-- 顶部标题栏 -->
        <div class="top-title-bar">
          <div class="title-bar-content">
            <h1 class="page-title">历史渊源</h1>
          </div>
        </div>
        
        <!-- 主要内容图片区域 -->
        <div class="main-image-section">
          <img 
            src="/assets/history-main-image.png" 
            alt="历史渊源主图" 
            class="main-history-image"
          />
        </div>
        
        <!-- 中间分隔标题 -->
        <div class="middle-title-bar">
          <div class="middle-title-content">
            <h2 class="section-title">皮影戏的起源</h2>
          </div>
        </div>
        
        <!-- 底部内容区域 -->
        <div class="bottom-content-section">
          <div class="content-text">
            <p class="history-description">
              皮影戏，又称"影子戏"或"灯影戏"，是一种以兽皮或纸板做成的人物剪影以表演故事的民间戏剧。
              表演时，艺人们在白色幕布后面，一边操纵影人，一边用当地流行的曲调讲述故事，
              同时配以打击乐器和弦乐，有浓厚的乡土气息。
            </p>
            <p class="history-description">
              皮影戏的历史可以追溯到西汉时期，距今已有两千多年的历史。
              它不仅是我国民间艺术的瑰宝，也是世界非物质文化遗产的重要组成部分。
            </p>
          </div>
        </div>
        
        <!-- 返回按钮 -->
        <div class="back-button-area">
          <button class="back-btn" @click="goBack">
            <span class="back-btn-text">返回</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { useRouter } from 'vue-router'

export default {
  name: 'HistoryPage',
  setup() {
    const router = useRouter()

    const goBack = () => {
      console.log('返回选择页面!')
      router.push('/selection')
    }

    return {
      goBack
    }
  }
}
</script>

<style scoped>
.history-container {
  width: 100vw;
  height: 100vh;
  background: #EFEFF1;
  overflow: hidden;
  position: relative;
}

.history-screen {
  width: 100%;
  max-width: 393px;
  height: 100%;
  max-height: 852px;
  position: relative;
  margin: 0 auto;
  background: #EFEFF1;
  overflow: hidden;
}

.history-content {
  width: 100%;
  height: 100%;
  position: relative;
  padding: 0;
}

/* 顶部标题栏 */
.top-title-bar {
  position: absolute;
  width: 369px;
  height: 29px;
  left: 12px;
  top: 57px;
  background: #D9D9D9;
  border-radius: 8px;
  z-index: 2;
}

.title-bar-content {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.page-title {
  font-family: 'KingHwa_OldSong', serif;
  font-size: 16px;
  font-weight: 600;
  color: #333333;
  margin: 0;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.1);
}

/* 主要内容图片区域 */
.main-image-section {
  position: absolute;
  width: 309px;
  height: 444px;
  left: 42px;
  top: 72px;
  z-index: 1;
}

.main-history-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.main-history-image:hover {
  transform: scale(1.02);
}

/* 中间分隔标题 */
.middle-title-bar {
  position: absolute;
  width: 339px;
  height: 29px;
  left: 27px;
  top: 516px;
  background: #D9D9D9;
  border-radius: 8px;
  z-index: 2;
}

.middle-title-content {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.section-title {
  font-family: 'KingHwa_OldSong', serif;
  font-size: 14px;
  font-weight: 500;
  color: #333333;
  margin: 0;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.1);
}

/* 底部内容区域 */
.bottom-content-section {
  position: absolute;
  width: 309px;
  height: 180px;
  left: 42px;
  top: 593px;
  background: #D9D9D9;
  border-radius: 13px;
  z-index: 2;
  padding: 20px;
  box-sizing: border-box;
}

.content-text {
  width: 100%;
  height: 100%;
  overflow-y: auto;
}

.history-description {
  font-family: 'KingHwa_OldSong', serif;
  font-size: 12px;
  line-height: 1.6;
  color: #333333;
  margin: 0 0 12px 0;
  text-align: justify;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.1);
}

.history-description:last-child {
  margin-bottom: 0;
}

/* 返回按钮 */
.back-button-area {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;
}

.back-btn {
  background: linear-gradient(135deg, #A02D18 0%, #8B2513 100%);
  color: white;
  border: none;
  padding: 12px 30px;
  font-size: 14px;
  font-weight: 600;
  border-radius: 25px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(160, 45, 24, 0.3);
  font-family: 'KingHwa_OldSong', serif;
}

.back-btn:hover {
  transform: translateY(-2px) scale(1.05);
  box-shadow: 0 6px 20px rgba(160, 45, 24, 0.4);
  background: linear-gradient(135deg, #8B2513 0%, #A02D18 100%);
}

.back-btn:active {
  transform: translateY(0) scale(0.98);
}

.back-btn-text {
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .history-screen {
    max-width: 100vw;
    max-height: 100vh;
  }
  
  .top-title-bar {
    width: calc(100vw - 24px);
    left: 12px;
    height: 25px;
  }
  
  .page-title {
    font-size: 14px;
  }
  
  .main-image-section {
    width: calc(100vw - 84px);
    left: 42px;
    height: 350px;
  }
  
  .middle-title-bar {
    width: calc(100vw - 66px);
    left: 27px;
    height: 25px;
  }
  
  .section-title {
    font-size: 12px;
  }
  
  .bottom-content-section {
    width: calc(100vw - 84px);
    left: 42px;
    height: 150px;
    padding: 15px;
  }
  
  .history-description {
    font-size: 11px;
    line-height: 1.5;
    margin-bottom: 10px;
  }
  
  .back-btn {
    padding: 10px 25px;
    font-size: 13px;
  }
}

@media (max-width: 480px) {
  .top-title-bar {
    width: calc(100vw - 20px);
    left: 10px;
  }
  
  .main-image-section {
    width: calc(100vw - 60px);
    left: 30px;
    height: 280px;
  }
  
  .middle-title-bar {
    width: calc(100vw - 50px);
    left: 25px;
  }
  
  .bottom-content-section {
    width: calc(100vw - 60px);
    left: 30px;
    height: 120px;
    padding: 12px;
  }
  
  .history-description {
    font-size: 10px;
    line-height: 1.4;
  }
}

/* 动画效果 */
.main-image-section {
  animation: fadeInUp 0.6s ease-out;
}

.middle-title-bar {
  animation: fadeInUp 0.8s ease-out;
}

.bottom-content-section {
  animation: fadeInUp 1s ease-out;
}

.back-button-area {
  animation: fadeInUp 1.2s ease-out;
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

/* 滚动条样式 */
.content-text::-webkit-scrollbar {
  width: 4px;
}

.content-text::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.1);
  border-radius: 2px;
}

.content-text::-webkit-scrollbar-thumb {
  background: rgba(160, 45, 24, 0.3);
  border-radius: 2px;
}

.content-text::-webkit-scrollbar-thumb:hover {
  background: rgba(160, 45, 24, 0.5);
}
</style>
