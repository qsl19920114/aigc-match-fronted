<template>
  <div class="game-container">
    <div class="swiper-container" ref="swiperContainer">
      <div class="swiper-wrapper">
        <!-- 首屏 - 欢迎页面 (基于 11-90 设计图) -->
        <div class="swiper-slide">
          <div class="game-screen welcome-screen-new">
            <div class="screen-content-new">
              <!-- 背景图案 -->
              <div class="background-pattern-7878"></div>
              
              <!-- 中心主图 -->
              <div class="main-image-container">
                <img 
                  src="/assets/ddbf7180-cd8e-4bf1-83f7-a3e1c0348718.png" 
                  alt="主要图像" 
                  class="main-center-image"
                />
              </div>
              
              <!-- 底部按钮区域 -->
              <div class="bottom-action-area">
                <div class="decoration-lines">
                  <div class="line-left"></div>
                  <div class="line-right"></div>
                </div>
                
                <div class="center-icon">
                  <img 
                    src="/assets/d02a4705-5276-4e44-9123-39e44481965a.png" 
                    alt="中心图标" 
                    class="center-icon-img"
                  />
                </div>
                
                <button class="start-btn-new" @click="goToSelection">
                  <span class="btn-text">点击开启</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- 第一个游戏屏幕 -->
        <div class="swiper-slide">
          <div class="game-screen screen-1">
            <div class="screen-content">
              <div class="screen-header">
                <h2 class="screen-title">游戏预览</h2>
              </div>
              <div class="game-frame">
                <img 
                  src="https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/c286a2b0-fbe5-4fd7-ba9d-0c466817a397" 
                  alt="Game Screen 1" 
                  class="game-image"
                />
                <div class="top-bar"></div>
              </div>
              <div class="bottom-bar"></div>
              <div class="action-panel">
                <div class="panel-content">
                  <p>游戏控制面板</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 第二个游戏屏幕 -->
        <div class="swiper-slide">
          <div class="game-screen screen-2">
            <div class="screen-content">
              <div class="screen-header">
                <h2 class="screen-title">游戏元素</h2>
              </div>
              <div class="background-pattern"></div>
              <img 
                src="https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/44820d6e-cebc-4aa3-8ec9-4f26c8767d5e" 
                alt="Game Logo" 
                class="game-logo"
              />
              <div class="game-elements">
                <div class="element-container">
                  <div class="circular-element">
                    <img 
                      src="https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/462417f2-8da6-4b51-b5d9-08b1a984e256" 
                      alt="Game Element 1" 
                      class="element-image"
                    />
                  </div>
                  <div class="circular-element secondary">
                    <img 
                      src="https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/210edb0b-75b8-4234-9562-c436985cb7ad" 
                      alt="Game Element 2" 
                      class="element-image"
                    />
                  </div>
                  <img 
                    src="https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/11ddc119-ee95-47f0-9b92-f1a07c21a524" 
                    alt="Game Element 3" 
                    class="element-standalone"
                  />
                </div>
              </div>
              <img 
                src="https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/de5ef108-6e5e-4ed5-9b61-b81f806162d0" 
                alt="Game Footer" 
                class="game-footer"
              />
            </div>
          </div>
        </div>

        <!-- 第三个游戏屏幕 - 开始游戏 -->
        <div class="swiper-slide">
          <div class="game-screen screen-3">
            <div class="screen-content">
              <div class="game-header">
                <h1 class="game-title">准备就绪</h1>
                <p class="game-subtitle">开始你的AIGC匹配之旅</p>
              </div>
              <div class="game-preview">
                <div class="preview-card">
                  <div class="card-content">
                    <div class="card-icon">🎮</div>
                    <h3>智能匹配</h3>
                    <p>AI驱动的游戏匹配系统</p>
                  </div>
                </div>
                <div class="preview-card">
                  <div class="card-content">
                    <div class="card-icon">🤖</div>
                    <h3>个性化体验</h3>
                    <p>根据你的喜好定制游戏</p>
                  </div>
                </div>
              </div>
              <div class="start-button">
                <button class="btn-start" @click="startGame">
                  <span>开始游戏</span>
                  <div class="btn-glow"></div>
                </button>
                <button class="btn-hub" @click="enterGameHub">
                  <span>进入工坊</span>
                  <div class="btn-glow"></div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 分页指示器 -->
      <div class="swiper-pagination"></div>
      
      <!-- 滑动提示 -->
      <div class="swipe-indicator" :class="{ hidden: currentSlide > 0 }">
        <div class="indicator-dots">
          <span class="dot active"></span>
          <span class="dot"></span>
          <span class="dot"></span>
          <span class="dot"></span>
        </div>
        <p class="indicator-text">滑动探索</p>
      </div>
    </div>
  </div>
</template>

<script>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

export default {
  name: 'HomePage',
  setup() {
    const router = useRouter()
    const swiperContainer = ref(null)
    const currentSlide = ref(0)
    let swiper = null

    const startGame = () => {
      console.log('开始游戏!')
      // 添加开始游戏的动画效果
      const button = document.querySelector('.btn-start')
      button.style.transform = 'scale(0.95)'
      setTimeout(() => {
        button.style.transform = 'scale(1)'
        // 这里可以添加跳转到游戏页面的逻辑
        alert('游戏即将开始！')
      }, 150)
    }

    const enterGameHub = () => {
      console.log('进入游戏工坊!')
      router.push('/game-hub')
    }

    const goToSelection = () => {
      console.log('前往选择页面!')
      router.push('/selection')
    }

    onMounted(async () => {
      try {
        // 动态导入Swiper
        const SwiperModule = await import('swiper')
        const { Pagination, EffectCards, Autoplay, Keyboard } = await import('swiper/modules')
        
        const Swiper = SwiperModule.default || SwiperModule.Swiper
        const modules = [Pagination, EffectCards, Autoplay, Keyboard]

        // 导入Swiper样式
        await import('swiper/css')
        await import('swiper/css/pagination')
        await import('swiper/css/effect-cards')

        swiper = new Swiper(swiperContainer.value, {
          modules,
        // 移动端优化：使用卡片效果而不是coverflow
        effect: window.innerWidth <= 768 ? 'cards' : 'slide',
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: 1,
        spaceBetween: 20,
        
        // 卡片效果配置
        cardsEffect: {
          slideShadows: true,
          transformEl: null,
        },
        
        pagination: {
          el: '.swiper-pagination',
          clickable: true,
          dynamicBullets: true,
          bulletClass: 'swiper-pagination-bullet',
          bulletActiveClass: 'swiper-pagination-bullet-active',
        },
        
        // 移动端优化：关闭循环以提供更好的用户体验
        loop: false,
        
        // 关闭自动播放，让用户主动探索
        autoplay: false,
        
        // 优化滑动速度
        speed: 600,
        
        // 键盘控制
        keyboard: {
          enabled: true,
          onlyInViewport: true,
        },
        
        // 触摸优化
        touchRatio: 1,
        touchAngle: 45,
        simulateTouch: true,
        
        // 阻力设置
        resistance: true,
        resistanceRatio: 0.85,
        
        // 滑动事件
        on: {
          slideChange: function() {
            currentSlide.value = this.activeIndex
            
            // 隐藏滑动提示
            if (this.activeIndex > 0) {
              const indicator = document.querySelector('.swipe-indicator')
              if (indicator) {
                indicator.classList.add('hidden')
              }
            }
          },
          
          // 添加滑动音效（可选）
          slideChangeTransitionStart: function() {
            // 这里可以添加滑动音效
            console.log('Slide changing to:', this.activeIndex)
          }
        }
      })
      
      // 移动端特殊处理
      if (window.innerWidth <= 768) {
        // 禁用桌面端的hover效果
        document.body.classList.add('mobile-device')
      }
      } catch (error) {
        console.error('Failed to initialize Swiper:', error)
        // 如果Swiper初始化失败，隐藏相关元素或显示错误信息
      }
    })

    return {
      swiperContainer,
      currentSlide,
      startGame,
      enterGameHub,
      goToSelection
    }
  }
}
</script>

<style scoped>
.game-container {
  width: 100vw;
  height: 100vh;
  background: linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 50%, #2d2d2d 100%);
  overflow: hidden;
  position: relative;
}

.swiper-container {
  width: 100%;
  height: 100%;
  padding: 20px 0;
}

.swiper-slide {
  width: 100%;
  max-width: 400px;
  height: calc(100vh - 40px);
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0 auto;
}

/* 移动端优化 */
@media (max-width: 768px) {
  .swiper-container {
    padding: 10px;
  }
  
  .swiper-slide {
    width: calc(100vw - 20px);
    max-width: 350px;
    height: calc(100vh - 20px);
  }
}

.game-screen {
  width: 100%;
  max-width: 393px;
  height: 100%;
  max-height: 852px;
  position: relative;
  border-radius: 25px;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
  transition: all 0.3s ease;
  animation: fadeInUp 0.8s ease-out;
  margin: 0 auto;
}

/* 移动端设备禁用hover效果 */
@media (hover: hover) {
  .game-screen:hover {
    transform: translateY(-3px);
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5);
  }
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

/* 欢迎屏幕样式 */
.welcome-screen {
  background: linear-gradient(135deg, #2c1810 0%, #4a2c1a 50%, #2c1810 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 新的首屏样式 - 基于设计稿 */
.welcome-screen-new {
  background: #A02D18;
  position: relative;
  overflow: hidden;
}

.screen-content-new {
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 0;
}

.background-pattern-7878 {
  position: absolute;
  width: 1523px;
  height: 2031px;
  left: -359px;
  top: -140px;
  background: url('/assets/fa9d970f-c6e2-43e7-b967-21d1e7cf506c.png') no-repeat;
  background-size: contain;
  opacity: 0.84;
  transform: rotate(-4.84deg);
  z-index: 1;
}

.main-image-container {
  position: absolute;
  top: 217px;
  left: 50%;
  transform: translateX(-50%);
  width: 259px;
  height: 346px;
  z-index: 2;
}

.main-center-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  opacity: 0.94;
}

.bottom-action-area {
  position: absolute;
  bottom: 80px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 3;
}

.decoration-lines {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 300px;
  margin-bottom: 20px;
  position: relative;
}

.line-left, .line-right {
  width: 91px;
  height: 1px;
  background: #D9D9D9;
}

.line-left {
  margin-right: 118px;
}

.center-icon {
  position: absolute;
  top: -55px;
  left: 50%;
  transform: translateX(-50%);
  width: 83px;
  height: 111px;
}

.center-icon-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  opacity: 0.87;
}

.start-btn-new {
  background: transparent;
  border: none;
  cursor: pointer;
  margin-top: 30px;
  transition: all 0.3s ease;
}

.btn-text {
  font-family: 'KingHwa_OldSong', serif;
  font-size: 20px;
  line-height: 26px;
  color: #FFFFFF;
  font-weight: 400;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
}

.start-btn-new:hover {
  transform: scale(1.05);
}

.start-btn-new:hover .btn-text {
  color: #FFD700;
  text-shadow: 0 0 10px rgba(255, 215, 0, 0.5);
}

.welcome-header {
  text-align: center;
  margin-bottom: 40px;
  animation: fadeInDown 1s ease-out 0.3s both;
}

.welcome-title {
  font-size: 3rem;
  font-weight: bold;
  color: #fff;
  text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.7);
  margin-bottom: 10px;
  background: linear-gradient(135deg, #ffd700, #ffed4a, #ffd700);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.welcome-subtitle {
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.8);
  font-weight: 300;
  letter-spacing: 2px;
}

.welcome-image-container {
  width: 100%;
  max-width: 300px;
  margin: 0 auto 40px;
  animation: slideInUp 1s ease-out 0.6s both;
}

.welcome-image {
  width: 100%;
  height: auto;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  transition: transform 0.3s ease;
}

.welcome-image:hover {
  transform: scale(1.02);
}

.welcome-actions {
  text-align: center;
  animation: fadeIn 1s ease-out 0.9s both;
}

.swipe-hint {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 1rem;
}

.swipe-arrow {
  font-size: 1.5rem;
  animation: bounce 2s infinite;
  color: #ffd700;
}

@keyframes fadeInDown {
  from {
    opacity: 0;
    transform: translateY(-30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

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

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% {
    transform: translateX(0);
  }
  40% {
    transform: translateX(10px);
  }
  60% {
    transform: translateX(5px);
  }
}

.screen-1 {
  background: #a02d18;
}

.screen-2 {
  background: #a02d18;
  background-image: url('https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/177f92fc-8c30-45aa-a74f-136debeb7d61');
  background-size: cover;
  background-position: center;
}

.screen-3 {
  background: linear-gradient(135deg, #2d4a22 0%, #4a6b3a 50%, #2d4a22 100%);
}

.screen-content {
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  box-sizing: border-box;
}

/* 屏幕标题样式 */
.screen-header {
  width: 100%;
  text-align: center;
  margin-bottom: 20px;
  animation: fadeInDown 0.8s ease-out;
}

.screen-title {
  color: white;
  font-size: 1.5rem;
  font-weight: 600;
  text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.5);
  margin: 0;
}

.game-frame {
  width: 369px;
  height: 459px;
  margin-top: 57px;
  position: relative;
}

.top-bar {
  width: 369px;
  height: 29px;
  background: #d9d9d9;
  border-radius: 8px;
  position: absolute;
  top: 0;
  left: 0;
}

.game-image {
  width: 309px;
  height: 444px;
  position: absolute;
  top: 15px;
  left: 30px;
  border-radius: 8px;
  object-fit: cover;
}

.bottom-bar {
  width: 339px;
  height: 29px;
  background: #d9d9d9;
  border-radius: 8px;
  margin-top: 20px;
}

.action-panel {
  width: 309px;
  height: 180px;
  background: linear-gradient(135deg, #64463f 0%, #7a5449 50%, #64463f 100%);
  border-radius: 13px;
  margin-top: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.2);
}

.panel-content {
  color: rgba(255, 255, 255, 0.9);
  font-size: 1rem;
  text-align: center;
  font-weight: 500;
}

.game-logo {
  width: 202px;
  height: 131px;
  margin-top: 20px;
  object-fit: contain;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

.game-elements {
  width: 345px;
  height: 546px;
  margin-top: 86px;
  position: relative;
}

.element-container {
  width: 100%;
  height: 100%;
  position: relative;
}

.circular-element {
  position: absolute;
  border-radius: 50%;
  background-size: cover;
  background-position: center;
}

.circular-element:first-child {
  width: 285px;
  height: 285px;
  top: 0;
  left: 39px;
  background-image: url('https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/0dbaeb4c-6447-49df-9ff2-4622117f51a9');
}

.circular-element.secondary {
  width: 209px;
  height: 208px;
  top: 338px;
  left: 136px;
  background-image: url('https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/b8081f01-7acc-474c-8d59-d34acb09f3b6');
}

.element-image {
  width: 90%;
  height: 90%;
  object-fit: cover;
  border-radius: 50%;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.element-standalone {
  width: 162px;
  height: 164px;
  position: absolute;
  top: 222px;
  left: 0;
  object-fit: contain;
}

.game-footer {
  width: 202px;
  height: 98px;
  margin-top: 21px;
  object-fit: contain;
}

.game-header {
  text-align: center;
  margin-top: 80px;
  color: white;
}

.game-title {
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 10px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
}

.game-subtitle {
  font-size: 1.2rem;
  opacity: 0.9;
  margin-bottom: 60px;
}

.game-preview {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 0 40px;
  margin-bottom: 80px;
}

.preview-card {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 15px;
  padding: 25px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;
  animation: slideInLeft 0.6s ease-out;
}

.preview-card:nth-child(2) {
  animation-delay: 0.2s;
}

@media (hover: hover) {
  .preview-card:hover {
    transform: translateY(-5px);
    background: rgba(255, 255, 255, 0.15);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  }
}

.card-icon {
  font-size: 2rem;
  margin-bottom: 10px;
  display: block;
}

.card-content h3 {
  color: white;
  font-size: 1.4rem;
  margin-bottom: 8px;
  font-weight: 600;
}

.card-content p {
  color: rgba(255, 255, 255, 0.8);
  font-size: 1rem;
  line-height: 1.4;
}

@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.start-button {
  text-align: center;
  padding: 0 40px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: center;
}

.btn-start, .btn-hub {
  background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%);
  color: white;
  border: none;
  padding: 18px 45px;
  font-size: 1.3rem;
  font-weight: 600;
  border-radius: 30px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(76, 175, 80, 0.3);
  width: 100%;
  max-width: 280px;
  position: relative;
  overflow: hidden;
  animation: pulseGlow 2s ease-in-out infinite alternate;
}

.btn-hub {
  background: linear-gradient(135deg, #FF6B35 0%, #F7931E 100%);
  box-shadow: 0 4px 15px rgba(255, 107, 53, 0.3);
}

.btn-glow {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.5s ease;
}

@media (hover: hover) {
  .btn-start:hover {
    transform: translateY(-3px) scale(1.02);
    box-shadow: 0 8px 25px rgba(76, 175, 80, 0.5);
    background: linear-gradient(135deg, #45a049 0%, #4CAF50 100%);
  }
  
  .btn-hub:hover {
    transform: translateY(-3px) scale(1.02);
    box-shadow: 0 8px 25px rgba(255, 107, 53, 0.5);
    background: linear-gradient(135deg, #F7931E 0%, #FF6B35 100%);
  }
  
  .btn-start:hover .btn-glow, .btn-hub:hover .btn-glow {
    left: 100%;
  }
}

.btn-start:active, .btn-hub:active {
  transform: translateY(-1px) scale(0.98);
}

@keyframes pulseGlow {
  0% {
    box-shadow: 0 4px 15px rgba(76, 175, 80, 0.3);
  }
  100% {
    box-shadow: 0 6px 20px rgba(76, 175, 80, 0.5);
  }
}

/* Swiper分页器样式 */
.swiper-pagination {
  bottom: 40px !important;
  z-index: 10;
}

.swiper-pagination-bullet {
  background: rgba(255, 255, 255, 0.4);
  width: 12px;
  height: 12px;
  margin: 0 6px !important;
  transition: all 0.3s ease;
}

.swiper-pagination-bullet-active {
  background: #ffd700;
  width: 30px;
  border-radius: 6px;
  box-shadow: 0 2px 8px rgba(255, 215, 0, 0.4);
}

/* 滑动指示器样式 */
.swipe-indicator {
  position: absolute;
  bottom: 100px;
  left: 50%;
  transform: translateX(-50%);
  text-align: center;
  z-index: 10;
  transition: all 0.5s ease;
  animation: fadeInUp 2s ease-out 1.5s both;
}

.swipe-indicator.hidden {
  opacity: 0;
  transform: translateX(-50%) translateY(20px);
  pointer-events: none;
}

.indicator-dots {
  display: flex;
  gap: 8px;
  justify-content: center;
  margin-bottom: 10px;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.3);
  transition: all 0.3s ease;
}

.dot.active {
  background: #ffd700;
  box-shadow: 0 0 10px rgba(255, 215, 0, 0.5);
}

.indicator-text {
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.9rem;
  margin: 0;
  font-weight: 300;
}

/* 响应式设计 */
@media (max-width: 768px) {
  /* 欢迎屏幕移动端优化 */
  .welcome-title {
    font-size: 2.2rem;
  }
  
  .welcome-subtitle {
    font-size: 1rem;
    letter-spacing: 1px;
  }
  
  .welcome-image-container {
    max-width: 250px;
    margin-bottom: 30px;
  }
  
  /* 游戏屏幕移动端优化 */
  .screen-title {
    font-size: 1.3rem;
  }
  
  .game-frame {
    width: 280px;
    height: 350px;
    margin-top: 20px;
  }
  
  .game-image {
    width: 240px;
    height: 320px;
  }
  
  .top-bar, .bottom-bar {
    width: 280px;
    height: 25px;
  }
  
  .action-panel {
    width: 240px;
    height: 120px;
    margin-top: 30px;
  }
  
  .panel-content {
    font-size: 0.9rem;
  }
  
  .game-logo {
    width: 160px;
    height: 100px;
    margin-top: 15px;
  }
  
  .game-elements {
    width: 280px;
    height: 350px;
    margin-top: 30px;
  }
  
  .circular-element:first-child {
    width: 180px;
    height: 180px;
    left: 50px;
  }
  
  .circular-element.secondary {
    width: 120px;
    height: 120px;
    top: 200px;
    left: 80px;
  }
  
  .element-standalone {
    width: 100px;
    height: 100px;
    top: 150px;
  }
  
  .game-footer {
    width: 160px;
    height: 80px;
    margin-top: 15px;
  }
  
  /* 第三个屏幕的响应式 */
  .game-header {
    margin-top: 40px;
  }
  
  .game-title {
    font-size: 1.8rem;
  }
  
  .game-subtitle {
    font-size: 1rem;
    margin-bottom: 30px;
  }
  
  .game-preview {
    padding: 0 15px;
    margin-bottom: 50px;
  }
  
  .preview-card {
    padding: 18px;
  }
  
  .card-icon {
    font-size: 1.8rem;
  }
  
  .card-content h3 {
    font-size: 1.2rem;
  }
  
  .card-content p {
    font-size: 0.9rem;
  }
  
  .start-button {
    padding: 0 15px;
  }
  
  .btn-start {
    padding: 15px 35px;
    font-size: 1.1rem;
  }
  
  /* 滑动指示器移动端优化 */
  .swipe-indicator {
    bottom: 80px;
  }
  
  .swiper-pagination {
    bottom: 25px !important;
  }
}

@media (max-width: 480px) {
  .welcome-title {
    font-size: 1.8rem;
  }
  
  .welcome-image-container {
    max-width: 200px;
  }
  
  .game-title {
    font-size: 1.6rem;
  }
  
  .preview-card {
    padding: 15px;
  }
  
  .card-icon {
    font-size: 1.6rem;
  }
  
  .btn-start {
    padding: 12px 30px;
    font-size: 1rem;
  }
}

/* 移动端设备特殊优化 */
@media (max-width: 768px) and (orientation: portrait) {
  .game-screen {
    max-height: calc(100vh - 60px);
  }
  
  .screen-content {
    padding: 15px;
  }
}

/* 防止移动端缩放 */
@media (max-width: 768px) {
  .game-container {
    -webkit-text-size-adjust: 100%;
    -webkit-touch-callout: none;
    -webkit-user-select: none;
    user-select: none;
  }
}
</style>