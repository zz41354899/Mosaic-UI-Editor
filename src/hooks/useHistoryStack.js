import { useCallback, useEffect } from 'react'
import useEditorStore from '../store/editorStore'

const MAX_HISTORY_SIZE = 100

export const useHistoryStack = () => {
  const { 
    historyStack, 
    historyIndex, 
    components,
    setHistoryStack,
    setHistoryIndex,
    setComponents,
    selectedComponentId
  } = useEditorStore()

  // 添加狀態到歷史記錄
  const pushToHistory = useCallback((newComponents) => {
    const newStack = historyStack.slice(0, historyIndex + 1)
    newStack.push({
      components: JSON.parse(JSON.stringify(newComponents)),
      selectedComponentId,
      timestamp: Date.now()
    })

    // 限制歷史記錄大小
    if (newStack.length > MAX_HISTORY_SIZE) {
      newStack.shift()
    } else {
      setHistoryIndex(historyIndex + 1)
    }

    setHistoryStack(newStack)
  }, [historyStack, historyIndex, selectedComponentId, setHistoryStack, setHistoryIndex])

  // 撤銷操作
  const undo = useCallback(() => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1
      const historyState = historyStack[newIndex]
      
      setComponents(historyState.components)
      setHistoryIndex(newIndex)
      
      return true
    }
    return false
  }, [historyIndex, historyStack, setComponents, setHistoryIndex])

  // 重做操作
  const redo = useCallback(() => {
    if (historyIndex < historyStack.length - 1) {
      const newIndex = historyIndex + 1
      const historyState = historyStack[newIndex]
      
      setComponents(historyState.components)
      setHistoryIndex(newIndex)
      
      return true
    }
    return false
  }, [historyIndex, historyStack, setComponents, setHistoryIndex])

  // 初始化歷史記錄
  const initializeHistory = useCallback((initialComponents) => {
    if (historyStack.length === 0) {
      setHistoryStack([{
        components: JSON.parse(JSON.stringify(initialComponents)),
        selectedComponentId: null,
        timestamp: Date.now()
      }])
      setHistoryIndex(0)
    }
  }, [historyStack.length, setHistoryStack, setHistoryIndex])

  // 鍵盤快捷鍵處理
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.ctrlKey || event.metaKey) {
        if (event.key === 'z' && !event.shiftKey) {
          event.preventDefault()
          undo()
        } else if ((event.key === 'z' && event.shiftKey) || event.key === 'y') {
          event.preventDefault()
          redo()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [undo, redo])

  // 監聽 components 變化並自動保存到歷史記錄
  useEffect(() => {
    if (components.length > 0 && historyStack.length > 0) {
      const currentState = historyStack[historyIndex]
      const componentsChanged = JSON.stringify(currentState.components) !== JSON.stringify(components)
      
      if (componentsChanged) {
        // 延遲保存，避免頻繁操作
        const timer = setTimeout(() => {
          pushToHistory(components)
        }, 500)
        
        return () => clearTimeout(timer)
      }
    }
  }, [components, historyStack, historyIndex, pushToHistory])

  return {
    undo,
    redo,
    pushToHistory,
    initializeHistory,
    canUndo: historyIndex > 0,
    canRedo: historyIndex < historyStack.length - 1,
    historySize: historyStack.length
  }
}



