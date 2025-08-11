import React from 'react'
import { motion } from 'framer-motion'

const SimpleTextEditor = ({ 
  value, 
  onChange, 
  placeholder = '輸入文字...', 
  className = '',
  styles = {},
  multiline = false
}) => {
  const Component = multiline ? 'textarea' : 'input'
  
  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <Component
        type={!multiline ? 'text' : undefined}
        value={value || ''}
        onChange={(e) => onChange && onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all ${className}`}
        style={{
          fontSize: styles.fontSize || '16px',
          color: styles.color || '#000000',
          lineHeight: styles.lineHeight || 'normal',
          ...styles
        }}
        rows={multiline ? 3 : undefined}
      />
    </motion.div>
  )
}

export default SimpleTextEditor



