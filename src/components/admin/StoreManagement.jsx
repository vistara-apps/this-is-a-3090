import React, { useState } from 'react'
import { Upload, MapPin, Check } from 'lucide-react'

export default function StoreManagement() {
  const [uploadStep, setUploadStep] = useState(1)
  const [floorPlan, setFloorPlan] = useState(null)

  const handleFileUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      setFloorPlan(URL.createObjectURL(file))
      setUploadStep(2)
    }
  }

  const steps = [
    { id: 1, title: 'Upload Floor Plan', completed: uploadStep > 1 },
    { id: 2, title: 'Map Aisles', completed: uploadStep > 2 },
    { id: 3, title: 'Import Products', completed: uploadStep > 3 },
    { id: 4, title: 'Go Live', completed: uploadStep > 4 },
  ]

  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-text mb-2">Store Setup Wizard</h1>
        <p className="text-textMuted">Configure your store layout and product catalog</p>
      </div>

      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center space-x-4">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                step.completed 
                  ? 'bg-success text-white' 
                  : uploadStep === step.id
                    ? 'bg-primary text-white'
                    : 'bg-surfaceAlt text-textMuted'
              }`}>
                {step.completed ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <span className="text-sm font-medium">{step.id}</span>
                )}
              </div>
              <span className={`ml-2 text-sm ${
                uploadStep >= step.id ? 'text-text' : 'text-textMuted'
              }`}>
                {step.title}
              </span>
              {index < steps.length - 1 && (
                <div className={`w-12 h-px mx-4 ${
                  uploadStep > step.id ? 'bg-success' : 'bg-border'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="card p-6">
        {uploadStep === 1 && (
          <div>
            <h3 className="text-xl font-medium text-text mb-4">Upload Store Floor Plan</h3>
            <div className="border-2 border-dashed border-border rounded-lg p-12 text-center">
              <Upload className="h-12 w-12 text-textMuted mx-auto mb-4" />
              <h4 className="text-lg font-medium text-text mb-2">Upload floor plan image</h4>
              <p className="text-textMuted mb-4">Drag and drop or click to browse (JPG, PNG)</p>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
                id="floor-plan-upload"
              />
              <label
                htmlFor="floor-plan-upload"
                className="btn-primary px-6 py-3 cursor-pointer inline-block"
              >
                Choose File
              </label>
            </div>
          </div>
        )}

        {uploadStep === 2 && floorPlan && (
          <div>
            <h3 className="text-xl font-medium text-text mb-4">Map Store Aisles</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <div className="relative bg-surfaceAlt rounded-lg overflow-hidden">
                  <img src={floorPlan} alt="Floor plan" className="w-full h-80 object-cover" />
                  <div className="absolute inset-0 bg-primary/20">
                    {/* Simulated aisle overlays */}
                    <div className="absolute top-4 left-4 bg-primary text-white px-2 py-1 rounded text-xs">
                      Aisle 1
                    </div>
                    <div className="absolute top-4 right-4 bg-primary text-white px-2 py-1 rounded text-xs">
                      Aisle 2
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-text mb-3">Detected Aisles</h4>
                <div className="space-y-2">
                  {[1, 2, 3, 4, 5].map(aisle => (
                    <div key={aisle} className="flex items-center justify-between p-3 bg-surfaceAlt rounded-md">
                      <span>Aisle {aisle}</span>
                      <input 
                        type="text" 
                        placeholder="e.g., Produce, Dairy"
                        className="px-2 py-1 text-sm border border-border rounded"
                      />
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => setUploadStep(3)}
                  className="btn-primary w-full mt-4 py-2"
                >
                  Continue to Products
                </button>
              </div>
            </div>
          </div>
        )}

        {uploadStep === 3 && (
          <div>
            <h3 className="text-xl font-medium text-text mb-4">Import Product Catalog</h3>
            <div className="space-y-4">
              <div className="border border-border rounded-lg p-4">
                <h4 className="font-medium text-text mb-2">CSV Upload</h4>
                <p className="text-sm text-textMuted mb-3">
                  Upload your product catalog with columns: SKU, Name, Category, Aisle, Section
                </p>
                <input type="file" accept=".csv" className="mb-3" />
                <div className="text-sm text-success">
                  ✓ 347 products successfully imported and mapped
                </div>
              </div>
              
              <div className="bg-success/10 border border-success/20 rounded-lg p-4">
                <h4 className="font-medium text-success mb-2">Auto-mapping Results</h4>
                <ul className="text-sm space-y-1">
                  <li>✓ 312 products automatically mapped to aisles</li>
                  <li>✓ 35 products require manual placement</li>
                  <li>• Review and adjust placements below</li>
                </ul>
              </div>

              <button
                onClick={() => setUploadStep(4)}
                className="btn-primary px-6 py-2"
              >
                Review & Go Live
              </button>
            </div>
          </div>
        )}

        {uploadStep === 4 && (
          <div className="text-center">
            <div className="mb-6">
              <Check className="h-16 w-16 text-success mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-text mb-2">Store Setup Complete!</h3>
              <p className="text-textMuted">Your store is now live and available to customers</p>
            </div>
            
            <div className="grid grid-cols-3 gap-4 mb-6 text-center">
              <div className="p-4 bg-surfaceAlt rounded-lg">
                <div className="text-2xl font-bold text-text">347</div>
                <div className="text-sm text-textMuted">Products Mapped</div>
              </div>
              <div className="p-4 bg-surfaceAlt rounded-lg">
                <div className="text-2xl font-bold text-text">12</div>
                <div className="text-sm text-textMuted">Aisles Configured</div>
              </div>
              <div className="p-4 bg-surfaceAlt rounded-lg">
                <div className="text-2xl font-bold text-text">98%</div>
                <div className="text-sm text-textMuted">Auto-mapping Success</div>
              </div>
            </div>

            <button className="btn-primary px-8 py-3">
              View Analytics Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  )
}