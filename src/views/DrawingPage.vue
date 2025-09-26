<template>
  <div class="drawing-page">
    <div class="game-screen">
      <!-- 顶部导航栏 -->
      <div class="top-nav">
        <button class="back-button" @click="goBack">
          <span class="back-arrow">←</span>
          <span>返回</span>
        </button>
        <h1 class="page-title">画稿</h1>
        <div class="progress-info">
          <span>2/6</span>
        </div>
      </div>

      <!-- 主要内容区域 -->
      <div class="main-content">
        <!-- 画布工作区 -->
        <div class="canvas-workspace">
          <!-- 画布容器 -->
          <div class="canvas-container">
            <canvas 
              ref="drawingCanvas"
              :width="canvasWidth"
              :height="canvasHeight"
              @mousedown="startDrawing"
              @mousemove="draw"
              @mouseup="stopDrawing"
              @mouseleave="stopDrawing"
              @touchstart="handleTouchStart"
              @touchmove="handleTouchMove"
              @touchend="handleTouchEnd"
              class="drawing-canvas"
            ></canvas>
            
            <!-- 画布中心的加号图标 -->
            <div class="canvas-placeholder" v-if="!hasDrawn">
              <div class="plus-icon">
                <span>+</span>
              </div>
              <p class="placeholder-text">开始创作您的画稿</p>
            </div>
          </div>
        </div>

        <!-- 工具栏 -->
        <div class="toolbar">
          <!-- 画笔工具 -->
          <div class="tool-section">
            <div class="tool-group">
              <button 
                class="tool-btn" 
                :class="{ active: currentTool === 'brush' }"
                @click="setTool('brush')"
                title="画笔"
              >
                🖌️
              </button>
              <button 
                class="tool-btn" 
                :class="{ active: currentTool === 'eraser' }"
                @click="setTool('eraser')"
                title="橡皮擦"
              >
                🧽
              </button>
            </div>
          </div>

          <!-- 画笔大小 -->
          <div class="tool-section">
            <div class="brush-size-control">
              <label class="tool-label">粗细</label>
              <input 
                type="range" 
                v-model="brushSize" 
                min="1" 
                max="50" 
                class="size-slider"
              />
              <span class="size-value">{{ brushSize }}</span>
            </div>
          </div>

          <!-- 颜色选择 -->
          <div class="tool-section">
            <div class="color-palette">
              <div class="current-color-display" :style="{ backgroundColor: currentColor }"></div>
              <div class="color-options">
                <div 
                  v-for="color in colorPalette" 
                  :key="color"
                  class="color-option"
                  :class="{ active: currentColor === color }"
                  :style="{ backgroundColor: color }"
                  @click="setColor(color)"
                ></div>
              </div>
            </div>
          </div>

          <!-- 操作按钮 -->
          <div class="tool-section">
            <div class="action-buttons">
              <button 
                class="action-btn undo-btn" 
                @click="undo"
                :disabled="!canUndo"
                title="撤销"
              >
                ↶
              </button>
              <button 
                class="action-btn redo-btn" 
                @click="redo"
                :disabled="!canRedo"
                title="重做"
              >
                ↷
              </button>
              <button 
                class="action-btn clear-btn" 
                @click="clearCanvas"
                title="清除画布"
              >
                🗑️
              </button>
            </div>
          </div>
        </div>

        <!-- 底部操作区 -->
        <div class="bottom-actions">
          <button class="save-btn" @click="saveDrawing">
            💾 保存作品
          </button>
          <button class="complete-btn" @click="completeProcess">
            ✅ 完成设计
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'

export default {
  name: 'DrawingPage',
  setup() {
    const router = useRouter()
    const drawingCanvas = ref(null)
    
    // 画布状态
    const canvasWidth = ref(800)
    const canvasHeight = ref(600)
    const hasDrawn = ref(false)
    
    // 绘画状态
    const isDrawing = ref(false)
    const currentTool = ref('brush')
    const currentColor = ref('#8B4513')
    const brushSize = ref(5)
    
    // 颜色调色板
    const colorPalette = ref([
      '#8B4513', // 棕色 - 传统皮影戏色彩
      '#D2691E', // 橙棕色
      '#CD853F', // 秘鲁色
      '#DEB887', // 浅棕色
      '#F4A460', // 沙棕色
      '#000000', // 黑色
      '#FFFFFF', // 白色
      '#FF0000', // 红色
      '#00FF00', // 绿色
      '#0000FF', // 蓝色
      '#FFFF00', // 黄色
      '#FF00FF', // 紫色
    ])
    
    // 历史记录
    const drawingHistory = ref([])
    const historyStep = ref(-1)
    const canUndo = ref(false)
    const canRedo = ref(false)
    
    let ctx = null
    let lastX = 0
    let lastY = 0
    
    // 初始化画布
    const initCanvas = () => {
      if (drawingCanvas.value) {
        ctx = drawingCanvas.value.getContext('2d')
        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'
        ctx.fillStyle = '#FFFFFF'
        ctx.fillRect(0, 0, canvasWidth.value, canvasHeight.value)
        
        // 保存初始状态
        saveState()
        
        // 响应式调整画布大小
        adjustCanvasSize()
        window.addEventListener('resize', adjustCanvasSize)
      }
    }
    
    // 调整画布大小
    const adjustCanvasSize = () => {
      const container = drawingCanvas.value?.parentElement
      if (container) {
        const maxWidth = Math.min(container.clientWidth - 40, 800)
        const maxHeight = Math.min(container.clientHeight - 40, 600)
        canvasWidth.value = maxWidth
        canvasHeight.value = maxHeight
      }
    }
    
    // 获取鼠标/触摸位置
    const getEventPos = (e) => {
      const rect = drawingCanvas.value.getBoundingClientRect()
      const scaleX = canvasWidth.value / rect.width
      const scaleY = canvasHeight.value / rect.height
      
      if (e.touches) {
        return {
          x: (e.touches[0].clientX - rect.left) * scaleX,
          y: (e.touches[0].clientY - rect.top) * scaleY
        }
      } else {
        return {
          x: (e.clientX - rect.left) * scaleX,
          y: (e.clientY - rect.top) * scaleY
        }
      }
    }
    
    // 开始绘画
    const startDrawing = (e) => {
      e.preventDefault()
      isDrawing.value = true
      hasDrawn.value = true
      const pos = getEventPos(e)
      lastX = pos.x
      lastY = pos.y
    }
    
    // 绘画过程
    const draw = (e) => {
      if (!isDrawing.value) return
      e.preventDefault()
      
      const pos = getEventPos(e)
      
      ctx.beginPath()
      ctx.moveTo(lastX, lastY)
      ctx.lineTo(pos.x, pos.y)
      
      if (currentTool.value === 'brush') {
        ctx.globalCompositeOperation = 'source-over'
        ctx.strokeStyle = currentColor.value
      } else if (currentTool.value === 'eraser') {
        ctx.globalCompositeOperation = 'destination-out'
      }
      
      ctx.lineWidth = brushSize.value
      ctx.stroke()
      
      lastX = pos.x
      lastY = pos.y
    }
    
    // 停止绘画
    const stopDrawing = () => {
      if (isDrawing.value) {
        isDrawing.value = false
        saveState()
      }
    }
    
    // 触摸事件处理
    const handleTouchStart = (e) => {
      startDrawing(e)
    }
    
    const handleTouchMove = (e) => {
      draw(e)
    }
    
    const handleTouchEnd = (e) => {
      e.preventDefault()
      stopDrawing()
    }
    
    // 设置工具
    const setTool = (tool) => {
      currentTool.value = tool
    }
    
    // 设置颜色
    const setColor = (color) => {
      currentColor.value = color
      if (currentTool.value === 'eraser') {
        currentTool.value = 'brush'
      }
    }
    
    // 保存状态到历史记录
    const saveState = () => {
      historyStep.value++
      if (historyStep.value < drawingHistory.value.length) {
        drawingHistory.value.length = historyStep.value
      }
      drawingHistory.value.push(drawingCanvas.value.toDataURL())
      
      // 限制历史记录数量
      if (drawingHistory.value.length > 20) {
        drawingHistory.value.shift()
        historyStep.value--
      }
      
      updateUndoRedoState()
    }
    
    // 更新撤销/重做状态
    const updateUndoRedoState = () => {
      canUndo.value = historyStep.value > 0
      canRedo.value = historyStep.value < drawingHistory.value.length - 1
    }
    
    // 撤销
    const undo = () => {
      if (canUndo.value) {
        historyStep.value--
        restoreState()
        updateUndoRedoState()
      }
    }
    
    // 重做
    const redo = () => {
      if (canRedo.value) {
        historyStep.value++
        restoreState()
        updateUndoRedoState()
      }
    }
    
    // 恢复状态
    const restoreState = () => {
      const img = new Image()
      img.onload = () => {
        ctx.clearRect(0, 0, canvasWidth.value, canvasHeight.value)
        ctx.drawImage(img, 0, 0)
      }
      img.src = drawingHistory.value[historyStep.value]
    }
    
    // 清除画布
    const clearCanvas = () => {
      if (confirm('确定要清除画布吗？')) {
        ctx.fillStyle = '#FFFFFF'
        ctx.fillRect(0, 0, canvasWidth.value, canvasHeight.value)
        hasDrawn.value = false
        saveState()
      }
    }
    
    // 保存作品
    const saveDrawing = () => {
      const dataURL = drawingCanvas.value.toDataURL('image/png')
      const link = document.createElement('a')
      link.download = `皮影戏画稿_${new Date().getTime()}.png`
      link.href = dataURL
      link.click()
      
      // 同时保存到本地存储
      localStorage.setItem('shadowPlayDrawing', dataURL)
      
      // 显示保存成功提示
      alert('作品保存成功！')
    }
    
    // 返回
    const goBack = () => {
      if (hasDrawn.value && !confirm('您的作品尚未保存，确定要离开吗？')) {
        return
      }
      router.back()
    }
    
    // 完成设计
    const completeProcess = () => {
      if (!hasDrawn.value) {
        alert('请先完成您的画稿设计')
        return
      }
      
      // 自动保存当前作品
      const dataURL = drawingCanvas.value.toDataURL('image/png')
      localStorage.setItem('shadowPlayDrawing', dataURL)
      
      // 发送完成事件
      window.dispatchEvent(new CustomEvent('processCompleted', {
        detail: { processType: 'drawing' }
      }))
      
      // 保存进度
      const progress = JSON.parse(localStorage.getItem('shadowPlayProgress') || '{}')
      progress.drawing = true
      localStorage.setItem('shadowPlayProgress', JSON.stringify(progress))
      
      // 返回中转站
      router.push('/game-hub')
    }
    
    // 组件挂载后初始化
    onMounted(() => {
      nextTick(() => {
        initCanvas()
        
        // 尝试加载之前保存的作品
        const savedDrawing = localStorage.getItem('shadowPlayDrawing')
        if (savedDrawing) {
          const img = new Image()
          img.onload = () => {
            ctx.drawImage(img, 0, 0)
            hasDrawn.value = true
            saveState()
          }
          img.src = savedDrawing
        }
      })
    })
    
    return {
      drawingCanvas,
      canvasWidth,
      canvasHeight,
      hasDrawn,
      currentTool,
      currentColor,
      brushSize,
      colorPalette,
      canUndo,
      canRedo,
      startDrawing,
      draw,
      stopDrawing,
      handleTouchStart,
      handleTouchMove,
      handleTouchEnd,
      setTool,
      setColor,
      undo,
      redo,
      clearCanvas,
      saveDrawing,
      goBack,
      completeProcess
    }
  }
}
</script>

<style scoped>
.drawing-page {
  width: 100vw;
  height: 100vh;
  background: linear-gradient(135deg, #f5f1eb 0%, #e8dcc0 50%, #f5f1eb 100%);
  overflow: hidden;
  font-family: 'Microsoft YaHei', sans-serif;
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
  padding: 15px 20px;
  background: rgba(139, 69, 19, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 2px solid rgba(255, 215, 0, 0.3);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.back-button {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 215, 0, 0.6);
  color: white;
  padding: 8px 16px;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 0.9rem;
}

.back-button:hover {
  background: rgba(255, 215, 0, 0.3);
  transform: translateX(-3px);
}

.page-title {
  font-size: 1.5rem;
  color: #ffd700;
  font-weight: bold;
  margin: 0;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
}

.progress-info {
  background: rgba(255, 215, 0, 0.3);
  color: #ffd700;
  padding: 6px 12px;
  border-radius: 15px;
  font-weight: 600;
  border: 1px solid rgba(255, 215, 0, 0.6);
  font-size: 0.9rem;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 20px;
  gap: 20px;
  overflow: hidden;
}

/* 画布工作区 */
.canvas-workspace {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 0;
}

.canvas-container {
  position: relative;
  background: white;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  border: 3px solid rgba(139, 69, 19, 0.3);
  overflow: hidden;
  max-width: 100%;
  max-height: 100%;
}

.drawing-canvas {
  display: block;
  cursor: crosshair;
  touch-action: none;
}

.canvas-placeholder {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  pointer-events: none;
  color: rgba(139, 69, 19, 0.4);
}

.plus-icon {
  width: 80px;
  height: 80px;
  border: 3px solid rgba(139, 69, 19, 0.3);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 15px;
  background: rgba(255, 255, 255, 0.8);
}

.plus-icon span {
  font-size: 2rem;
  font-weight: bold;
  color: rgba(139, 69, 19, 0.6);
}

.placeholder-text {
  font-size: 1.1rem;
  margin: 0;
  font-weight: 500;
}

/* 工具栏 */
.toolbar {
  display: flex;
  gap: 15px;
  padding: 15px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 15px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  border: 2px solid rgba(139, 69, 19, 0.2);
  flex-wrap: wrap;
  justify-content: center;
}

.tool-section {
  display: flex;
  align-items: center;
  gap: 10px;
}

.tool-group {
  display: flex;
  gap: 8px;
}

.tool-btn {
  width: 45px;
  height: 45px;
  border: 2px solid rgba(139, 69, 19, 0.3);
  background: white;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 1.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.tool-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.tool-btn.active {
  background: rgba(139, 69, 19, 0.1);
  border-color: rgba(139, 69, 19, 0.6);
  transform: translateY(-2px);
}

/* 画笔大小控制 */
.brush-size-control {
  display: flex;
  align-items: center;
  gap: 8px;
}

.tool-label {
  font-size: 0.9rem;
  color: rgba(139, 69, 19, 0.8);
  font-weight: 500;
  min-width: 30px;
}

.size-slider {
  width: 80px;
  height: 6px;
  border-radius: 3px;
  background: rgba(139, 69, 19, 0.2);
  outline: none;
  cursor: pointer;
}

.size-slider::-webkit-slider-thumb {
  appearance: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: rgba(139, 69, 19, 0.8);
  cursor: pointer;
}

.size-value {
  font-size: 0.8rem;
  color: rgba(139, 69, 19, 0.8);
  font-weight: 600;
  min-width: 20px;
  text-align: center;
}

/* 颜色调色板 */
.color-palette {
  display: flex;
  align-items: center;
  gap: 10px;
}

.current-color-display {
  width: 35px;
  height: 35px;
  border-radius: 50%;
  border: 3px solid white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  cursor: pointer;
}

.color-options {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  max-width: 200px;
}

.color-option {
  width: 25px;
  height: 25px;
  border-radius: 50%;
  border: 2px solid white;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
}

.color-option:hover {
  transform: scale(1.1);
}

.color-option.active {
  transform: scale(1.2);
  border-color: rgba(139, 69, 19, 0.8);
  box-shadow: 0 0 0 2px rgba(139, 69, 19, 0.3);
}

/* 操作按钮 */
.action-buttons {
  display: flex;
  gap: 8px;
}

.action-btn {
  width: 40px;
  height: 40px;
  border: 2px solid rgba(139, 69, 19, 0.3);
  background: white;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.action-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.action-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.undo-btn:hover:not(:disabled) {
  background: rgba(76, 175, 80, 0.1);
  border-color: rgba(76, 175, 80, 0.5);
}

.redo-btn:hover:not(:disabled) {
  background: rgba(33, 150, 243, 0.1);
  border-color: rgba(33, 150, 243, 0.5);
}

.clear-btn:hover:not(:disabled) {
  background: rgba(244, 67, 54, 0.1);
  border-color: rgba(244, 67, 54, 0.5);
}

/* 底部操作区 */
.bottom-actions {
  display: flex;
  gap: 15px;
  justify-content: center;
  padding: 15px 0;
}

.save-btn, .complete-btn {
  padding: 12px 25px;
  border: none;
  border-radius: 25px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
}

.save-btn {
  background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(76, 175, 80, 0.3);
}

.save-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(76, 175, 80, 0.4);
}

.complete-btn {
  background: linear-gradient(135deg, #FF9800 0%, #F57C00 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(255, 152, 0, 0.3);
}

.complete-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(255, 152, 0, 0.4);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .main-content {
    padding: 10px;
    gap: 15px;
  }
  
  .toolbar {
    padding: 10px;
    gap: 10px;
  }
  
  .tool-section {
    gap: 8px;
  }
  
  .tool-btn {
    width: 40px;
    height: 40px;
    font-size: 1rem;
  }
  
  .action-btn {
    width: 35px;
    height: 35px;
    font-size: 1rem;
  }
  
  .color-option {
    width: 22px;
    height: 22px;
  }
  
  .current-color-display {
    width: 30px;
    height: 30px;
  }
  
  .size-slider {
    width: 60px;
  }
  
  .bottom-actions {
    flex-direction: column;
    align-items: center;
  }
  
  .save-btn, .complete-btn {
    width: 200px;
    justify-content: center;
  }
}

@media (max-width: 480px) {
  .top-nav {
    padding: 10px 15px;
  }
  
  .page-title {
    font-size: 1.3rem;
  }
  
  .toolbar {
    flex-direction: column;
    align-items: center;
    gap: 15px;
  }
  
  .tool-section {
    justify-content: center;
  }
  
  .color-options {
    max-width: 150px;
  }
}

/* 动画效果 */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.canvas-container {
  animation: fadeIn 0.6s ease-out;
}

.toolbar {
  animation: fadeIn 0.8s ease-out;
}

.bottom-actions {
  animation: fadeIn 1s ease-out;
}
</style>
