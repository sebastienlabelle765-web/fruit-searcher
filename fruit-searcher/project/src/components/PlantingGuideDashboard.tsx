import React, { useState } from 'react';
import { ArrowLeft, Sprout, CheckCircle, Circle, Clock, AlertCircle, Play, Image as ImageIcon, Lightbulb } from 'lucide-react';
import { Fruit } from '../types/fruit';

interface PlantingGuideDashboardProps {
  fruit: Fruit;
  onBack: () => void;
}

export const PlantingGuideDashboard: React.FC<PlantingGuideDashboardProps> = ({ fruit, onBack }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  if (!fruit.plantingGuide) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <Sprout className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Guide Not Available</h3>
          <p className="text-gray-600 mb-6">Planting guide for {fruit.name} is coming soon.</p>
          <button
            onClick={onBack}
            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const { plantingGuide } = fruit;
  const step = plantingGuide.steps[currentStep];

  const toggleStepCompletion = (stepNumber: number) => {
    setCompletedSteps(prev =>
      prev.includes(stepNumber)
        ? prev.filter(s => s !== stepNumber)
        : [...prev, stepNumber]
    );
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'Moderate':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Challenging':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <div className="bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-green-800 rounded-lg transition-colors"
            >
              <ArrowLeft className="h-6 w-6" />
            </button>
            <div className="flex-1">
              <h1 className="text-3xl font-bold">{fruit.name} Planting Guide</h1>
              <p className="text-green-100 mt-1">{fruit.scientificName}</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className={`px-4 py-2 rounded-lg border-2 ${getDifficultyColor(plantingGuide.difficulty)}`}>
                {plantingGuide.difficulty}
              </div>
              <div className="text-right">
                <div className="text-sm text-green-100">Time to Harvest</div>
                <div className="font-bold">{plantingGuide.timeToHarvest}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
                <Sprout className="h-6 w-6 text-green-600" />
                <span>Progress</span>
              </h2>

              <div className="mb-6">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Steps Completed</span>
                  <span className="font-semibold">{completedSteps.length} / {plantingGuide.steps.length}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${(completedSteps.length / plantingGuide.steps.length) * 100}%` }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                {plantingGuide.steps.map((s, index) => (
                  <button
                    key={s.stepNumber}
                    onClick={() => setCurrentStep(index)}
                    className={`w-full text-left p-3 rounded-lg transition-all duration-200 ${
                      currentStep === index
                        ? 'bg-green-100 border-2 border-green-500'
                        : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleStepCompletion(s.stepNumber);
                        }}
                        className="flex-shrink-0"
                      >
                        {completedSteps.includes(s.stepNumber) ? (
                          <CheckCircle className="h-5 w-5 text-green-600" />
                        ) : (
                          <Circle className="h-5 w-5 text-gray-400" />
                        )}
                      </button>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-gray-900 truncate">
                          {s.stepNumber}. {s.title}
                        </div>
                        {s.duration && (
                          <div className="text-xs text-gray-500 flex items-center space-x-1 mt-1">
                            <Clock className="h-3 w-3" />
                            <span>{s.duration}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-2xl font-bold">Step {step.stepNumber}</h2>
                  <span className="text-green-100 text-sm">
                    {currentStep + 1} of {plantingGuide.steps.length}
                  </span>
                </div>
                <h3 className="text-xl">{step.title}</h3>
              </div>

              <div className="p-6">
                {step.image && (
                  <div className="mb-6 rounded-xl overflow-hidden shadow-md">
                    <img
                      src={step.image}
                      alt={step.title}
                      className="w-full h-64 object-cover"
                    />
                  </div>
                )}

                {step.videoUrl && (
                  <div className="mb-6 rounded-xl overflow-hidden shadow-md bg-gray-100 aspect-video flex items-center justify-center">
                    <a
                      href={step.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-3 text-green-600 hover:text-green-700 font-semibold"
                    >
                      <Play className="h-12 w-12" />
                      <span>Watch Video Tutorial</span>
                    </a>
                  </div>
                )}

                <div className="prose max-w-none mb-6">
                  <p className="text-gray-700 text-lg leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {step.tips.length > 0 && (
                  <div className="bg-blue-50 border-l-4 border-blue-500 rounded-r-lg p-5 mb-6">
                    <div className="flex items-start space-x-3">
                      <Lightbulb className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Helpful Tips</h4>
                        <ul className="space-y-2">
                          {step.tips.map((tip, index) => (
                            <li key={index} className="text-gray-700 text-sm flex items-start space-x-2">
                              <span className="text-blue-600 font-bold">•</span>
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                {step.duration && (
                  <div className="bg-yellow-50 border-l-4 border-yellow-500 rounded-r-lg p-4 mb-6">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-5 w-5 text-yellow-600" />
                      <span className="font-semibold text-gray-900">Duration:</span>
                      <span className="text-gray-700">{step.duration}</span>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                  <button
                    onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                    disabled={currentStep === 0}
                    className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Previous Step
                  </button>

                  {currentStep < plantingGuide.steps.length - 1 ? (
                    <button
                      onClick={() => setCurrentStep(currentStep + 1)}
                      className="px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg font-semibold hover:from-green-600 hover:to-green-700 transition-all duration-300"
                    >
                      Next Step
                    </button>
                  ) : (
                    <button
                      onClick={onBack}
                      className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-blue-700 transition-all duration-300"
                    >
                      Complete Guide
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
