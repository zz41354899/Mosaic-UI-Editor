import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useDrag } from 'react-dnd'
import { ChevronRightIcon, PlusIcon, XMarkIcon } from '@heroicons/react/24/outline'
import useEditorStore from '../store/editorStore'

const ComponentDrawer = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState('all')
  const { addComponent } = useEditorStore()

  const components = [
    // 基礎元件
    {
      type: 'heading',
      name: '標題',
      icon: '🏷️',
      description: '可編輯的標題文字',
      color: 'bg-blue-50 border-blue-200 text-blue-700',
      category: 'basic'
    },
    {
      type: 'paragraph',
      name: '段落',
      icon: '📝',
      description: '可編輯的段落文字',
      color: 'bg-green-50 border-green-200 text-green-700',
      category: 'basic'
    },
    {
      type: 'button',
      name: '按鈕',
      icon: '🔘',
      description: '可互動的按鈕元件',
      color: 'bg-purple-50 border-purple-200 text-purple-700',
      category: 'basic'
    },
    {
      type: 'image',
      name: '圖片',
      icon: '🖼️',
      description: '可上傳的圖片元件',
      color: 'bg-orange-50 border-orange-200 text-orange-700',
      category: 'basic'
    },
    
    // 銷售頁專用元件
    {
      type: 'hero-banner',
      name: 'Hero 橫幅',
      icon: '🦸',
      description: '大型主視覺橫幅',
      color: 'bg-indigo-50 border-indigo-200 text-indigo-700',
      category: 'sales'
    },
    {
      type: 'price-card',
      name: '價格卡片',
      icon: '💰',
      description: '產品定價展示卡片',
      color: 'bg-emerald-50 border-emerald-200 text-emerald-700',
      category: 'sales'
    },
    {
      type: 'testimonial',
      name: '客戶見證',
      icon: '💬',
      description: '客戶評價見證',
      color: 'bg-yellow-50 border-yellow-200 text-yellow-700',
      category: 'sales'
    },
    {
      type: 'feature-grid',
      name: '功能網格',
      icon: '⚡',
      description: '產品功能展示網格',
      color: 'bg-cyan-50 border-cyan-200 text-cyan-700',
      category: 'sales'
    },
    {
      type: 'call-to-action',
      name: '行動呼籲',
      icon: '📢',
      description: '強調型 CTA 區塊',
      color: 'bg-orange-50 border-orange-200 text-orange-700',
      category: 'sales'
    },
    {
      type: 'three-column-grid',
      name: '三欄式網格',
      icon: '🃏',
      description: '三欄卡片佈局展示',
      color: 'bg-indigo-50 border-indigo-200 text-indigo-700',
      category: 'basic'
    }
  ]

  const categories = [
    { id: 'all', name: '全部', count: components.length },
    { id: 'basic', name: '基礎', count: components.filter(c => c.category === 'basic').length },
    { id: 'sales', name: '銷售', count: components.filter(c => c.category === 'sales').length }
  ]

  const filteredComponents = activeCategory === 'all' 
    ? components 
    : components.filter(component => component.category === activeCategory)

  return (
    <>
      {/* 觸發按鈕 */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed left-4 top-1/2 -translate-y-1/2 z-30 p-3 bg-white border border-gray-200 rounded-r-lg shadow-lg transition-all ${
          isOpen ? 'translate-x-80' : 'translate-x-0'
        }`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronRightIcon className="w-5 h-5 text-gray-600" />
        </motion.div>
      </motion.button>

      {/* 抽屜面板 */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* 背景遮罩 */}
            <motion.div
              className="fixed inset-0 bg-black bg-opacity-20 z-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />

            {/* 抽屜內容 */}
            <motion.div
              className="fixed left-0 top-0 bottom-0 w-80 bg-white shadow-2xl z-50 flex flex-col"
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
            >
              {/* 標題區域 */}
              <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-semibold text-gray-800">元件庫</h3>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1 hover:bg-white rounded-lg transition-colors"
                  >
                    <XMarkIcon className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
                <p className="text-sm text-gray-600">拖曳或點擊元件來新增到畫布</p>
                
                {/* 分類選擇 */}
                <div className="flex gap-2 mt-4">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setActiveCategory(category.id)}
                      className={`px-3 py-1 text-xs rounded-full transition-colors ${
                        activeCategory === category.id
                          ? 'bg-blue-500 text-white'
                          : 'bg-white text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      {category.name} ({category.count})
                    </button>
                  ))}
                </div>
              </div>

              {/* 元件列表 */}
              <div className="flex-1 overflow-y-auto p-6">
                <div className="space-y-4">
                  {filteredComponents.map((component) => (
                    <DraggableComponentCard
                      key={component.type}
                      component={component}
                      onAdd={() => {
                        addComponent(component.type)
                        setIsOpen(false)
                      }}
                    />
                  ))}
                </div>

                {/* 使用說明 */}
                <div className="mt-8 p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium text-gray-800 mb-2">💡 使用提示</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• 點擊元件直接新增到畫布</li>
                    <li>• 拖曳元件到指定位置</li>
                    <li>• 點擊元件進行編輯</li>
                    <li>• 使用 Ctrl+Z 撤銷操作</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

const DraggableComponentCard = ({ component, onAdd }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'component',
    item: { type: component.type },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }), [component.type])

  // 調試信息
  React.useEffect(() => {
    if (isDragging) {
      console.log('開始拖曳元件:', component.type)
    }
  }, [isDragging, component.type])

  return (
    <div
      ref={drag}
      className={`p-4 rounded-lg border-2 border-dashed transition-all ${
        component.color
      } ${isDragging ? 'opacity-50 scale-95 cursor-grabbing' : 'cursor-grab hover:shadow-md'}`}
      onClick={onAdd}
    >
      <div className="flex items-center gap-3">
        <motion.span 
          className="text-2xl"
          whileHover={{ scale: 1.2, rotate: 5 }}
        >
          {component.icon}
        </motion.span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h4 className="font-medium truncate">{component.name}</h4>
            <PlusIcon className="w-3.5 h-3.5 opacity-60 flex-shrink-0" />
          </div>
          <p className="text-xs opacity-80 mt-1 line-clamp-2">{component.description}</p>
        </div>
      </div>
    </div>
  )
}

export default ComponentDrawer
