import React, { useCallback } from 'react'
import { useDrop } from 'react-dnd'
import { motion, AnimatePresence } from 'framer-motion'
import useEditorStore from '../store/editorStore'
import SortableComponent from './SortableComponent'
import { useHistoryStack } from '../hooks/useHistoryStack'

const EditorCanvas = () => {
  const { 
    components, 
    addComponent, 
    setSelectedComponent, 
    selectedComponentId,
    isPreviewMode,
    viewportSize,
    reorderComponents
  } = useEditorStore()
  
  const { initializeHistory } = useHistoryStack()

  // 移動元件位置的回調函數
  const moveComponent = useCallback((dragIndex, hoverIndex) => {
    console.log('移動元件:', dragIndex, '->', hoverIndex)
    reorderComponents(dragIndex, hoverIndex)
  }, [reorderComponents])

  // 初始化歷史記錄
  React.useEffect(() => {
    if (components.length > 0) {
      initializeHistory(components)
    }
  }, [])

  // 獲取響應式寬度
  const getCanvasWidth = () => {
    switch (viewportSize) {
      case 'mobile': return '375px'
      case 'desktop': 
      default: return '100%'
    }
  }

  const getMaxWidth = () => {
    switch (viewportSize) {
      case 'mobile': return '375px'
      case 'desktop': 
      default: return '768px'
    }
  }

  const [{ isOver, canDrop }, drop] = useDrop(() => ({
    accept: ['component', 'sort-component'],
    drop: (item, monitor) => {
      // 只處理新增元件的拖曳，排序元件的拖曳由 SortableComponent 處理
      if (item.type !== 'sort-component' && monitor.isOver({ shallow: true })) {
        console.log('拖曳新元件到畫布:', item.type)
        addComponent(item.type)
        return { dropped: true }
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver({ shallow: true }),
      canDrop: monitor.canDrop(),
    }),
  }), [addComponent])

  // 調試信息
  React.useEffect(() => {
    console.log('EditorCanvas - isOver:', isOver, 'canDrop:', canDrop)
  }, [isOver, canDrop])

  return (
    <div className="flex-1 overflow-y-auto max-h-screen">
      <div className="min-h-full p-8 flex justify-center relative">
        {/* 網格背景 */}
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '20px 20px'
          }}
        />
        
        <div
          ref={drop}
          className={`relative bg-white rounded-lg shadow-lg p-8 transition-all duration-300 ${
            isOver && !isPreviewMode ? 'ring-2 ring-blue-500 ring-opacity-75 shadow-xl bg-blue-50' : ''
          } ${
            canDrop && !isPreviewMode ? 'border-2 border-dashed border-blue-300' : ''
          }`}
          style={{
            width: getCanvasWidth(),
            maxWidth: getMaxWidth(),
            minHeight: '600px'
          }}
          id="editor-canvas"
        >
        {components.length === 0 ? (
          <div className="flex items-center justify-center h-64 text-gray-400 border-2 border-dashed border-gray-300 rounded-lg">
            <div className="text-center">
              <p className="text-lg mb-2">將元件拖曳到此處開始編輯</p>
              <p className="text-sm mb-3">或點擊左側元件面板中的元件</p>
              <div className="text-xs text-gray-500 space-y-1">
                <p>💡 提示：添加元件後可拖曳左側的 ⋮⋮ 圖示來調整順序</p>
              </div>
            </div>
          </div>
        ) : isPreviewMode ? (
          <AnimatePresence mode="popLayout">
            <div className="space-y-4 pl-8">
              {components.map((component, index) => (
                <SortableComponent
                  key={component.id}
                  component={component}
                  index={index}
                  moveComponent={moveComponent}
                />
              ))}
            </div>
          </AnimatePresence>
        ) : (
          <div className="space-y-4 pl-8">
            {components.map((component, index) => (
              <SortableComponent
                key={component.id}
                component={component}
                index={index}
                moveComponent={moveComponent}
              />
            ))}
          </div>
        )}
        </div>

        {/* 隱藏的匯出專用內容區域 */}
        <div 
          id="export-content" 
          className="absolute -left-[9999px] -top-[9999px] w-[768px] bg-white p-8 space-y-4"
          style={{ visibility: 'hidden', pointerEvents: 'none' }}
        >
          {components.map((component, index) => (
            <SortableComponent
              key={`export-${component.id}`}
              component={component}
              index={index}
              moveComponent={() => {}} // 匯出時不需要移動功能
              isExportMode={true} // 標記為匯出模式
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default EditorCanvas
