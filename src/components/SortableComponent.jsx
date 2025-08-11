import React, { useRef } from 'react'
import { useDrag, useDrop } from 'react-dnd'
import { motion, AnimatePresence } from 'framer-motion'
import useEditorStore from '../store/editorStore'
import RenderableComponent from './RenderableComponent'

const SortableComponent = ({ component, index, moveComponent, isExportMode = false }) => {
  const ref = useRef(null)
  const { 
    setSelectedComponent, 
    selectedComponentId, 
    isPreviewMode,
    deleteComponent 
  } = useEditorStore()

  // 拖曳功能 - 讓元件可以被拖曳
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'sort-component',
    item: { 
      id: component.id, 
      index,
      type: 'sort-component'
    },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }), [component.id, index])

  // 放置功能 - 讓元件可以接受其他元件拖曳到此位置
  const [{ isOver, canDrop }, drop] = useDrop(() => ({
    accept: 'sort-component',
    hover: (draggedItem, monitor) => {
      if (!ref.current) return
      
      const dragIndex = draggedItem.index
      const hoverIndex = index

      // 不要替換自己
      if (dragIndex === hoverIndex) return

      // 確定矩形邊界
      const hoverBoundingRect = ref.current?.getBoundingClientRect()
      
      // 獲取垂直中點
      const hoverMiddleY = (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2
      
      // 確定滑鼠位置
      const clientOffset = monitor.getClientOffset()
      
      // 獲取相對於 hover 目標頂部的像素
      const hoverClientY = clientOffset.y - hoverBoundingRect.top

      // 只在滑鼠越過一半高度時執行移動
      // 向下拖曳時，只有當滑鼠在下半部時才移動
      if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) {
        return
      }

      // 向上拖曳時，只有當滑鼠在上半部時才移動
      if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) {
        return
      }

      // 執行移動
      moveComponent(dragIndex, hoverIndex)
      
      // 更新拖曳項目的索引
      draggedItem.index = hoverIndex
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
      canDrop: monitor.canDrop(),
    }),
  }), [index, moveComponent])

  // 組合 drag 和 drop refs
  drag(drop(ref))

  const handleClick = () => {
    if (!isPreviewMode && !isExportMode) {
      setSelectedComponent(component.id)
    }
  }

  const handleDelete = (e) => {
    e.stopPropagation()
    deleteComponent(component.id)
  }

  // 匯出模式下直接渲染純內容
  if (isExportMode) {
    return (
      <div>
        <RenderableComponent 
          component={component} 
          index={index}
          isPreview={true}
        />
      </div>
    )
  }

  return (
    <motion.div
      ref={ref}
      layout={isPreviewMode}
      initial={isPreviewMode ? { opacity: 0, scale: 0.8 } : { opacity: 1, scale: 1 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={isPreviewMode ? { opacity: 0, scale: 0.8 } : { opacity: 1, scale: 1 }}
      transition={isPreviewMode ? { duration: 0.3 } : { duration: 0 }}
      className={`relative group ${
        !isPreviewMode ? 'cursor-pointer' : ''
      } ${
        selectedComponentId === component.id && !isPreviewMode
          ? 'ring-2 ring-blue-500 ring-opacity-50 shadow-lg'
          : ''
      } ${
        isDragging ? 'opacity-30 rotate-1 scale-95 z-50' : ''
      } ${
        isOver && canDrop && !isDragging ? 'ring-2 ring-green-400 ring-opacity-75 bg-green-50' : ''
      }`}
      onClick={handleClick}
      whileHover={!isPreviewMode && !isDragging ? { 
        y: -2,
        boxShadow: "0 8px 25px rgba(0,0,0,0.1)"
      } : isPreviewMode ? {} : {}}
      style={{
        cursor: isDragging ? 'grabbing' : !isPreviewMode ? 'grab' : 'default'
      }}
    >
      {/* 拖曳指示器 */}
      {!isPreviewMode && (
        <motion.div 
          className={`absolute -left-8 top-1/2 -translate-y-1/2 w-6 h-6 rounded-md transition-all flex items-center justify-center cursor-grab drag-handle ${
            isDragging ? 'bg-blue-500 text-white shadow-lg' : 'bg-gray-200 hover:bg-gray-300 text-gray-600'
          }`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          title="拖曳來重新排序"
        >
          <div className="flex flex-col gap-0.5">
            <div className="flex gap-0.5">
              <div className="w-1 h-1 bg-current rounded-full"></div>
              <div className="w-1 h-1 bg-current rounded-full"></div>
            </div>
            <div className="flex gap-0.5">
              <div className="w-1 h-1 bg-current rounded-full"></div>
              <div className="w-1 h-1 bg-current rounded-full"></div>
            </div>
            <div className="flex gap-0.5">
              <div className="w-1 h-1 bg-current rounded-full"></div>
              <div className="w-1 h-1 bg-current rounded-full"></div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Hover 邊框效果 */}
      {!isPreviewMode && (
        <motion.div 
          className="absolute inset-0 border-2 border-transparent group-hover:border-blue-300 rounded pointer-events-none"
          transition={{ duration: 0.2 }}
        />
      )}
      
      <RenderableComponent 
        component={component} 
        index={index}
        isPreview={isPreviewMode}
      />
      
      {/* 刪除按鈕 */}
      <AnimatePresence>
        {!isPreviewMode && selectedComponentId === component.id && (
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            className="absolute top-2 right-2 w-7 h-7 bg-red-500 text-white rounded-full text-sm hover:bg-red-600 transition-colors shadow-lg z-10"
            onClick={handleDelete}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            ×
          </motion.button>
        )}
      </AnimatePresence>

      {/* 拖曳時的放置指示線 */}
      {isOver && canDrop && !isDragging && (
        <motion.div
          className="absolute -top-2 left-0 right-0 h-1 bg-gradient-to-r from-green-400 to-blue-400 rounded-full shadow-lg"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          exit={{ scaleX: 0, opacity: 0 }}
          transition={{ duration: 0.2 }}
        />
      )}
      
      {/* 拖曳時的底部指示線 */}
      {isOver && canDrop && !isDragging && (
        <motion.div
          className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 to-green-400 rounded-full shadow-lg opacity-50"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          exit={{ scaleX: 0 }}
          transition={{ duration: 0.2, delay: 0.1 }}
        />
      )}
    </motion.div>
  )
}

export default SortableComponent
