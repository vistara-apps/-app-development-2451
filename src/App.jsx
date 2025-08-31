import React, { useState } from 'react'
import Header from './components/Header'
import UploadSection from './components/UploadSection'
import AnalysisResults from './components/AnalysisResults'
import Recommendations from './components/Recommendations'
import Footer from './components/Footer'

function App() {
  const [currentStep, setCurrentStep] = useState('upload') // upload, analyzing, results
  const [analysisData, setAnalysisData] = useState(null)
  const [uploadedImage, setUploadedImage] = useState(null)

  const handleImageUpload = (imageFile, imageUrl) => {
    setUploadedImage({ file: imageFile, url: imageUrl })
    setCurrentStep('analyzing')
    
    // Simulate AI analysis with realistic delay
    setTimeout(() => {
      const mockAnalysis = generateMockAnalysis()
      setAnalysisData(mockAnalysis)
      setCurrentStep('results')
    }, 3000)
  }

  const generateMockAnalysis = () => {
    // Generate realistic mock data
    const hairLossPercentage = Math.floor(Math.random() * 60) + 10 // 10-70%
    const norwoodStages = [
      { stage: 'I', description: 'No significant hair loss' },
      { stage: 'II', description: 'Slight recession at temples' },
      { stage: 'III', description: 'Deep recession at temples' },
      { stage: 'IV', description: 'Crown thinning begins' },
      { stage: 'V', description: 'Crown and temples merge' },
      { stage: 'VI', description: 'Extensive crown loss' },
      { stage: 'VII', description: 'Severe hair loss pattern' }
    ]
    
    let stageIndex
    if (hairLossPercentage < 15) stageIndex = 0
    else if (hairLossPercentage < 25) stageIndex = 1
    else if (hairLossPercentage < 35) stageIndex = 2
    else if (hairLossPercentage < 45) stageIndex = 3
    else if (hairLossPercentage < 55) stageIndex = 4
    else if (hairLossPercentage < 65) stageIndex = 5
    else stageIndex = 6

    return {
      hairLossPercentage,
      norwoodStage: norwoodStages[stageIndex],
      confidence: Math.floor(Math.random() * 15) + 85, // 85-100%
      analysisDate: new Date().toLocaleDateString()
    }
  }

  const handleStartOver = () => {
    setCurrentStep('upload')
    setAnalysisData(null)
    setUploadedImage(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {currentStep === 'upload' && (
          <UploadSection onImageUpload={handleImageUpload} />
        )}
        
        {currentStep === 'analyzing' && (
          <div className="text-center py-16">
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-2 border-primary-500 mb-4"></div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Analyzing Your Image</h2>
            <p className="text-gray-600">Our AI is processing your photo to determine hair loss patterns...</p>
          </div>
        )}
        
        {currentStep === 'results' && analysisData && (
          <>
            <AnalysisResults 
              data={analysisData} 
              image={uploadedImage}
              onStartOver={handleStartOver}
            />
            <Recommendations data={analysisData} />
          </>
        )}
      </main>
      
      <Footer />
    </div>
  )
}

export default App