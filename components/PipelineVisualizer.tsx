import React from 'react';
import { Search, FileText, Video, Upload, ArrowRight } from 'lucide-react';
import { PipelineStep } from '../types';

const steps: PipelineStep[] = [
  { id: 1, title: 'Research Agent', description: 'Scrapes viral trends from Google/YouTube', icon: 'search', agentRole: 'Analyst' },
  { id: 2, title: 'Script Agent', description: 'Generates 8s punchy script via Gemini', icon: 'file', agentRole: 'Copywriter' },
  { id: 3, title: 'Video Agent', description: 'Creates 8s clip via Veo 3 API', icon: 'video', agentRole: 'Creator' },
  { id: 4, title: 'YouTube Agent', description: 'Uploads Shorts via Data API v3', icon: 'upload', agentRole: 'Manager' },
];

const PipelineVisualizer: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'search': return <Search className="w-6 h-6 text-blue-400" />;
      case 'file': return <FileText className="w-6 h-6 text-purple-400" />;
      case 'video': return <Video className="w-6 h-6 text-pink-400" />;
      case 'upload': return <Upload className="w-6 h-6 text-red-400" />;
      default: return <Search />;
    }
  };

  return (
    <div className="w-full py-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
        {/* Connecting Line (Desktop only) */}
        <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-slate-700 -z-10 transform -translate-y-1/2" />

        {steps.map((step, index) => (
          <div key={step.id} className="relative flex flex-col items-center text-center group">
            <div className="w-16 h-16 rounded-full bg-slate-800 border-2 border-slate-600 flex items-center justify-center shadow-lg z-10 transition-transform transform group-hover:scale-110 group-hover:border-indigo-500">
              {getIcon(step.icon)}
            </div>
            <div className="mt-4 bg-slate-800/80 p-4 rounded-lg border border-slate-700 w-full min-h-[120px] backdrop-blur-sm">
              <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-1">{step.agentRole}</div>
              <h3 className="font-semibold text-white mb-1">{step.title}</h3>
              <p className="text-xs text-slate-400">{step.description}</p>
            </div>
            {index < steps.length - 1 && (
              <div className="md:hidden my-2 text-slate-600">
                <ArrowRight />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PipelineVisualizer;
