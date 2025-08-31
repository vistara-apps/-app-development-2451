import React, { useState, useEffect } from 'react'
import { RotateCcw, Download, Share2, TrendingUp, Award } from 'lucide-react'

const AnalysisResults = ({ data, image, onStartOver }) => {
  const [animatedPercentage, setAnimatedPercentage] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedPercentage(data.hairLossPercentage)
    }, 500)
    return () => clearTimeout(timer)
  }, [data.hairLossPercentage])

  const getSeverityColor = (percentage) => {
    if (percentage < 20) return 'text-green-600'
    if (percentage < 40) return 'text-yellow-600'
    if (percentage < 60) return 'text-orange-600'
    return 'text-red-600'
  }

  const getSeverityBgColor = (percentage) => {
    if (percentage < 20) return 'bg-green-100'
    if (percentage < 40) return 'bg-yellow-100'
    if (percentage < 60) return 'bg-orange-100'
    return 'bg-red-100'
  }

  const getSeverityLabel = (percentage) => {
    if (percentage < 20) return 'Minimal'
    if (percentage < 40) return 'Mild'
    if (percentage < 60) return 'Moderate'
    return 'Advanced'
  }

  return (
    <div className="space-y-6">
      {/* Header with Image */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Analysis Results</h2>
          <div className="flex space-x-2">
            <button className="btn-secondary text-sm">
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </button>
            <button className="btn-secondary text-sm">
              <Download className="h-4 w-4 mr-2" />
              Download
            </button>
            <button onClick={onStartOver} className="btn-secondary text-sm">
              <RotateCcw className="h-4 w-4 mr-2" />
              New Analysis
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Uploaded Image */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-3">Analyzed Image</h3>
            <div className="relative">
              <img 
                src={image.url} 
                alt="Uploaded hair analysis" 
                className="w-full h-64 object-cover rounded-lg border-2 border-gray-200"
              />
              <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded text-xs font-medium">
                ✓ Analyzed
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-800 mb-3">Analysis Summary</h3>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Confidence Level:</span>
                <span className="font-semibold text-gray-900">{data.confidence}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Analysis Date:</span>
                <span className="font-semibold text-gray-900">{data.analysisDate}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Processing Time:</span>
                <span className="font-semibold text-gray-900">2.3 seconds</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Results */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Hair Loss Percentage */}
        <div className="card p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-accent-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-accent-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Hair Loss Percentage</h3>
          </div>
          
          <div className="text-center mb-6">
            <div className={`text-6xl font-bold mb-2 ${getSeverityColor(data.hairLossPercentage)}`}>
              {animatedPercentage}%
            </div>
            <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getSeverityBgColor(data.hairLossPercentage)} ${getSeverityColor(data.hairLossPercentage)}`}>
              {getSeverityLabel(data.hairLossPercentage)} Hair Loss
            </div>
          </div>

          {/* Progress Bar */}
          <div className="progress-bar h-4 mb-4">
            <div 
              className="progress-fill"
              style={{ width: `${animatedPercentage}%` }}
            ></div>
          </div>
          
          <p className="text-sm text-gray-600 text-center">
            Based on analysis of hair density and pattern distribution
          </p>
        </div>

        {/* Norwood Scale */}
        <div className="card p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-primary-100 rounded-lg">
              <Award className="h-6 w-6 text-primary-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Norwood Scale Classification</h3>
          </div>
          
          <div className="text-center mb-6">
            <div className="text-4xl font-bold text-primary-600 mb-2">
              Stage {data.norwoodStage.stage}
            </div>
            <div className="text-gray-700 font-medium mb-3">
              {data.norwoodStage.description}
            </div>
          </div>

          {/* Scale Visualization */}
          <div className="grid grid-cols-7 gap-1 mb-4">
            {['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'].map((stage, index) => (
              <div 
                key={stage}
                className={`text-center py-2 rounded text-xs font-medium ${
                  stage === data.norwoodStage.stage 
                    ? 'bg-primary-500 text-white' 
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {stage}
              </div>
            ))}
          </div>
          
          <p className="text-sm text-gray-600 text-center">
            The Norwood Scale is the standard classification system for male pattern baldness
          </p>
        </div>
      </div>

      {/* Detailed Analysis */}
      <div className="card p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Detailed Analysis</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Crown Area</h4>
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
              <span className="text-sm text-gray-600">Moderate thinning detected</span>
            </div>
            <p className="text-sm text-gray-600">
              Hair density in the crown region shows signs of thinning with visible scalp areas.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Hairline</h4>
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-3 h-3 bg-orange-400 rounded-full"></div>
              <span className="text-sm text-gray-600">Receding pattern visible</span>
            </div>
            <p className="text-sm text-gray-600">
              Temporal recession consistent with typical male pattern baldness progression.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Overall Density</h4>
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-3 h-3 bg-green-400 rounded-full"></div>
              <span className="text-sm text-gray-600">Good density in sides</span>
            </div>
            <p className="text-sm text-gray-600">
              Side and back regions maintain healthy hair density with minimal loss.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AnalysisResults