import React, { useState } from 'react'
import { Upload, File, X } from 'lucide-react'
import Card from './Card'

function DocumentUploader({ 
  onUpload, 
  variant = 'single',
  acceptedTypes = '.pdf,.doc,.docx,.jpg,.png',
  maxSize = 10 * 1024 * 1024 // 10MB
}) {
  const [dragActive, setDragActive] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState([])

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files)
    }
  }

  const handleChange = (e) => {
    e.preventDefault()
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files)
    }
  }

  const handleFiles = (files) => {
    const fileArray = Array.from(files)
    
    // Validate files
    const validFiles = fileArray.filter(file => {
      if (file.size > maxSize) {
        alert(`File ${file.name} is too large. Maximum size is ${maxSize / 1024 / 1024}MB.`)
        return false
      }
      return true
    })

    if (variant === 'single') {
      setSelectedFiles([validFiles[0]].filter(Boolean))
    } else {
      setSelectedFiles(prev => [...prev, ...validFiles])
    }
  }

  const removeFile = (index) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index))
  }

  const handleUpload = () => {
    if (selectedFiles.length === 0) return

    selectedFiles.forEach(file => {
      // Simulate file upload
      const mockDocument = {
        documentId: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        fileName: file.name,
        documentType: getDocumentType(file.name),
        uploadedAt: new Date().toISOString().split('T')[0],
        fileUrl: URL.createObjectURL(file)
      }
      onUpload(mockDocument)
    })

    setSelectedFiles([])
  }

  const getDocumentType = (fileName) => {
    const extension = fileName.split('.').pop().toLowerCase()
    const typeMap = {
      'pdf': 'Bill of Lading',
      'doc': 'Invoice',
      'docx': 'Invoice',
      'jpg': 'Photo',
      'jpeg': 'Photo',
      'png': 'Photo'
    }
    return typeMap[extension] || 'Document'
  }

  return (
    <Card className="p-lg">
      <div
        className={`
          border-2 border-dashed rounded-lg p-8 text-center transition-colors
          ${dragActive 
            ? 'border-primary bg-blue-50' 
            : 'border-border hover:border-gray-400'
          }
        `}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <Upload className="h-12 w-12 text-text-secondary mx-auto mb-4" />
        <h3 className="text-lg font-medium text-text-primary mb-2">
          Upload Documents
        </h3>
        <p className="text-text-secondary mb-4">
          Drag and drop files here, or click to select
        </p>
        <input
          type="file"
          multiple={variant === 'multi'}
          accept={acceptedTypes}
          onChange={handleChange}
          className="hidden"
          id="file-upload"
        />
        <label
          htmlFor="file-upload"
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary hover:bg-blue-700 cursor-pointer"
        >
          Select Files
        </label>
        <p className="text-xs text-text-secondary mt-2">
          Supported: PDF, DOC, DOCX, JPG, PNG (max {maxSize / 1024 / 1024}MB)
        </p>
      </div>

      {selectedFiles.length > 0 && (
        <div className="mt-4">
          <h4 className="text-sm font-medium text-text-primary mb-2">Selected Files:</h4>
          <div className="space-y-2">
            {selectedFiles.map((file, index) => (
              <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                <div className="flex items-center space-x-2">
                  <File className="h-4 w-4 text-text-secondary" />
                  <span className="text-sm text-text-primary">{file.name}</span>
                  <span className="text-xs text-text-secondary">
                    ({(file.size / 1024 / 1024).toFixed(2)} MB)
                  </span>
                </div>
                <button
                  onClick={() => removeFile(index)}
                  className="text-red-500 hover:text-red-700"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
          <button
            onClick={handleUpload}
            className="mt-3 w-full bg-accent hover:bg-green-600 text-white font-medium py-2 px-4 rounded-md transition-colors"
          >
            Upload {selectedFiles.length} File{selectedFiles.length > 1 ? 's' : ''}
          </button>
        </div>
      )}
    </Card>
  )
}

export default DocumentUploader