import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Cog6ToothIcon, XMarkIcon, PaintBrushIcon, BoltIcon, PlusIcon, TrashIcon } from '@heroicons/react/24/outline'
import useEditorStore from '../store/editorStore'
import AnimationPanel from './AnimationPanel'
import SimpleTextEditor from './SimpleTextEditor'
import FileUpload from './FileUpload'

const FloatingSidebar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('properties')
  const { selectedComponentId, components, updateComponent } = useEditorStore()
  
  const selectedComponent = components.find(comp => comp.id === selectedComponentId)

  // 如果沒有選中元件，自動關閉側邊欄
  React.useEffect(() => {
    if (!selectedComponent) {
      setIsOpen(false)
    } else {
      setIsOpen(true)
    }
  }, [selectedComponent])

  if (!selectedComponent) {
    return null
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

  const tabs = [
    { id: 'properties', name: '屬性', icon: PaintBrushIcon },
    { id: 'animation', name: '動畫', icon: BoltIcon }
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* 背景遮罩 (僅在手機版顯示) */}
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-20 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          />

          {/* 浮動側邊欄 */}
          <motion.div
            className="fixed right-4 top-20 bottom-4 w-80 bg-white rounded-lg shadow-2xl z-50 flex flex-col border border-gray-200"
            initial={{ x: 350, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 350, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
          >
            {/* 標題列 */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-lg">
              <div className="flex items-center gap-2">
                <Cog6ToothIcon className="w-4.5 h-4.5 text-gray-600" />
                <h3 className="text-heading text-lg text-gray-800">
                  {getComponentTypeName(selectedComponent.type)}
                </h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 hover:bg-white hover:shadow-sm rounded-lg transition-all text-gray-500 hover:text-gray-700"
                title="關閉屬性面板"
              >
                <XMarkIcon className="w-5 h-5" />
              </button>
            </div>

            {/* 標籤切換 */}
            <div className="flex border-b border-gray-200">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 text-caption font-medium transition-colors ${
                      activeTab === tab.id
                        ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600'
                        : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.name}
                  </button>
                )
              })}
            </div>

            {/* 內容區域 */}
            <div className="flex-1 overflow-y-auto p-4">
              <AnimatePresence mode="wait">
                {activeTab === 'properties' && (
                  <motion.div
                    key="properties"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                  >
                    <PropertiesPanel 
                      component={selectedComponent} 
                      onUpdate={handleUpdate} 
                    />
                  </motion.div>
                )}
                
                {activeTab === 'animation' && (
                  <motion.div
                    key="animation"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                  >
                    <AnimationPanel component={selectedComponent} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

// 屬性面板元件
const PropertiesPanel = ({ component, onUpdate }) => {
  // 輔助函數：處理陣列更新
  const updateArray = (arrayName, index, value) => {
    const currentArray = component[arrayName] || []
    const newArray = [...currentArray]
    newArray[index] = value
    onUpdate(arrayName, newArray)
  }

  const addToArray = (arrayName, defaultValue) => {
    const currentArray = component[arrayName] || []
    onUpdate(arrayName, [...currentArray, defaultValue])
  }

  const removeFromArray = (arrayName, index) => {
    const currentArray = component[arrayName] || []
    const newArray = currentArray.filter((_, i) => i !== index)
    onUpdate(arrayName, newArray)
  }

  return (
    <div className="space-y-6">
      {/* 基礎元件屬性 */}
      {['heading', 'paragraph', 'button'].includes(component.type) && (
        <div>
          <label className="form-label mb-2">
            內容
          </label>
          <SimpleTextEditor
            value={component.content || ''}
            onChange={(value) => onUpdate('content', value)}
            placeholder="輸入文字內容..."
            multiline={component.type === 'paragraph'}
            className="text-sm"
          />
        </div>
      )}

      {/* 標題特有屬性 */}
      {component.type === 'heading' && (
        <>
          <div>
            <label className="form-label mb-2">字體大小</label>
            <select
              value={component.styles?.fontSize || '2xl'}
              onChange={(e) => onUpdate('styles.fontSize', e.target.value)}
              className="form-input form-input w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            >
              <option value="xl">小 (XL)</option>
              <option value="2xl">中 (2XL)</option>
              <option value="3xl">大 (3XL)</option>
              <option value="4xl">特大 (4XL)</option>
            </select>
          </div>
          <div>
            <label className="form-label mb-2">文字顏色</label>
            <input
              type="color"
              value={component.styles?.color || '#000000'}
              onChange={(e) => onUpdate('styles.color', e.target.value)}
              className="form-input w-full h-10 border border-gray-300 rounded-md"
            />
          </div>
        </>
      )}

      {/* 段落特有屬性 */}
      {component.type === 'paragraph' && (
        <>
          <div>
            <label className="form-label mb-2">字體大小</label>
            <select
              value={component.styles?.fontSize || 'base'}
              onChange={(e) => onUpdate('styles.fontSize', e.target.value)}
              className="form-input w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            >
              <option value="sm">小 (SM)</option>
              <option value="base">中 (Base)</option>
              <option value="lg">大 (LG)</option>
              <option value="xl">特大 (XL)</option>
            </select>
          </div>
          <div>
            <label className="form-label mb-2">行距</label>
            <select
              value={component.styles?.lineHeight || 'normal'}
              onChange={(e) => onUpdate('styles.lineHeight', e.target.value)}
              className="form-input w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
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
      {component.type === 'button' && (
        <>
          <div>
            <label className="form-label mb-2">背景顏色</label>
            <input
              type="color"
              value={component.styles?.backgroundColor || '#3B82F6'}
              onChange={(e) => onUpdate('styles.backgroundColor', e.target.value)}
              className="w-full h-10 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="form-label mb-2">文字顏色</label>
            <input
              type="color"
              value={component.styles?.color || '#FFFFFF'}
              onChange={(e) => onUpdate('styles.color', e.target.value)}
              className="w-full h-10 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="form-label mb-2">按鈕大小</label>
            <select
              value={component.styles?.size || 'medium'}
              onChange={(e) => onUpdate('styles.size', e.target.value)}
              className="form-input w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            >
              <option value="small">小</option>
              <option value="medium">中</option>
              <option value="large">大</option>
            </select>
          </div>
          <div>
            <label className="form-label mb-2">圓角</label>
            <select
              value={component.styles?.borderRadius || 'md'}
              onChange={(e) => onUpdate('styles.borderRadius', e.target.value)}
              className="form-input w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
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
      {component.type === 'image' && (
        <>
          <div>
            <label className="form-label mb-2">圖片上傳</label>
            <FileUpload
              value={component.src || ''}
              onChange={(value) => onUpdate('src', value)}
              accept="image/*"
              placeholder="點擊上傳圖片"
            />
          </div>
          <div>
            <label className="form-label mb-2">替代文字 (Alt)</label>
            <input
              type="text"
              value={component.alt || ''}
              onChange={(e) => onUpdate('alt', e.target.value)}
              className="form-input w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              placeholder="圖片描述"
            />
          </div>
          <div>
            <label className="form-label mb-2">寬度 (px)</label>
            <input
              type="number"
              value={parseInt(component.styles?.width) || 400}
              onChange={(e) => onUpdate('styles.width', `${e.target.value}px`)}
              className="form-input w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              min="50"
              max="800"
            />
          </div>
        </>
      )}

      {/* Hero Banner 屬性 */}
      {component.type === 'hero-banner' && (
        <>
          <div>
            <label className="form-label mb-2">主標題</label>
            <input
              type="text"
              value={component.content || ''}
              onChange={(e) => onUpdate('content', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              placeholder="主標題"
            />
          </div>
          <div>
            <label className="form-label mb-2">副標題</label>
            <input
              type="text"
              value={component.subtitle || ''}
              onChange={(e) => onUpdate('subtitle', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              placeholder="副標題"
            />
          </div>
          <div>
            <label className="form-label mb-2">按鈕文字</label>
            <input
              type="text"
              value={component.buttonText || ''}
              onChange={(e) => onUpdate('buttonText', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              placeholder="按鈕文字"
            />
          </div>
          <div>
            <label className="form-label mb-2">背景顏色</label>
            <input
              type="color"
              value={component.styles?.backgroundColor || '#1F2937'}
              onChange={(e) => onUpdate('styles.backgroundColor', e.target.value)}
              className="w-full h-10 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="form-label mb-2">文字顏色</label>
            <input
              type="color"
              value={component.styles?.textColor || '#FFFFFF'}
              onChange={(e) => onUpdate('styles.textColor', e.target.value)}
              className="w-full h-10 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="form-label mb-2">按鈕顏色</label>
            <input
              type="color"
              value={component.styles?.buttonColor || '#3B82F6'}
              onChange={(e) => onUpdate('styles.buttonColor', e.target.value)}
              className="w-full h-10 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="form-label mb-2">按鈕文字顏色</label>
            <input
              type="color"
              value={component.styles?.buttonTextColor || '#FFFFFF'}
              onChange={(e) => onUpdate('styles.buttonTextColor', e.target.value)}
              className="w-full h-10 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="form-label mb-2">按鈕連結</label>
            <input
              type="url"
              value={component.buttonUrl || ''}
              onChange={(e) => onUpdate('buttonUrl', e.target.value)}
              className="form-input w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              placeholder="https://example.com"
            />
          </div>
          <div>
            <label className="form-label mb-2">背景圖片</label>
            <FileUpload
              value={component.backgroundImage || ''}
              onChange={(value) => onUpdate('backgroundImage', value)}
              accept="image/*"
              placeholder="上傳背景圖片"
            />
            {component.backgroundImage && (
              <p className="text-xs text-gray-500 mt-1">
                💡 背景圖片會自動調整亮度以確保文字可讀性
              </p>
            )}
          </div>
        </>
      )}

      {/* Price Card 屬性 */}
      {component.type === 'price-card' && (
        <>
          <div>
            <label className="form-label mb-2">方案名稱</label>
            <input
              type="text"
              value={component.title || ''}
              onChange={(e) => onUpdate('title', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              placeholder="方案名稱"
            />
          </div>
          <div>
            <label className="form-label mb-2">價格</label>
            <input
              type="text"
              value={component.price || ''}
              onChange={(e) => onUpdate('price', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              placeholder="$99"
            />
          </div>
          <div>
            <label className="form-label mb-2">計費週期</label>
            <input
              type="text"
              value={component.period || ''}
              onChange={(e) => onUpdate('period', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              placeholder="/月"
            />
          </div>
          <div>
            <label className="form-label mb-2">按鈕文字</label>
            <input
              type="text"
              value={component.buttonText || ''}
              onChange={(e) => onUpdate('buttonText', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              placeholder="選擇方案"
            />
          </div>
          <div>
            <label className="form-label mb-2">功能列表</label>
            <div className="space-y-2">
              {(component.features || []).map((feature, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={feature}
                    onChange={(e) => updateArray('features', index, e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
                    placeholder="功能描述"
                  />
                  <button
                    onClick={() => removeFromArray('features', index)}
                    className="btn-text px-2 py-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button
                onClick={() => addToArray('features', '新功能')}
                className="btn-text w-full px-3 py-2 border-2 border-dashed border-gray-300 rounded-md text-sm text-gray-600 hover:border-blue-400 hover:text-blue-600 transition-colors"
              >
                <PlusIcon className="w-4 h-4 inline mr-1" />
                添加功能
              </button>
            </div>
          </div>
        </>
      )}

      {/* Testimonial 屬性 */}
      {component.type === 'testimonial' && (
        <>
          <div>
            <label className="form-label mb-2">評價內容</label>
            <textarea
              value={component.content || ''}
              onChange={(e) => onUpdate('content', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              rows="3"
              placeholder="客戶評價內容"
            />
          </div>
          <div>
            <label className="form-label mb-2">客戶姓名</label>
            <input
              type="text"
              value={component.author || ''}
              onChange={(e) => onUpdate('author', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              placeholder="客戶姓名"
            />
          </div>
          <div>
            <label className="form-label mb-2">職位/公司</label>
            <input
              type="text"
              value={component.position || ''}
              onChange={(e) => onUpdate('position', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              placeholder="CEO, ABC 公司"
            />
          </div>
          <div>
            <label className="form-label mb-2">頭像圖片</label>
            <FileUpload
              value={component.avatar || ''}
              onChange={(value) => onUpdate('avatar', value)}
              accept="image/*"
              placeholder="上傳頭像"
            />
          </div>
          <div>
            <label className="form-label mb-2">評分 (1-5)</label>
            <input
              type="number"
              value={component.rating || 5}
              onChange={(e) => onUpdate('rating', parseInt(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              min="1"
              max="5"
            />
          </div>
        </>
      )}

      {/* Feature Grid 屬性 */}
      {component.type === 'feature-grid' && (
        <>
          <div>
            <label className="form-label mb-2">標題</label>
            <input
              type="text"
              value={component.title || ''}
              onChange={(e) => onUpdate('title', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              placeholder="產品特色"
            />
          </div>
          <div>
            <label className="form-label mb-2">功能列表</label>
            <div className="space-y-3">
              {(component.features || []).map((feature, index) => (
                <div key={index} className="border rounded-lg p-3 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">功能 {index + 1}</span>
                    <button
                      onClick={() => removeFromArray('features', index)}
                      className="btn-text text-red-600 hover:bg-red-50 p-1 rounded transition-colors"
                    >
                      <TrashIcon className="w-4 h-4" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={feature.icon || ''}
                    onChange={(e) => updateArray('features', index, { ...feature, icon: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                    placeholder="圖示 (如：⚡)"
                  />
                  <input
                    type="text"
                    value={feature.title || ''}
                    onChange={(e) => updateArray('features', index, { ...feature, title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                    placeholder="功能標題"
                  />
                  <input
                    type="text"
                    value={feature.description || ''}
                    onChange={(e) => updateArray('features', index, { ...feature, description: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                    placeholder="功能描述"
                  />
                </div>
              ))}
              <button
                onClick={() => addToArray('features', { icon: '⚡', title: '新功能', description: '功能描述' })}
                className="btn-text w-full px-3 py-2 border-2 border-dashed border-gray-300 rounded-md text-sm text-gray-600 hover:border-blue-400 hover:text-blue-600 transition-colors"
              >
                <PlusIcon className="w-4 h-4 inline mr-1" />
                添加功能
              </button>
            </div>
          </div>
        </>
      )}

      {/* Video Player 屬性 */}
      {component.type === 'video-player' && (
        <>
          <div>
            <label className="form-label mb-2">影片標題</label>
            <input
              type="text"
              value={component.title || ''}
              onChange={(e) => onUpdate('title', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              placeholder="產品介紹影片"
            />
          </div>
          <div>
            <label className="form-label mb-2">影片嵌入代碼 (iframe)</label>
            <textarea
              value={component.videoUrl || ''}
              onChange={(e) => onUpdate('videoUrl', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm font-mono"
              rows="4"
              placeholder='<iframe src="https://www.youtube.com/embed/..." frameborder="0"></iframe>'
            />
          </div>
          <div>
            <label className="form-label mb-2">縮圖圖片</label>
            <FileUpload
              value={component.thumbnail || ''}
              onChange={(value) => onUpdate('thumbnail', value)}
              accept="image/*"
              placeholder="上傳影片縮圖"
            />
          </div>
        </>
      )}

      {/* 其他銷售頁元件的屬性編輯 */}
      {component.type === 'social-proof' && (
        <>
          <div>
            <label className="form-label mb-2">標題</label>
            <input
              type="text"
              value={component.title || ''}
              onChange={(e) => onUpdate('title', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              placeholder="用戶信賴"
            />
          </div>
          <div>
            <label className="form-label mb-2">用戶數量</label>
            <input
              type="text"
              value={component.userCount || ''}
              onChange={(e) => onUpdate('userCount', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              placeholder="10,000+"
            />
          </div>
          <div>
            <label className="form-label mb-2">評分</label>
            <input
              type="text"
              value={component.rating || ''}
              onChange={(e) => onUpdate('rating', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              placeholder="4.9"
            />
          </div>
          <div>
            <label className="form-label mb-2">評價數量</label>
            <input
              type="text"
              value={component.reviewCount || ''}
              onChange={(e) => onUpdate('reviewCount', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              placeholder="2,500"
            />
          </div>
        </>
      )}

      {/* Three Column Grid 屬性 */}
      {component.type === 'three-column-grid' && (
        <>
          <div>
            <label className="form-label mb-2">標題</label>
            <input
              type="text"
              value={component.title || ''}
              onChange={(e) => onUpdate('title', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              placeholder="我們的服務"
            />
          </div>
          <div>
            <label className="form-label mb-2">卡片內容</label>
            <div className="space-y-4">
              {(component.cards || []).map((card, index) => (
                <div key={index} className="border rounded-lg p-4 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">卡片 {index + 1}</span>
                    <button
                      onClick={() => removeFromArray('cards', index)}
                      className="btn-text text-red-600 hover:bg-red-50 p-1 rounded transition-colors"
                    >
                      <TrashIcon className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div>
                    <label className="form-label text-xs mb-1">圖片</label>
                    <FileUpload
                      value={card.image || ''}
                      onChange={(value) => updateArray('cards', index, { ...card, image: value })}
                      accept="image/*"
                      placeholder="上傳卡片圖片"
                    />
                  </div>
                  
                  <div>
                    <label className="form-label text-xs mb-1">標題</label>
                    <input
                      type="text"
                      value={card.title || ''}
                      onChange={(e) => updateArray('cards', index, { ...card, title: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                      placeholder="卡片標題"
                    />
                  </div>
                  
                  <div>
                    <label className="form-label text-xs mb-1">描述</label>
                    <textarea
                      value={card.description || ''}
                      onChange={(e) => updateArray('cards', index, { ...card, description: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                      rows="2"
                      placeholder="卡片描述"
                    />
                  </div>
                </div>
              ))}
              <button
                onClick={() => addToArray('cards', { 
                  image: 'https://via.placeholder.com/300x200', 
                  title: '新卡片', 
                  description: '卡片描述內容' 
                })}
                className="btn-text w-full px-3 py-2 border-2 border-dashed border-gray-300 rounded-md text-sm text-gray-600 hover:border-blue-400 hover:text-blue-600 transition-colors"
              >
                <PlusIcon className="w-4 h-4 inline mr-1" />
                添加卡片
              </button>
            </div>
          </div>
        </>
      )}

      {/* Call to Action 屬性 */}
      {component.type === 'call-to-action' && (
        <>
          <div>
            <label className="form-label mb-2">主標題</label>
            <input
              type="text"
              value={component.title || ''}
              onChange={(e) => onUpdate('title', e.target.value)}
              className="form-input w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              placeholder="主標題"
            />
          </div>
          <div>
            <label className="form-label mb-2">描述</label>
            <textarea
              value={component.description || ''}
              onChange={(e) => onUpdate('description', e.target.value)}
              className="form-input w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              rows="3"
              placeholder="描述文字"
            />
          </div>
          <div>
            <label className="form-label mb-2">按鈕文字</label>
            <input
              type="text"
              value={component.buttonText || ''}
              onChange={(e) => onUpdate('buttonText', e.target.value)}
              className="form-input w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              placeholder="按鈕文字"
            />
          </div>
          <div>
            <label className="form-label mb-2">按鈕連結</label>
            <input
              type="url"
              value={component.buttonUrl || ''}
              onChange={(e) => onUpdate('buttonUrl', e.target.value)}
              className="form-input w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              placeholder="https://example.com"
            />
          </div>
          <div>
            <label className="form-label mb-2">背景顏色</label>
            <input
              type="color"
              value={component.styles?.backgroundColor || '#1F2937'}
              onChange={(e) => onUpdate('styles.backgroundColor', e.target.value)}
              className="w-full h-10 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="form-label mb-2">文字顏色</label>
            <input
              type="color"
              value={component.styles?.textColor || '#FFFFFF'}
              onChange={(e) => onUpdate('styles.textColor', e.target.value)}
              className="w-full h-10 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="form-label mb-2">按鈕顏色</label>
            <input
              type="color"
              value={component.styles?.buttonColor || '#3B82F6'}
              onChange={(e) => onUpdate('styles.buttonColor', e.target.value)}
              className="w-full h-10 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="form-label mb-2">按鈕文字顏色</label>
            <input
              type="color"
              value={component.styles?.buttonTextColor || '#FFFFFF'}
              onChange={(e) => onUpdate('styles.buttonTextColor', e.target.value)}
              className="w-full h-10 border border-gray-300 rounded-md"
            />
          </div>
        </>
      )}

      {/* 可以繼續添加更多元件的屬性編輯... */}

    </div>
  )
}

function getComponentTypeName(type) {
  const typeNames = {
    'heading': '標題',
    'paragraph': '段落',
    'button': '按鈕',
    'image': '圖片',
    'hero-banner': 'Hero 橫幅',
    'price-card': '價格卡片',
    'testimonial': '客戶見證',
    'feature-grid': '功能網格',
    'call-to-action': '行動呼籲',
    'three-column-grid': '三欄式網格'
  }
  return typeNames[type] || type
}

export default FloatingSidebar
