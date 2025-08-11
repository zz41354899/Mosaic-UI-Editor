import React, { useRef } from 'react'
import { motion } from 'framer-motion'
import { CloudArrowUpIcon, PhotoIcon } from '@heroicons/react/24/outline'

const FileUpload = ({ value, onChange, accept = "image/*", placeholder = "點擊上傳檔案" }) => {
  const fileInputRef = useRef(null)

  const handleFileSelect = (event) => {
    const file = event.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        onChange(e.target.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="space-y-2">
      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        onChange={handleFileSelect}
        className="hidden"
      />
      
      <motion.button
        type="button"
        onClick={handleClick}
        className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <div className="flex flex-col items-center gap-2">
          <CloudArrowUpIcon className="w-8 h-8 text-gray-400" />
          <span className="text-sm text-gray-600">{placeholder}</span>
        </div>
      </motion.button>

      {value && (
        <div className="relative">
          <img 
            src={value} 
            alt="預覽" 
            className="w-full h-24 object-cover rounded-lg border"
          />
          <button
            onClick={() => onChange('')}
            className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full text-xs hover:bg-red-600 transition-colors"
          >
            ×
          </button>
        </div>
      )}
    </div>
  )
}

export default FileUpload



