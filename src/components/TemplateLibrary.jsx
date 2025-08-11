import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { XMarkIcon, PlusIcon } from '@heroicons/react/24/outline'
import useEditorStore from '../store/editorStore'
import { createPortal } from 'react-dom'

function BodyLock() {
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [])
  return null
}

const TemplateLibrary = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false) // 先等掛載完成
  const { addTemplate } = useEditorStore()

  useEffect(() => { setMounted(true) }, [])

  const templateData = {
    templates: [
      {
        id: 'hero-section',
        name: 'Hero Section',
        description: '經典 Hero 區塊，包含大標題、副標題和行動按鈕',
        thumbnail: '🦸',
        category: 'basic',
        components: [
          {
            id: 'hero-title',
            type: 'heading',
            content: '歡迎來到我們的產品',
            styles: {
              fontSize: '4xl',
              color: '#1F2937'
            }
          },
          {
            id: 'hero-subtitle',
            type: 'paragraph',
            content: '我們提供最優質的服務，讓您的生活更加便利。立即體驗我們的創新解決方案。',
            styles: {
              fontSize: 'lg',
              lineHeight: 'relaxed',
              width: '100%'
            }
          },
          {
            id: 'hero-cta',
            type: 'button',
            content: '立即開始',
            styles: {
              backgroundColor: '#3B82F6',
              color: '#FFFFFF',
              size: 'large',
              borderRadius: 'lg'
            }
          }
        ]
      },
      {
        id: 'sales-landing-page',
        name: '銷售著陸頁',
        description: '完整的銷售頁面模板，包含關鍵轉換元素',
        thumbnail: '🎯',
        category: 'sales',
        components: [
          {
            id: 'hero-banner',
            type: 'hero-banner',
            content: '革命性的解決方案',
            subtitle: '提升您的業務效率 300%',
            buttonText: '免費試用 14 天'
          },
          {
            id: 'feature-grid',
            type: 'feature-grid',
            title: '為什麼選擇我們？'
          },
          {
            id: 'testimonial',
            type: 'testimonial',
            content: '這個產品完全改變了我們的工作方式，效率提升了 300%！',
            author: '陳執行長',
            position: '科技公司 CEO'
          },
          {
            id: 'cta-section',
            type: 'call-to-action',
            title: '準備好開始了嗎？',
            description: '立即體驗我們的產品，開啟您的成功之路',
            buttonText: '免費試用'
          }
        ]
      },
      {
        id: 'pricing-page',
        name: '定價頁面',
        description: '專業的定價頁面，包含價格卡片',
        thumbnail: '💰',
        category: 'sales',
        components: [
          {
            id: 'pricing-title',
            type: 'heading',
            content: '選擇適合您的方案',
            styles: {
              fontSize: '3xl',
              color: '#1F2937'
            }
          },
          {
            id: 'price-card-basic',
            type: 'price-card',
            title: '基礎方案',
            price: '$29',
            period: '/月'
          },
          {
            id: 'price-card-pro',
            type: 'price-card',
            title: '專業方案',
            price: '$99',
            period: '/月'
          }
        ]
      },
      {
        id: 'testimonial-section',
        name: '客戶見證區',
        description: '展示客戶評價和成功案例',
        thumbnail: '💬',
        category: 'sales',
        components: [
          {
            id: 'testimonial-title',
            type: 'heading',
            content: '客戶怎麼說',
            styles: {
              fontSize: '3xl',
              color: '#1F2937'
            }
          },
          {
            id: 'testimonial-1',
            type: 'testimonial',
            content: '使用這個產品後，我們的轉換率提升了 150%！',
            author: '李經理',
            position: '電商公司'
          },
          {
            id: 'testimonial-2',
            type: 'testimonial',
            content: '客戶服務超棒，24小時內就解決了所有問題。',
            author: '王總監',
            position: '科技新創'
          }
        ]
      },
      {
        id: 'three-column-cards',
        name: '三欄式卡片',
        description: '三欄卡片佈局，適合展示服務或產品特色',
        thumbnail: '🃏',
        category: 'basic',
        components: [
          {
            id: 'three-cards-title',
            type: 'heading',
            content: '我們的服務',
            styles: {
              fontSize: '3xl',
              color: '#1F2937'
            }
          },
          {
            id: 'three-cards-grid',
            type: 'three-column-grid',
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
            ]
          }
        ]
      }
    ]
  }

  const handleTemplateSelect = (template, position = 'bottom') => {
    addTemplate(template, position)
    setIsOpen(false)
  }

  return (
    <>
      <motion.button
        onClick={() => {
          console.log('[TemplateLibrary] open click')
          setIsOpen(true)
        }}
        className="relative z-[10001] flex items-center gap-2 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <PlusIcon className="w-4 h-4" />
        模板庫
      </motion.button>

      {/* 先把 Portal 容器掛到 body，再在裡面用 AnimatePresence 控 isOpen */}
      {mounted && createPortal(
        <div id="template-library-portal-root">
          <AnimatePresence>
            {isOpen && (
              <>
                <BodyLock />

                {/* 背景遮罩 */}
                <motion.div
                  className="fixed inset-0 bg-black/50 z-[9998] pointer-events-auto"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsOpen(false)}
                />

                {/* 側邊面板 */}
                <motion.div
                  className="fixed right-4 top-4 bottom-4 w-96 bg-white rounded-lg shadow-2xl z-[9999] flex flex-col"
                  initial={{ x: 400, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: 400, opacity: 0 }}
                  transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                  role="dialog" aria-modal="true"
                >
                  <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <h3 className="text-xl font-semibold text-gray-800">模板庫</h3>
                    <button
                      onClick={() => setIsOpen(false)}
                      className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <XMarkIcon className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex-1 overflow-y-auto p-6">
                    <div className="space-y-4">
                      {templateData.templates.map((template) => (
                        <TemplateCard
                          key={template.id}
                          template={template}
                          onSelect={handleTemplateSelect}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>,
        document.body
      )}
    </>
  )
}

const TemplateCard = ({ template, onSelect }) => {
  const [showPositionMenu, setShowPositionMenu] = useState(false)

  const handleSelect = (position) => {
    onSelect(template, position)
    setShowPositionMenu(false)
  }

  const handleDirectAdd = (e) => {
    e.preventDefault()
    e.stopPropagation()
    onSelect(template, 'bottom')
  }

  const handleCardClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setShowPositionMenu(v => !v)
  }

  return (
    <motion.div
      className="relative bg-gray-50 rounded-lg p-4 border border-gray-200 hover:border-purple-300 hover:shadow-md transition-all cursor-pointer"
      whileHover={{ y: -2 }}
      onClick={handleCardClick}
    >
      <div className="flex items-start gap-3">
        <div className="text-3xl">{template.thumbnail}</div>
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-gray-800 mb-1 truncate">{template.name}</h4>
          <p className="text-gray-600 mb-3 line-clamp-2 leading-relaxed">{template.description}</p>
          <div className="flex items-center justify-between gap-2">
            <div className="text-xs text-purple-600 flex-shrink-0">
              {template.components.length} 個元件
            </div>
            <button
              onClick={handleDirectAdd}
              className="px-3 py-1 bg-purple-500 text-white text-xs rounded hover:bg-purple-600 transition-colors flex-shrink-0 whitespace-nowrap"
            >
              添加
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showPositionMenu && (
          <motion.div
            className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-gray-200 z-20"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            onClick={(e) => e.stopPropagation()}
          >
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default TemplateLibrary
