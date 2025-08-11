import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PlayIcon, DocumentArrowDownIcon, ArrowUturnLeftIcon, ArrowUturnRightIcon, PaintBrushIcon, Bars3Icon } from '@heroicons/react/24/outline'
import useEditorStore from '../store/editorStore'
import { useHistoryStack } from '../hooks/useHistoryStack'
import ResponsiveControls from './ResponsiveControls'
import TemplateLibrary from './TemplateLibrary'
import ExportArea from './ExportArea'

const NavigationBar = () => {
  const [showMobileMenu, setShowMobileMenu] = React.useState(false)
  const { isPreviewMode, setPreviewMode } = useEditorStore()
  const { undo, redo, canUndo, canRedo } = useHistoryStack()

  return (
    <motion.header 
      className="bg-white/95 backdrop-blur-sm border-b border-gray-200/50 px-4 md:px-6 py-3 md:py-4 shadow-sm"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
    >
      <div className="flex items-center justify-between gap-4">
        {/* Logo 區域 */}
        <div className="flex items-center gap-2 md:gap-4">
          <motion.div 
            className="flex items-center gap-2 md:gap-3"
            whileHover={{ scale: 1.02 }}
          >
            <div className="w-7 h-7 md:w-8 md:h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <PaintBrushIcon className="w-4 h-4 md:w-5 md:h-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-display text-lg md:text-xl text-gray-800">Mosaic</h1>
              <p className="text-caption text-gray-500 -mt-1 hidden md:block">UI 編輯器</p>
            </div>
          </motion.div>
          
          {/* 歷史操作按鈕 */}
          <div className="flex items-center gap-1 ml-2 md:ml-4">
            <motion.button
              onClick={undo}
              disabled={!canUndo}
              className={`p-2 rounded-lg transition-colors ${
                canUndo 
                  ? 'hover:bg-gray-100 text-gray-700' 
                  : 'text-gray-300 cursor-not-allowed'
              }`}
              whileHover={canUndo ? { scale: 1.05 } : {}}
              whileTap={canUndo ? { scale: 0.95 } : {}}
            >
              <ArrowUturnLeftIcon className="w-4.5 h-4.5" />
            </motion.button>
            <motion.button
              onClick={redo}
              disabled={!canRedo}
              className={`p-2 rounded-lg transition-colors ${
                canRedo 
                  ? 'hover:bg-gray-100 text-gray-700' 
                  : 'text-gray-300 cursor-not-allowed'
              }`}
              whileHover={canRedo ? { scale: 1.05 } : {}}
              whileTap={canRedo ? { scale: 0.95 } : {}}
            >
              <ArrowUturnRightIcon className="w-4.5 h-4.5" />
            </motion.button>
          </div>
        </div>

        {/* 中間工具區 */}
        <div className="hidden md:flex items-center gap-3 lg:gap-4">
          <ResponsiveControls />
          <TemplateLibrary />
        </div>

        {/* 右側操作區 */}
        <div className="flex items-center gap-2 md:gap-3">
          <motion.button
            className="hidden lg:flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <DocumentArrowDownIcon className="w-4 h-4" />
            <span>儲存</span>
          </motion.button>

          <motion.button
            onClick={() => setPreviewMode(!isPreviewMode)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition-colors text-sm font-medium shadow-sm ${
              isPreviewMode
                ? 'bg-green-500 text-white hover:bg-green-600'
                : 'bg-blue-500 text-white hover:bg-blue-600'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            title={isPreviewMode ? '切換到編輯模式（無動畫）' : '切換到預覽模式（有動畫）'}
          >
            <PlayIcon className="w-4 h-4" />
            <span className="hidden sm:inline">
              {isPreviewMode ? '設計模式' : '預覽模式'}
            </span>
            {isPreviewMode && (
              <span className="hidden md:inline text-xs bg-white bg-opacity-20 px-1 rounded">
                動畫
              </span>
            )}
          </motion.button>

          <div className="hidden sm:block">
            <ExportArea />
          </div>

          {/* 手機版菜單按鈕 */}
          <motion.button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="md:hidden p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Bars3Icon className="w-5 h-5 text-gray-700" />
          </motion.button>
        </div>
      </div>

      {/* 手機版下拉菜單 */}
      <AnimatePresence>
        {showMobileMenu && (
          <motion.div
            className="md:hidden border-t border-gray-200/50 bg-white/95 backdrop-blur-sm"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
          <div className="px-4 py-3 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">工具</span>
            </div>
            
            <div className="flex items-center gap-2">
              <ResponsiveControls />
              <TemplateLibrary />
            </div>
            
            <div className="flex items-center justify-between pt-2 border-t border-gray-200">
              <ExportArea />
              <motion.button
                className="flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <DocumentArrowDownIcon className="w-4 h-4" />
                儲存
              </motion.button>
            </div>
          </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

export default NavigationBar
