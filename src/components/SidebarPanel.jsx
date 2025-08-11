import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useEditorStore from '../store/editorStore'
import AnimationPanel from './AnimationPanel'

const SidebarPanel = () => {
  const { selectedComponentId, components, updateComponent } = useEditorStore()
  
  const selectedComponent = components.find(comp => comp.id === selectedComponentId)

  if (!selectedComponent) {
    return (
      <motion.div 
        className="text-center text-gray-500 mt-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="text-4xl mb-4">⚙️</div>
        <h3 className="text-lg font-medium mb-2">屬性設定</h3>
        <p className="text-sm">選擇一個元件來編輯其屬性</p>
      </motion.div>
    )
  }

  const handleUpdate = (field, value) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.')
      updateComponent(selectedComponentId, {
        [parent]: {
          ...selectedComponent[parent],
          [child]: value
        }
      })
    } else {
      updateComponent(selectedComponentId, { [field]: value })
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      key={selectedComponent.id}
    >
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        屬性設定 - {getComponentTypeName(selectedComponent.type)}
      </h3>
      
      <div className="space-y-6">
        {/* 通用內容編輯 */}
        {selectedComponent.type !== 'image' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              內容
            </label>
            <textarea
              value={selectedComponent.content || ''}
              onChange={(e) => handleUpdate('content', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              rows={3}
            />
          </div>
        )}

        {/* 標題特有屬性 */}
        {selectedComponent.type === 'heading' && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                字體大小
              </label>
              <select
                value={selectedComponent.styles.fontSize}
                onChange={(e) => handleUpdate('styles.fontSize', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="xl">小 (XL)</option>
                <option value="2xl">中 (2XL)</option>
                <option value="3xl">大 (3XL)</option>
                <option value="4xl">特大 (4XL)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                文字顏色
              </label>
              <input
                type="color"
                value={selectedComponent.styles.color}
                onChange={(e) => handleUpdate('styles.color', e.target.value)}
                className="w-full h-10 border border-gray-300 rounded-md"
              />
            </div>
          </>
        )}

        {/* 段落特有屬性 */}
        {selectedComponent.type === 'paragraph' && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                字體大小
              </label>
              <select
                value={selectedComponent.styles.fontSize}
                onChange={(e) => handleUpdate('styles.fontSize', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="sm">小 (SM)</option>
                <option value="base">中 (Base)</option>
                <option value="lg">大 (LG)</option>
                <option value="xl">特大 (XL)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                行距
              </label>
              <select
                value={selectedComponent.styles.lineHeight}
                onChange={(e) => handleUpdate('styles.lineHeight', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="tight">緊密</option>
                <option value="normal">正常</option>
                <option value="relaxed">寬鬆</option>
                <option value="loose">很寬鬆</option>
              </select>
            </div>
          </>
        )}

        {/* 按鈕特有屬性 */}
        {selectedComponent.type === 'button' && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                背景顏色
              </label>
              <input
                type="color"
                value={selectedComponent.styles.backgroundColor}
                onChange={(e) => handleUpdate('styles.backgroundColor', e.target.value)}
                className="w-full h-10 border border-gray-300 rounded-md"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                文字顏色
              </label>
              <input
                type="color"
                value={selectedComponent.styles.color}
                onChange={(e) => handleUpdate('styles.color', e.target.value)}
                className="w-full h-10 border border-gray-300 rounded-md"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                按鈕大小
              </label>
              <select
                value={selectedComponent.styles.size}
                onChange={(e) => handleUpdate('styles.size', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="small">小</option>
                <option value="medium">中</option>
                <option value="large">大</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                圓角
              </label>
              <select
                value={selectedComponent.styles.borderRadius}
                onChange={(e) => handleUpdate('styles.borderRadius', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="none">無</option>
                <option value="sm">小</option>
                <option value="md">中</option>
                <option value="lg">大</option>
                <option value="full">完全圓角</option>
              </select>
            </div>
          </>
        )}

        {/* 圖片特有屬性 */}
        {selectedComponent.type === 'image' && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                圖片網址
              </label>
              <input
                type="url"
                value={selectedComponent.src || ''}
                onChange={(e) => handleUpdate('src', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="https://example.com/image.jpg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                替代文字 (Alt)
              </label>
              <input
                type="text"
                value={selectedComponent.alt || ''}
                onChange={(e) => handleUpdate('alt', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="圖片描述"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                寬度 (px)
              </label>
              <input
                type="number"
                value={parseInt(selectedComponent.styles.width) || 400}
                onChange={(e) => handleUpdate('styles.width', `${e.target.value}px`)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min="50"
                max="800"
              />
            </div>
          </>
        )}

        {/* 動畫設定面板 */}
        <AnimationPanel component={selectedComponent} />
      </div>
    </motion.div>
  )
}

function getComponentTypeName(type) {
  const typeNames = {
    'heading': '標題',
    'paragraph': '段落',
    'button': '按鈕',
    'image': '圖片'
  }
  return typeNames[type] || type
}

export default SidebarPanel
