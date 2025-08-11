import { create } from 'zustand'

// 生成唯一 ID
const generateId = () => Math.random().toString(36).substr(2, 9)

const useEditorStore = create((set, get) => ({
  // 編輯器狀態
  isPreviewMode: false,
  selectedComponentId: null,
  viewportSize: 'desktop',
  
  // 歷史記錄
  historyStack: [],
  historyIndex: -1,
  
  // 動畫設定
  animationsEnabled: true,
  
  // 元件列表
  components: [
    {
      id: 'initial-heading',
      type: 'heading',
      content: '歡迎使用 Mosaic UI 編輯器',
      styles: {
        fontSize: '2xl',
        color: '#000000'
      },
      animation: {
        type: 'fadeIn',
        delay: 0,
        duration: 0.6
      }
    },
    {
      id: 'initial-paragraph',
      type: 'paragraph',
      content: '這是一個段落範例，您可以編輯這段文字。',
      styles: {
        lineHeight: 'normal',
        fontSize: 'base',
        width: '100%'
      },
      animation: {
        type: 'slideUp',
        delay: 0.2,
        duration: 0.6
      }
    }
  ],

  // Actions
  setPreviewMode: (isPreview) => set({ 
    isPreviewMode: isPreview,
    // 預覽模式時啟用動畫，編輯模式時關閉動畫
    animationsEnabled: isPreview 
  }),
  
  setSelectedComponent: (componentId) => set({ selectedComponentId: componentId }),
  
  setViewportSize: (size) => {
    // 確保只接受有效的視窗大小
    const validSizes = ['desktop', 'mobile']
    const validSize = validSizes.includes(size) ? size : 'desktop'
    set({ viewportSize: validSize })
  },
  
  setAnimationsEnabled: (enabled) => set({ animationsEnabled: enabled }),
  
  setHistoryStack: (stack) => set({ historyStack: stack }),
  
  setHistoryIndex: (index) => set({ historyIndex: index }),
  
  setComponents: (components) => set({ components: components }),
  
  addComponent: (componentType) => {
    const newComponent = {
      id: generateId(),
      type: componentType,
      ...getDefaultComponentProps(componentType)
    }
    
    set((state) => ({
      components: [...state.components, newComponent],
      selectedComponentId: newComponent.id
    }))
  },
  
  updateComponent: (componentId, updates) => {
    set((state) => ({
      components: state.components.map(comp =>
        comp.id === componentId ? { ...comp, ...updates } : comp
      )
    }))
  },
  
  deleteComponent: (componentId) => {
    set((state) => ({
      components: state.components.filter(comp => comp.id !== componentId),
      selectedComponentId: state.selectedComponentId === componentId ? null : state.selectedComponentId
    }))
  },
  
  reorderComponents: (startIndex, endIndex) => {
    set((state) => {
      const result = Array.from(state.components)
      const [removed] = result.splice(startIndex, 1)
      result.splice(endIndex, 0, removed)
      
      return { components: result }
    })
  },
  
  addTemplate: (template, position = 'bottom') => {
    set((state) => {
      const templateComponents = template.components.map(comp => ({
        ...comp,
        id: generateId(),
        animation: {
          type: 'fadeIn',
          delay: 0,
          duration: 0.6
        }
      }))
      
      let newComponents
      if (position === 'top') {
        newComponents = [...templateComponents, ...state.components]
      } else {
        newComponents = [...state.components, ...templateComponents]
      }
      
      return { 
        components: newComponents,
        selectedComponentId: templateComponents[0]?.id || null
      }
    })
  }
}))

// 預設元件屬性
function getDefaultComponentProps(type) {
  const baseAnimation = {
    type: 'fadeIn',
    delay: 0,
    duration: 0.6
  }
  
  switch (type) {
    case 'heading':
      return {
        content: '新標題',
        styles: {
          fontSize: '2xl',
          color: '#000000'
        },
        animation: baseAnimation
      }
    case 'paragraph':
      return {
        content: '這是一個新段落。',
        styles: {
          lineHeight: 'normal',
          fontSize: 'base',
          width: '100%'
        },
        animation: baseAnimation
      }
    case 'button':
      return {
        content: '按鈕',
        styles: {
          backgroundColor: '#3B82F6',
          color: '#FFFFFF',
          size: 'medium',
          borderRadius: 'md'
        },
        animation: baseAnimation
      }
    case 'image':
      return {
        src: 'https://via.placeholder.com/400x200',
        alt: '圖片描述',
        styles: {
          width: '400px'
        },
        animation: baseAnimation
      }
    
    // 銷售頁專用元件
    case 'hero-banner':
      return {
        content: '打造您的夢想產品',
        subtitle: '專業、可靠、值得信賴的解決方案',
        buttonText: '立即開始',
        buttonUrl: '#',
        backgroundImage: '',
        styles: {
          backgroundColor: '#1F2937',
          textColor: '#FFFFFF',
          buttonColor: '#3B82F6',
          buttonTextColor: '#FFFFFF'
        },
        animation: { ...baseAnimation, type: 'slideUp' }
      }
    case 'price-card':
      return {
        title: '基礎方案',
        price: '$99',
        period: '/月',
        features: ['功能 A', '功能 B', '功能 C'],
        buttonText: '選擇方案',
        styles: {
          backgroundColor: '#FFFFFF',
          borderColor: '#E5E7EB'
        },
        animation: { ...baseAnimation, type: 'scale' }
      }
    case 'testimonial':
      return {
        content: '這個產品真的改變了我的工作方式，強烈推薦！',
        author: '張小明',
        position: 'CEO, ABC 公司',
        avatar: 'https://via.placeholder.com/64x64',
        rating: 5,
        animation: { ...baseAnimation, type: 'slideLeft' }
      }
    case 'feature-grid':
      return {
        title: '產品特色',
        features: [
          { icon: '⚡', title: '快速', description: '閃電般的速度體驗' },
          { icon: '🛡️', title: '安全', description: '企業級安全保護' },
          { icon: '🚀', title: '創新', description: '前沿技術應用' }
        ],
        animation: baseAnimation
      }
    
    case 'call-to-action':
      return {
        title: '準備好開始了嗎？',
        description: '立即體驗我們的產品，開啟您的成功之路',
        buttonText: '免費試用',
        buttonUrl: '#',
        styles: {
          backgroundColor: '#1F2937',
          textColor: '#FFFFFF',
          buttonColor: '#3B82F6',
          buttonTextColor: '#FFFFFF'
        },
        animation: { ...baseAnimation, type: 'scale' }
      }
    
    case 'three-column-grid':
      return {
        title: '我們的服務',
        cards: [
          {
            image: 'https://via.placeholder.com/300x200/3B82F6/FFFFFF?text=服務一',
            title: '專業諮詢',
            description: '提供專業的諮詢服務，協助您解決各種問題。'
          },
          {
            image: 'https://via.placeholder.com/300x200/10B981/FFFFFF?text=服務二',
            title: '技術支援',
            description: '24/7 技術支援，確保您的系統穩定運行。'
          },
          {
            image: 'https://via.placeholder.com/300x200/F59E0B/FFFFFF?text=服務三',
            title: '客戶培訓',
            description: '完整的培訓課程，讓您快速上手我們的產品。'
          }
        ],
        animation: baseAnimation
      }
    
    default:
      return { animation: baseAnimation }
  }
}

export default useEditorStore
