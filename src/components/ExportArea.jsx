import React from 'react'
import useEditorStore from '../store/editorStore'

const ExportArea = () => {
  const { components } = useEditorStore()

  const exportAsHTML = () => {
    // 找到純內容區域，排除編輯器 UI
    const contentElement = document.getElementById('export-content')
    if (!contentElement) return

    // 獲取純內容的 HTML
    const contentHTML = contentElement.innerHTML

    // 生成完整的 HTML 結構
    const htmlContent = `
<!DOCTYPE html>
<html lang="zh-TW">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mosaic UI 編輯器 - 匯出頁面</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        body {
            margin: 0;
            font-family: 'Inter', 'PingFang TC', 'Microsoft JhengHei', '微軟正黑體', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
        }
        .text-display { font-weight: 600; letter-spacing: -0.025em; font-feature-settings: 'cv02', 'cv03', 'cv04', 'cv11'; }
        .text-heading { font-weight: 500; letter-spacing: -0.025em; font-feature-settings: 'cv02', 'cv03', 'cv04', 'cv11'; }
        .text-body { line-height: 1.625; font-feature-settings: 'cv02', 'cv03', 'cv04', 'cv11'; }
        .text-caption { font-size: 0.875rem; line-height: 1.25; font-feature-settings: 'cv02', 'cv03', 'cv04', 'cv11'; }
        .btn-text { font-weight: 500; letter-spacing: 0.025em; font-feature-settings: 'cv02', 'cv03', 'cv04', 'cv11'; }
        .card-title { font-weight: 600; letter-spacing: -0.025em; color: #111827; }
        .card-description { color: #6b7280; line-height: 1.625; font-feature-settings: 'cv02', 'cv03', 'cv04', 'cv11'; }
        .line-clamp-2 { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; }
    </style>
</head>
<body class="bg-gray-100">
    <div class="min-h-screen p-8 flex justify-center">
        <div class="w-full max-w-[768px] bg-white rounded-lg shadow-lg p-8 space-y-4">
            ${contentHTML}
        </div>
    </div>
</body>
</html>`

    // 下載 HTML 檔案
    const blob = new Blob([htmlContent], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'mosaic-ui-export.html'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }



  return (
    <button
      onClick={exportAsHTML}
      className="btn-text px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm font-medium shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
      disabled={components.length === 0}
      title="匯出為靜態 HTML 文件"
    >
      📤 匯出 HTML
    </button>
  )
}

export default ExportArea

