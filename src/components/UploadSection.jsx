import React, { useState, useRef } from 'react'
import { Upload, Camera, AlertCircle, CheckCircle } from 'lucide-react'

const UploadSection = ({ onImageUpload }) => {
  const [dragOver, setDragOver] = useState(false)
  const [error, setError] = useState('')
  const fileInputRef = useRef()

  const validateFile = (file) => {
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
    const maxSize = 10 * 1024 * 1024 // 10MB

    if (!validTypes.includes(file.type)) {
      return 'Please upload a valid image file (JPEG, PNG, or WebP)'
    }

    if (file.size > maxSize) {
      return 'File size must be less than 10MB'
    }

    return null
  }

  const handleFileSelection = (file) => {
    const validationError = validateFile(file)
    if (validationError) {
      setError(validationError)
      return
    }

    setError('')
    const imageUrl = URL.createObjectURL(file)
    onImageUpload(file, imageUrl)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    
    const files = Array.from(e.dataTransfer.files)
    if (files.length > 0) {
      handleFileSelection(files[0])
    }
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    setDragOver(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setDragOver(false)
  }

  const handleFileInput = (e) => {
    const file = e.target.files[0]
    if (file) {
      handleFileSelection(file)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Instructions */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Upload Your Photo for Analysis
        </h2>
        <p className="text-lg text-gray-600 mb-6">
          Upload a clear photo of your head to analyze hair loss patterns and get personalized recommendations.
        </p>
        
        {/* Photo Guidelines */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-blue-900 mb-2">For Best Results:</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Use good lighting and a clear, high-resolution image</li>
            <li>• Ensure your entire head is visible in the photo</li>
            <li>• Avoid hats, headwear, or anything covering your hair</li>
            <li>• Take the photo from a front or top-down angle</li>
          </ul>
        </div>
      </div>

      {/* Upload Area */}
      <div
        className={`card p-8 text-center transition-all duration-200 cursor-pointer ${
          dragOver ? 'border-primary-500 bg-primary-50' : 'border-gray-300 hover:border-primary-400'
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileInput}
          className="hidden"
        />
        
        <div className="mb-4">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
            <Upload className="h-8 w-8 text-primary-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Drop your photo here or click to browse
          </h3>
          <p className="text-gray-600 mb-4">
            Supports JPEG, PNG, and WebP files up to 10MB
          </p>
        </div>

        <div className="flex justify-center space-x-4">
          <button className="btn-primary flex items-center space-x-2">
            <Upload className="h-4 w-4" />
            <span>Choose File</span>
          </button>
          <button 
            className="btn-secondary flex items-center space-x-2"
            onClick={(e) => {
              e.stopPropagation()
              // In a real app, this would open camera
              alert('Camera feature would be implemented with navigator.mediaDevices.getUserMedia()')
            }}
          >
            <Camera className="h-4 w-4" />
            <span>Take Photo</span>
          </button>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-2">
          <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
          <span className="text-red-700">{error}</span>
        </div>
      )}

      {/* Privacy Notice */}
      <div className="mt-8 p-4 bg-gray-50 rounded-lg">
        <div className="flex items-start space-x-2">
          <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-gray-700">
            <strong>Privacy Protection:</strong> Your photos are processed securely and are not stored on our servers. 
            All analysis is performed in real-time and data is automatically deleted after processing.
          </div>
        </div>
      </div>

      {/* Medical Disclaimer */}
      <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <div className="flex items-start space-x-2">
          <AlertCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-gray-700">
            <strong>Medical Disclaimer:</strong> This tool provides informational analysis only and is not a substitute 
            for professional medical advice. Please consult with a healthcare provider or dermatologist for proper diagnosis and treatment.
          </div>
        </div>
      </div>
    </div>
  )
}

export default UploadSection