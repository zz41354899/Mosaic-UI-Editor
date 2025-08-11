import React from 'react'
import { motion } from 'framer-motion'
import useEditorStore from '../store/editorStore'

const RenderableComponent = ({ component, isPreview, index = 0 }) => {
  const { type, content, styles, src, alt, animation } = component
  const { animationsEnabled } = useEditorStore()

  // 動畫變體
  const animationVariants = {
    fadeIn: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 }
    },
    slideUp: {
      initial: { opacity: 0, y: 30 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -30 }
    },
    slideLeft: {
      initial: { opacity: 0, x: 30 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: -30 }
    },
    scale: {
      initial: { opacity: 0, scale: 0.8 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.8 }
    }
  }

  const currentVariant = animationVariants[animation?.type || 'fadeIn']
  
  const MotionWrapper = ({ children }) => (
    animationsEnabled && isPreview ? (
      <motion.div
        initial={currentVariant.initial}
        animate={currentVariant.animate}
        exit={currentVariant.exit}
        transition={{
          duration: animation?.duration || 0.6,
          delay: animation?.delay || (index * 0.1),
          ease: "easeOut"
        }}
        layout
      >
        {children}
      </motion.div>
    ) : (
      <div>{children}</div>
    )
  )

  // 根據元件類型渲染不同的元件
  switch (type) {
    case 'heading':
      return (
        <MotionWrapper>
          <h1
            className={`text-heading ${getFontSizeClass(styles.fontSize)} ${
              isPreview ? '' : 'min-h-[2rem]'
            } transition-colors`}
            style={{ color: styles.color }}
          >
            {content || '標題'}
          </h1>
        </MotionWrapper>
      )

    case 'paragraph':
      return (
        <MotionWrapper>
          <p
            className={`text-body ${getFontSizeClass(styles.fontSize)} ${getLineHeightClass(styles.lineHeight)} ${
              isPreview ? '' : 'min-h-[1.5rem]'
            } transition-colors`}
            style={{ width: styles.width }}
          >
            {content || '段落文字'}
          </p>
        </MotionWrapper>
      )

    case 'button':
      return (
        <MotionWrapper>
          <motion.button
            className={`btn-text rounded-${styles.borderRadius} ${getSizeClass(styles.size)} transition-all`}
            style={{
              backgroundColor: styles.backgroundColor,
              color: styles.color
            }}
            whileHover={isPreview ? { scale: 1.05, boxShadow: "0 4px 12px rgba(0,0,0,0.1)" } : {}}
            whileTap={isPreview ? { scale: 0.95 } : {}}
          >
            {content || '按鈕'}
          </motion.button>
        </MotionWrapper>
      )

    case 'image':
      return (
        <MotionWrapper>
          <div className={isPreview ? '' : 'min-h-[100px]'}>
            <motion.img
              src={src || 'https://via.placeholder.com/400x200'}
              alt={alt || '圖片'}
              className="rounded-lg object-cover shadow-sm"
              style={{
                width: styles.width,
                maxWidth: '100%',
                height: 'auto'
              }}
              whileHover={isPreview ? { scale: 1.02, boxShadow: "0 8px 24px rgba(0,0,0,0.1)" } : {}}
              transition={isPreview ? { duration: 0.3 } : { duration: 0 }}
            />
          </div>
        </MotionWrapper>
      )

    // 銷售頁專用元件
    case 'hero-banner':
      return (
        <MotionWrapper>
          <div 
            className="relative py-16 px-8 text-center rounded-lg overflow-hidden"
            style={{ 
              backgroundColor: component.backgroundImage ? 'transparent' : (component.styles?.backgroundColor || '#1F2937'),
              color: component.styles?.textColor || '#FFFFFF'
            }}
          >
            {/* 背景圖片 */}
            {component.backgroundImage && (
              <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ 
                  backgroundImage: `url(${component.backgroundImage})`,
                  filter: 'brightness(0.6)'
                }}
              />
            )}
            
            {/* 內容層 */}
            <div className="relative z-10">
              <h1 className="text-display text-4xl mb-4" style={{ color: component.styles?.textColor || '#FFFFFF' }}>
                {component.content || '打造您的夢想產品'}
              </h1>
              <p className="text-body text-xl mb-8 opacity-90" style={{ color: component.styles?.textColor || '#FFFFFF' }}>
                {component.subtitle || '專業、可靠、值得信賴的解決方案'}
              </p>
              <motion.a
                href={component.buttonUrl || '#'}
                className="btn-text inline-block px-8 py-3 text-lg rounded-lg transition-all no-underline"
                style={{
                  backgroundColor: component.styles?.buttonColor || '#3B82F6',
                  color: component.styles?.buttonTextColor || '#FFFFFF'
                }}
                whileHover={isPreview ? { scale: 1.05 } : {}}
                whileTap={isPreview ? { scale: 0.95 } : {}}
              >
                {component.buttonText || '立即開始'}
              </motion.a>
            </div>
          </div>
        </MotionWrapper>
      )

    case 'price-card':
      return (
        <MotionWrapper>
          <div 
            className="p-6 rounded-lg border shadow-lg max-w-sm mx-auto"
            style={{ 
              backgroundColor: component.styles?.backgroundColor || '#FFFFFF',
              borderColor: component.styles?.borderColor || '#E5E7EB'
            }}
          >
            <h3 className="card-title text-xl mb-2">{component.title || '基礎方案'}</h3>
            <div className="mb-4">
              <span className="text-display text-3xl">{component.price || '$99'}</span>
              <span className="text-caption text-gray-600 ml-1">{component.period || '/月'}</span>
            </div>
            <ul className="space-y-2 mb-6">
              {(component.features || ['功能 A', '功能 B', '功能 C']).map((feature, idx) => (
                <li key={idx} className="flex items-center text-body">
                  <span className="text-green-500 mr-2 font-medium">✓</span>
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
            <motion.button
              className="btn-text w-full py-2 bg-blue-500 text-white rounded-lg"
              whileHover={isPreview ? { scale: 1.02 } : {}}
              whileTap={isPreview ? { scale: 0.98 } : {}}
            >
              {component.buttonText || '選擇方案'}
            </motion.button>
          </div>
        </MotionWrapper>
      )

    case 'testimonial':
      return (
        <MotionWrapper>
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-md mx-auto">
            <div className="mb-4">
              {Array.from({ length: component.rating || 5 }, (_, i) => (
                <span key={i} className="text-yellow-400">★</span>
              ))}
            </div>
            <p className="text-body text-gray-700 mb-4 italic text-lg leading-relaxed">
              "{component.content || '這個產品真的改變了我的工作方式，強烈推薦！'}"
            </p>
            <div className="flex items-center">
              <img 
                src={component.avatar || 'https://via.placeholder.com/64x64'} 
                alt={component.author || '用戶'} 
                className="w-12 h-12 rounded-full mr-4 border-2 border-gray-100"
              />
              <div>
                <p className="card-title text-base">{component.author || '張小明'}</p>
                <p className="text-caption text-gray-500">{component.position || 'CEO, ABC 公司'}</p>
              </div>
            </div>
          </div>
        </MotionWrapper>
      )

    case 'feature-grid':
      return (
        <MotionWrapper>
          <div className="text-center">
            <h2 className="text-display text-3xl mb-8 text-gray-900">{component.title || '產品特色'}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {(component.features || [
                { icon: '⚡', title: '快速', description: '閃電般的速度體驗' },
                { icon: '🛡️', title: '安全', description: '企業級安全保護' },
                { icon: '🚀', title: '創新', description: '前沿技術應用' }
              ]).map((feature, idx) => (
                <div key={idx} className="text-center p-6">
                  <div className="text-5xl mb-4">{feature.icon}</div>
                  <h3 className="card-title text-xl mb-3">{feature.title}</h3>
                  <p className="card-description">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </MotionWrapper>
      )
    
    case 'call-to-action':
      return (
        <MotionWrapper>
          <div 
            className="py-12 px-8 text-center rounded-lg"
            style={{ 
              backgroundColor: component.styles?.backgroundColor || '#1F2937',
              color: component.styles?.textColor || '#FFFFFF'
            }}
          >
            <h2 className="text-3xl font-bold mb-4">
              {component.title || '準備好開始了嗎？'}
            </h2>
            <p className="text-lg mb-8 opacity-90">
              {component.description || '立即體驗我們的產品，開啟您的成功之路'}
            </p>
            <motion.a
              href={component.buttonUrl || '#'}
              className="btn-text inline-block px-8 py-3 text-lg font-semibold rounded-lg transition-all no-underline"
              style={{
                backgroundColor: component.styles?.buttonColor || '#3B82F6',
                color: component.styles?.buttonTextColor || '#FFFFFF'
              }}
              whileHover={isPreview ? { scale: 1.05 } : {}}
              whileTap={isPreview ? { scale: 0.95 } : {}}
            >
              {component.buttonText || '免費試用'}
            </motion.a>
          </div>
        </MotionWrapper>
      )

    case 'three-column-grid':
      return (
        <MotionWrapper>
          <div className="text-center">
            <h2 className="text-display text-3xl mb-12 text-gray-900">
              {component.title || '我們的服務'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {(component.cards || []).map((card, idx) => (
                <motion.div 
                  key={idx} 
                  className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100"
                  whileHover={isPreview ? { y: -8, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)" } : {}}
                  transition={isPreview ? { duration: 0.3 } : { duration: 0 }}
                >
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={card.image || 'https://via.placeholder.com/300x200'} 
                      alt={card.title || `卡片 ${idx + 1}`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="card-title text-xl mb-3">
                      {card.title || `標題 ${idx + 1}`}
                    </h3>
                    <p className="card-description text-base">
                      {card.description || `這是第 ${idx + 1} 張卡片的描述內容。`}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </MotionWrapper>
      )

    default:
      return (
        <MotionWrapper>
          <div>未知元件類型</div>
        </MotionWrapper>
      )
  }
}

// 輔助函數：獲取字體大小 class
function getFontSizeClass(size) {
  const sizeMap = {
    'xs': 'text-xs',
    'sm': 'text-sm',
    'base': 'text-base',
    'lg': 'text-lg',
    'xl': 'text-xl',
    '2xl': 'text-2xl',
    '3xl': 'text-3xl',
    '4xl': 'text-4xl'
  }
  return sizeMap[size] || 'text-base'
}

// 輔助函數：獲取行高 class
function getLineHeightClass(lineHeight) {
  const lineHeightMap = {
    'tight': 'leading-tight',
    'normal': 'leading-normal',
    'relaxed': 'leading-relaxed',
    'loose': 'leading-loose'
  }
  return lineHeightMap[lineHeight] || 'leading-normal'
}

// 輔助函數：獲取按鈕大小 class
function getSizeClass(size) {
  const sizeMap = {
    'small': 'text-sm px-3 py-1',
    'medium': 'text-base px-4 py-2',
    'large': 'text-lg px-6 py-3'
  }
  return sizeMap[size] || 'text-base px-4 py-2'
}

export default RenderableComponent
