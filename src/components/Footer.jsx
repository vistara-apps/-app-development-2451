import React from 'react'
import { Shield, Heart, Globe } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold mb-4">Hair Loss Analyzer</h3>
            <p className="text-gray-400 text-sm mb-4">
              AI-powered hair loss analysis providing personalized insights and recommendations for your hair health journey.
            </p>
            <div className="flex space-x-2">
              <div className="p-2 bg-gray-800 rounded">
                <Shield className="h-4 w-4" />
              </div>
              <div className="p-2 bg-gray-800 rounded">
                <Heart className="h-4 w-4" />
              </div>
              <div className="p-2 bg-gray-800 rounded">
                <Globe className="h-4 w-4" />
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Our Services</h4>
            <ul className="text-gray-400 text-sm space-y-2">
              <li>Hair Loss Analysis</li>
              <li>Norwood Scale Classification</li>
              <li>Personalized Recommendations</li>
              <li>Progress Tracking</li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="text-gray-400 text-sm space-y-2">
              <li>Hair Loss Guide</li>
              <li>Treatment Options</li>
              <li>Scientific Research</li>
              <li>FAQs</li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">Legal & Privacy</h4>
            <ul className="text-gray-400 text-sm space-y-2">
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
              <li>Medical Disclaimer</li>
              <li>Contact Us</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 Hair Loss Analyzer. All rights reserved.
            </p>
            <div className="text-gray-400 text-sm mt-4 md:mt-0">
              <strong>Medical Disclaimer:</strong> This tool is for informational purposes only. 
              Consult a healthcare professional for medical advice.
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer