import React from 'react'
import { DndProvider } from 'react-dnd'
import { HTML5Backend } from 'react-dnd-html5-backend'
import { motion } from 'framer-motion'
import useEditorStore from './store/editorStore'
import NavigationBar from './components/NavigationBar'
import EditorCanvas from './components/EditorCanvas'
import ComponentDrawer from './components/ComponentDrawer'
import FloatingSidebar from './components/FloatingSidebar'
import { useHistoryStack } from './hooks/useHistoryStack'

function App() {
  const { isPreviewMode } = useEditorStore()
  const { initializeHistory } = useHistoryStack()

  // 初始化歷史記錄
  React.useEffect(() => {
    const { components } = useEditorStore.getState()
    if (components.length > 0) {
      initializeHistory(components)
    }
  }, [initializeHistory])

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col font-sans text-neutral-800">
        {/* 導覽列 */}
        <NavigationBar />

        {/* 主要內容區域 */}
        <motion.div 
          className="flex-1 overflow-hidden relative"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* 編輯畫布 */}
          <EditorCanvas />

          {/* 左側元件抽屜 - 桌面版 */}
          {!isPreviewMode && <ComponentDrawer />}

          {/* 右側浮動屬性面板 - 桌面版 */}
          {!isPreviewMode && <FloatingSidebar />}
        </motion.div>
      </div>
    </DndProvider>
  )
}

export default App
