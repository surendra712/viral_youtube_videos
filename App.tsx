import React, { useState } from 'react';
import { AppMode } from './types';
import PipelineVisualizer from './components/PipelineVisualizer';
import PromptBuilder from './components/PromptBuilder';
import VeoStudio from './components/VeoStudio';
import CodeExporter from './components/CodeExporter';
import { Layers, Zap, Video, Code } from 'lucide-react';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.BUILDER);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 pb-20">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-tr from-indigo-600 to-purple-600 p-2 rounded-lg">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">ViralFlow Architect</h1>
          </div>
          
          <nav className="flex bg-slate-800 rounded-lg p-1 overflow-x-auto">
            <button
              onClick={() => setMode(AppMode.BUILDER)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
                mode === AppMode.BUILDER
                  ? 'bg-slate-700 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Layers className="w-4 h-4" />
              Blueprint Builder
            </button>
            <button
              onClick={() => setMode(AppMode.CODE_EXPORT)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
                mode === AppMode.CODE_EXPORT
                  ? 'bg-slate-700 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Code className="w-4 h-4" />
              Python Architect
            </button>
            <button
              onClick={() => setMode(AppMode.VEO_STUDIO)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
                mode === AppMode.VEO_STUDIO
                  ? 'bg-slate-700 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Video className="w-4 h-4" />
              Veo Studio
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-12">
        
        {/* The Workflow Visualization is always visible as context */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Automation Workflow</h2>
            <span className="text-xs font-mono bg-indigo-900/50 text-indigo-300 px-2 py-1 rounded border border-indigo-800/50">
              Multi-Agent System
            </span>
          </div>
          <PipelineVisualizer />
        </section>

        {/* Dynamic Section */}
        <section className="animate-fadeIn">
          {mode === AppMode.BUILDER && (
            <>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-white">n8n Blueprint Builder</h2>
                <p className="text-slate-400 mt-1">
                  Configure your autonomous agents and generate the master prompt to build this workflow in n8n.
                </p>
              </div>
              <PromptBuilder />
            </>
          )}

          {mode === AppMode.CODE_EXPORT && (
            <>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-white">Python Project Architect</h2>
                <p className="text-slate-400 mt-1">
                  Generated source code for the "YouTube Viral Autopilot". Copy these files to your local VS Code environment.
                </p>
              </div>
              <CodeExporter />
            </>
          )}
            
          {mode === AppMode.VEO_STUDIO && (
            <>
               <div className="mb-6">
                <h2 className="text-2xl font-bold text-white">Veo Video Agent Preview</h2>
                <p className="text-slate-400 mt-1">
                  Simulate Step 3 of the workflow. Use Google's Veo 3 model to generate high-quality video clips from text.
                </p>
              </div>
              <VeoStudio />
            </>
          )}
        </section>
      </main>
    </div>
  );
};

export default App;
