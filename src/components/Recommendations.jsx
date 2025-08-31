import React, { useState } from 'react'
import { ChevronDown, ChevronUp, Apple, Pill, Stethoscope, Heart } from 'lucide-react'

const Recommendations = ({ data }) => {
  const [expandedSection, setExpandedSection] = useState(null)

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section)
  }

  const nutritionRecommendations = [
    {
      title: "Biotin Supplements",
      description: "Take 2.5-5mg daily to support hair follicle health and keratin production.",
      details: "Biotin deficiency can lead to hair thinning. Supplementation may help strengthen existing hair."
    },
    {
      title: "Protein-Rich Diet",
      description: "Consume 25-30g of protein per meal from eggs, fish, legumes, and lean meats.",
      details: "Hair is primarily made of protein (keratin). Adequate protein intake is essential for hair growth and strength."
    },
    {
      title: "Iron & Zinc",
      description: "Include iron-rich foods (spinach, red meat) and zinc sources (pumpkin seeds, oysters).",
      details: "Iron deficiency is linked to hair loss, while zinc supports hair tissue growth and repair."
    },
    {
      title: "Omega-3 Fatty Acids",
      description: "Consume fatty fish 2-3 times weekly or consider fish oil supplements.",
      details: "Omega-3s reduce inflammation and may promote hair density and shine."
    }
  ]

  const medicationInfo = [
    {
      title: "Minoxidil (Rogaine)",
      description: "FDA-approved topical treatment that can slow hair loss and stimulate regrowth.",
      details: "Available over-the-counter in 2% and 5% concentrations. Results typically seen after 3-6 months of consistent use.",
      warning: "May cause scalp irritation. Consult a healthcare provider before starting."
    },
    {
      title: "Finasteride (Propecia)",
      description: "Prescription oral medication that blocks DHT production.",
      details: "Shown to slow hair loss in 80% of men and promote regrowth in 65%. Requires prescription and monitoring.",
      warning: "Potential side effects include decreased libido. Must be prescribed by a doctor."
    },
    {
      title: "Low-Level Laser Therapy",
      description: "FDA-cleared light therapy devices for at-home treatment.",
      details: "Stimulates hair follicles through photobiomodulation. Treatment requires 20-30 minutes every other day.",
      warning: "Results vary by individual. Not suitable for advanced hair loss."
    }
  ]

  const scalpCareRecommendations = [
    {
      title: "Scalp Massage",
      description: "Perform 5-10 minutes daily using fingertips with gentle circular motions.",
      details: "Increases blood circulation to hair follicles and may promote hair thickness."
    },
    {
      title: "Gentle Shampooing",
      description: "Use sulfate-free shampoos every 2-3 days, avoiding harsh scrubbing.",
      details: "Over-washing can strip natural oils and irritate the scalp, potentially worsening hair loss."
    },
    {
      title: "Stress Management",
      description: "Practice meditation, yoga, or regular exercise to reduce cortisol levels.",
      details: "Chronic stress can accelerate hair loss by affecting the hair growth cycle."
    },
    {
      title: "Sleep Quality",
      description: "Aim for 7-9 hours of quality sleep to support hair regeneration cycles.",
      details: "Hair follicles regenerate during sleep. Poor sleep can disrupt this natural process."
    }
  ]

  const RecommendationCard = ({ icon: Icon, title, items, bgColor, iconColor, warningNote }) => (
    <div className="card overflow-hidden">
      <div className={`${bgColor} p-4 flex items-center space-x-3`}>
        <div className={`p-2 ${iconColor} rounded-lg`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-white">{title}</h3>
          <p className="text-white/90 text-sm">Personalized recommendations based on your analysis</p>
        </div>
      </div>
      
      <div className="p-6 space-y-4">
        {items.map((item, index) => (
          <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
            <button
              onClick={() => toggleSection(`${title}-${index}`)}
              className="w-full p-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <div>
                <h4 className="font-semibold text-gray-900">{item.title}</h4>
                <p className="text-sm text-gray-600 mt-1">{item.description}</p>
              </div>
              {expandedSection === `${title}-${index}` ? 
                <ChevronUp className="h-5 w-5 text-gray-400" /> : 
                <ChevronDown className="h-5 w-5 text-gray-400" />
              }
            </button>
            
            {expandedSection === `${title}-${index}` && (
              <div className="px-4 pb-4 bg-gray-50">
                <p className="text-sm text-gray-700 mb-3">{item.details}</p>
                {item.warning && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded p-3">
                    <p className="text-sm text-yellow-800">
                      <strong>⚠️ Important:</strong> {item.warning}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
        
        {warningNote && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mt-4">
            <p className="text-sm text-red-800">
              <strong>Medical Disclaimer:</strong> {warningNote}
            </p>
          </div>
        )}
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Personalized Recommendations</h2>
        <p className="text-lg text-gray-600">
          Based on your Stage {data.norwoodStage.stage} classification and {data.hairLossPercentage}% hair loss analysis
        </p>
      </div>

      <div className="grid gap-6">
        <RecommendationCard
          icon={Apple}
          title="Nutrition & Supplements"
          items={nutritionRecommendations}
          bgColor="bg-gradient-to-r from-green-500 to-green-600"
          iconColor="bg-green-700"
        />

        <RecommendationCard
          icon={Pill}
          title="Treatment Options"
          items={medicationInfo}
          bgColor="bg-gradient-to-r from-blue-500 to-blue-600"
          iconColor="bg-blue-700"
          warningNote="The information provided is for educational purposes only and is not intended as medical advice. Always consult with a qualified healthcare professional before starting any treatment regimen."
        />

        <RecommendationCard
          icon={Heart}
          title="Scalp Care & Lifestyle"
          items={scalpCareRecommendations}
          bgColor="bg-gradient-to-r from-purple-500 to-purple-600"
          iconColor="bg-purple-700"
        />
      </div>

      {/* Action Steps */}
      <div className="card p-6 bg-gradient-to-r from-gray-50 to-gray-100">
        <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
          <Stethoscope className="h-6 w-6 mr-3 text-gray-600" />
          Next Steps
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <h4 className="font-semibold text-gray-800">Immediate Actions (This Week)</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Start daily scalp massage routine</li>
              <li>• Begin biotin supplementation</li>
              <li>• Switch to sulfate-free shampoo</li>
              <li>• Schedule dermatologist consultation</li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="font-semibold text-gray-800">Long-term Plan (1-3 Months)</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Monitor progress with monthly photos</li>
              <li>• Consider FDA-approved treatments</li>
              <li>• Maintain consistent nutrition plan</li>
              <li>• Track lifestyle factor improvements</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Recommendations