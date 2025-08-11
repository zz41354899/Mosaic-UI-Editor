import React from 'react'
import { useDrag } from 'react-dnd'
import useEditorStore from '../store/editorStore'

const ComponentPanel = () => {
  const { addComponent } = useEditorStore()

  const components = [
    {
      type: 'heading',
      name: '標題',
      icon: '📝',
      description: '可編輯的標題文字'
    },
    {
      type: 'paragraph',
      name: '段落',
      icon: '📄',
      description: '可編輯的段落文字'
    },
    {
      type: 'button',
      name: '按鈕',
      icon: '🔘',
      description: '可互動的按鈕元件'
    },
    {
      type: 'image',
      name: '圖片',
      icon: '🖼️',
      description: '可上傳的圖片元件'
    }
  ]

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-800 mb-4">元件列表</h3>
      <div className="space-y-2">
        {components.map((component) => (
          <DraggableComponent
            key={component.type}
            component={component}
            onAdd={() => addComponent(component.type)}
          />
        ))}
      </div>
    </div>
  )
}

const DraggableComponent = ({ component, onAdd }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'component',
    item: { type: component.type },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }))

  return (
    <div
      ref={drag}
      className={`p-4 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300 cursor-grab hover:bg-gray-100 hover:border-blue-300 transition-all ${
        isDragging ? 'opacity-50' : ''
      }`}
      onClick={onAdd}
    >
      <div className="flex items-center gap-3">
        <span className="text-2xl">{component.icon}</span>
        <div>
          <h4 className="font-medium text-gray-800">{component.name}</h4>
          <p className="text-sm text-gray-600">{component.description}</p>
        </div>
      </div>
    </div>
  )
}

export default ComponentPanel



