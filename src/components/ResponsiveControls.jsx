import React from 'react'
import { motion } from 'framer-motion'
import { ComputerDesktopIcon, DevicePhoneMobileIcon } from '@heroicons/react/24/outline'
import useEditorStore from '../store/editorStore'

const ResponsiveControls = () => {
  const { viewportSize, setViewportSize } = useEditorStore()

  const viewports = [
    { 
      id: 'desktop', 
      name: '桌面', 
      icon: ComputerDesktopIcon, 
      width: '100%',
      maxWidth: '768px' 
    },
    { 
      id: 'mobile', 
      name: '手機', 
      icon: DevicePhoneMobileIcon, 
      width: '375px',
      maxWidth: '375px' 
    }
  ]

  return (
    <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
      {viewports.map((viewport) => {
        const Icon = viewport.icon
        const isActive = viewportSize === viewport.id
        
        return (
          <motion.button
            key={viewport.id}
            onClick={() => setViewportSize(viewport.id)}
            className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all ${
              isActive
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Icon className="w-4 h-4" />
            <span className="hidden sm:inline">{viewport.name}</span>
          </motion.button>
        )
      })}
    </div>
  )
}

export default ResponsiveControls
