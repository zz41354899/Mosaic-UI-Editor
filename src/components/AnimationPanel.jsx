import React from 'react'
import { motion } from 'framer-motion'
import useEditorStore from '../store/editorStore'

const AnimationPanel = ({ component }) => {
  const { updateComponent } = useEditorStore()

  if (!component) return null

  const handleAnimationUpdate = (field, value) => {
    updateComponent(component.id, {
      animation: {
        ...component.animation,
        [field]: value
      }
    })
  }

  const animationTypes = [
    { value: 'fadeIn', label: '淡入' },
    { value: 'slideUp', label: '滑入上' },
    { value: 'slideLeft', label: '滑入左' },
    { value: 'scale', label: '縮放' }
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4 p-4 bg-gray-50 rounded-lg"
    >
      <h4 className="font-medium text-gray-800 mb-3">動畫設定</h4>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          動畫類型
        </label>
        <select
          value={component.animation?.type || 'fadeIn'}
          onChange={(e) => handleAnimationUpdate('type', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
        >
          {animationTypes.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          延遲時間 (秒)
        </label>
        <input
          type="number"
          min="0"
          max="5"
          step="0.1"
          value={component.animation?.delay || 0}
          onChange={(e) => handleAnimationUpdate('delay', parseFloat(e.target.value))}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          動畫時長 (秒)
        </label>
        <input
          type="number"
          min="0.1"
          max="3"
          step="0.1"
          value={component.animation?.duration || 0.6}
          onChange={(e) => handleAnimationUpdate('duration', parseFloat(e.target.value))}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
        />
      </div>
    </motion.div>
  )
}

export default AnimationPanel



