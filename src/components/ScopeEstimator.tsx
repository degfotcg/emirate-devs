import React, { useState } from 'react';
import { ESTIMATOR_FEATURES } from '../data/portfolioData';
import { Sparkles, Calculator, CheckCircle2, ArrowRight, Clock, DollarSign, Zap } from 'lucide-react';

interface ScopeEstimatorProps {
  onApplyScopeToInquiry: (scope: {
    estimatedCost: number;
    estimatedHours: number;
    selectedFeatureNames: string[];
  }) => void;
}

export const ScopeEstimator: React.FC<ScopeEstimatorProps> = ({ onApplyScopeToInquiry }) => {
  const [selectedFeatureIds, setSelectedFeatureIds] = useState<string[]>([
    'f-auth', 'f-api', 'f-admin'
  ]);

  const toggleFeature = (id: string) => {
    if (selectedFeatureIds.includes(id)) {
      setSelectedFeatureIds(selectedFeatureIds.filter(fId => fId !== id));
    } else {
      setSelectedFeatureIds([...selectedFeatureIds, id]);
    }
  };

  const selectedFeatures = ESTIMATOR_FEATURES.filter(f => selectedFeatureIds.includes(f.id));
  
  const totalCost = selectedFeatures.reduce((acc, curr) => acc + curr.estimatedCost, 0);
  const totalHours = selectedFeatures.reduce((acc, curr) => acc + curr.estimatedHours, 0);
  const estimatedWeeks = Math.ceil(totalHours / 25);

  const handleApply = () => {
    onApplyScopeToInquiry({
      estimatedCost: totalCost,
      estimatedHours: totalHours,
      selectedFeatureNames: selectedFeatures.map(f => f.name),
    });
  };

  return (
    <section id="estimator" className="py-24 bg-slate-950 text-slate-100 relative border-t border-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-400 mb-3">
            <Calculator className="w-3.5 h-3.5" />
            Interactive Scope & Budget Calculator
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Estimate Project Budget & Timeline
          </h2>
          <p className="mt-2 text-slate-400 text-sm">
            Select the technical modules required for your application to get an instant scope estimate.
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Feature Options Checklist */}
          <div className="lg:col-span-7 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
              Select Desired Application Capabilities
            </h3>
            <div className="space-y-2.5">
              {ESTIMATOR_FEATURES.map((feature) => {
                const isSelected = selectedFeatureIds.includes(feature.id);
                return (
                  <div
                    key={feature.id}
                    onClick={() => toggleFeature(feature.id)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all duration-200 flex items-center justify-between ${
                      isSelected
                        ? 'bg-blue-600/15 border-blue-500 text-white shadow-lg shadow-blue-500/10'
                        : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                        isSelected ? 'bg-blue-600 border-blue-500 text-white' : 'border-slate-700 bg-slate-950'
                      }`}>
                        {isSelected && <CheckCircle2 className="w-4 h-4" />}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white">{feature.name}</h4>
                        <p className="text-xs text-slate-400">{feature.description}</p>
                      </div>
                    </div>

                    <div className="text-right font-mono text-xs shrink-0 ml-4">
                      <div className="text-emerald-400 font-bold">+${feature.estimatedCost.toLocaleString()}</div>
                      <div className="text-slate-500 text-[10px]">~{feature.estimatedHours} hrs</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Estimate Breakdown Summary Card */}
          <div className="lg:col-span-5 sticky top-28">
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-6">
              
              <div className="pb-4 border-b border-slate-800 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-white text-base">Estimated Scope Summary</h3>
                  <p className="text-xs text-slate-400 font-mono">{selectedFeatures.length} Feature Modules Selected</p>
                </div>
                <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  <Zap className="w-5 h-5" />
                </div>
              </div>

              {/* Metrics */}
              <div className="space-y-4">
                
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                      <DollarSign className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs text-slate-400 block font-mono">Estimated Investment</span>
                      <span className="text-2xl font-extrabold text-emerald-400 font-mono">
                        ${totalCost.toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono">Fixed Milestone</span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs text-slate-400 block font-mono">Estimated Timeline</span>
                      <span className="text-2xl font-extrabold text-cyan-400 font-mono">
                        {estimatedWeeks} {estimatedWeeks === 1 ? 'Week' : 'Weeks'}
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono">~{totalHours} Total Hrs</span>
                </div>

              </div>

              {/* Apply Scope Button */}
              <button
                onClick={handleApply}
                disabled={selectedFeatures.length === 0}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold text-xs shadow-xl shadow-blue-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                Attach Scope to Inquiry Form
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[11px] text-slate-400 text-center leading-relaxed font-mono">
                * Note: Estimates are directional guidelines. Exact pricing is finalized in a formal technical scoping document.
              </p>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
