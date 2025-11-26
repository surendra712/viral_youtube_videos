import React, { useState } from 'react';
import { AgentConfig, GeneratedPrompt } from '../types';
import { generateN8NSystemPrompt } from '../services/gemini';
import { Bot, Copy, Check, Terminal, Settings2, Sparkles } from 'lucide-react';

const PromptBuilder: React.FC = () => {
  const [config, setConfig] = useState<AgentConfig>({
    niche: 'Viral Trends (General)',
    tone: 'High Energy, Fast-paced, Punchy',
    platform: 'YouTube Shorts',
    frequency: 'Daily',
    videoLength: '8 seconds',
  });

  const [generatedPrompt, setGeneratedPrompt] = useState<GeneratedPrompt | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const text = await generateN8NSystemPrompt(config);
      setGeneratedPrompt({
        markdown: text,
        timestamp: Date.now(),
      });
    } catch (error) {
      console.error("Prompt generation failed", error);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (generatedPrompt) {
      navigator.clipboard.writeText(generatedPrompt.markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Config Panel */}
      <div className="lg:col-span-4 space-y-6">
        <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Settings2 className="w-5 h-5 text-indigo-400" />
            Workflow Configuration
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-slate-400 mb-1">Niche / Topic</label>
              <input
                type="text"
                value={config.niche}
                onChange={(e) => setConfig({...config, niche: e.target.value})}
                className="w-full bg-slate-900 border border-slate-600 rounded p-2 text-white focus:border-indigo-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1">Tone</label>
              <input
                type="text"
                value={config.tone}
                onChange={(e) => setConfig({...config, tone: e.target.value})}
                className="w-full bg-slate-900 border border-slate-600 rounded p-2 text-white focus:border-indigo-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1">Platform</label>
              <select
                value={config.platform}
                onChange={(e) => setConfig({...config, platform: e.target.value})}
                className="w-full bg-slate-900 border border-slate-600 rounded p-2 text-white focus:border-indigo-500 outline-none"
              >
                <option>YouTube Shorts</option>
                <option>TikTok</option>
                <option>Instagram Reels</option>
                <option>YouTube Standard</option>
              </select>
            </div>
             <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Video Length</label>
                  <input
                    type="text"
                    value={config.videoLength}
                    onChange={(e) => setConfig({...config, videoLength: e.target.value})}
                    className="w-full bg-slate-900 border border-slate-600 rounded p-2 text-white focus:border-indigo-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Frequency</label>
                  <input
                    type="text"
                    value={config.frequency}
                    onChange={(e) => setConfig({...config, frequency: e.target.value})}
                    className="w-full bg-slate-900 border border-slate-600 rounded p-2 text-white focus:border-indigo-500 outline-none"
                  />
                </div>
             </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full mt-6 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-colors flex justify-center items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"/> : <Sparkles className="w-5 h-5" />}
            Generate n8n Specs
          </button>
        </div>

        <div className="bg-indigo-900/20 border border-indigo-800 p-4 rounded-lg text-sm text-indigo-200">
          <strong>How to use:</strong>
          <ol className="list-decimal list-inside mt-2 space-y-1 text-indigo-300/80">
            <li>Customize your agent parameters above.</li>
            <li>Click "Generate n8n Specs".</li>
            <li>Copy the output prompt.</li>
            <li>Paste it into n8n's AI assistant or ChatGPT to build your workflow JSON.</li>
          </ol>
        </div>
      </div>

      {/* Output Panel */}
      <div className="lg:col-span-8">
        <div className="h-full bg-slate-900 rounded-xl border border-slate-700 flex flex-col overflow-hidden">
          <div className="p-4 bg-slate-800 border-b border-slate-700 flex justify-between items-center">
            <div className="flex items-center gap-2 text-slate-200 font-medium">
              <Terminal className="w-5 h-5 text-emerald-400" />
              Generated Prompt Output
            </div>
            {generatedPrompt && (
              <button
                onClick={copyToClipboard}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-700 hover:bg-slate-600 text-xs text-white transition-colors"
              >
                {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                {copied ? 'Copied!' : 'Copy Prompt'}
              </button>
            )}
          </div>
          
          <div className="flex-1 p-6 overflow-auto font-mono text-sm text-slate-300 leading-relaxed">
             {loading ? (
               <div className="flex flex-col items-center justify-center h-64 text-slate-500 animate-pulse">
                 <Bot className="w-12 h-12 mb-4" />
                 <p>Consulting the automation architect...</p>
               </div>
             ) : generatedPrompt ? (
               <div className="whitespace-pre-wrap">{generatedPrompt.markdown}</div>
             ) : (
               <div className="flex flex-col items-center justify-center h-64 text-slate-600">
                 <Terminal className="w-12 h-12 mb-4 opacity-20" />
                 <p>Ready to generate your viral automation blueprint.</p>
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PromptBuilder;
