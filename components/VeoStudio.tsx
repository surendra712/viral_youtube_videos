import React, { useState } from 'react';
import { VideoGenerationState } from '../types';
import { generateVeoVideo } from '../services/gemini';
import { Video, Loader2, AlertCircle, PlayCircle } from 'lucide-react';

const VeoStudio: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('A futuristic robot dancing in neon rain, cyberpunk style, cinematic lighting, 4k');
  const [state, setState] = useState<VideoGenerationState>({
    isGenerating: false,
    progressMessage: '',
    videoUrl: null,
    error: null,
  });

  const handleGenerate = async () => {
    if (!prompt) return;

    setState({
      isGenerating: true,
      progressMessage: 'Initializing Veo 3 session...',
      videoUrl: null,
      error: null,
    });

    try {
      setState(prev => ({ ...prev, progressMessage: 'Veo is dreaming up your video (this may take a minute)...' }));
      
      const url = await generateVeoVideo(prompt);
      
      setState({
        isGenerating: false,
        progressMessage: '',
        videoUrl: url,
        error: null,
      });
    } catch (err: any) {
      let errorMessage = "An error occurred during generation.";
      if (err.message && err.message.includes("Requested entity was not found")) {
        errorMessage = "API Key issue. Please verify you selected a valid project/key.";
      } else if (err.message) {
        errorMessage = err.message;
      }
      
      setState({
        isGenerating: false,
        progressMessage: '',
        videoUrl: null,
        error: errorMessage,
      });
    }
  };

  const openKeySelector = async () => {
      try {
          // @ts-ignore
          if(window.aistudio && window.aistudio.openSelectKey) {
               // @ts-ignore
              await window.aistudio.openSelectKey();
          } else {
              alert("Key selector not available in this environment.");
          }
      } catch(e) {
          console.error(e);
      }
  };

  return (
    <div className="max-w-4xl mx-auto bg-slate-900 rounded-xl border border-slate-700 overflow-hidden">
      <div className="p-6 border-b border-slate-800 flex justify-between items-center">
        <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Video className="w-5 h-5 text-pink-500" />
            Veo Studio Preview
            </h2>
            <p className="text-sm text-slate-400 mt-1">
            Test the "Step 3" agent capability. Generate an 8-second clip using <strong>veo-3.1-fast-generate-preview</strong>.
            </p>
        </div>
        <button 
            onClick={openKeySelector}
            className="text-xs text-indigo-400 hover:text-indigo-300 underline"
        >
            Manage API Key
        </button>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Controls */}
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Video Prompt
            </label>
            <textarea
              className="w-full h-32 bg-slate-800 border border-slate-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none resize-none"
              placeholder="Describe the viral video you want to create..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              disabled={state.isGenerating}
            />
            <p className="text-xs text-slate-500 mt-2">
              Tip: Be descriptive about lighting, style, and movement.
            </p>
          </div>

          <button
            onClick={handleGenerate}
            disabled={state.isGenerating || !prompt}
            className={`w-full py-3 px-4 rounded-lg font-medium flex items-center justify-center gap-2 transition-all ${
              state.isGenerating
                ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-pink-600 to-purple-600 text-white hover:shadow-lg hover:from-pink-500 hover:to-purple-500'
            }`}
          >
            {state.isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <PlayCircle className="w-5 h-5" />
                Generate Video
              </>
            )}
          </button>
          
          {state.error && (
            <div className="p-3 bg-red-900/30 border border-red-800 rounded-lg flex items-start gap-2 text-red-200 text-sm">
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <p>{state.error}</p>
            </div>
          )}
          
          <div className="bg-blue-900/20 border border-blue-800/50 p-4 rounded-lg">
            <p className="text-xs text-blue-200">
              <strong>Note:</strong> This uses the Veo model which requires a paid project in Google Cloud. 
              If generation fails with "Entity not found", click "Manage API Key" to select a valid project.
            </p>
            <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noreferrer" className="text-xs text-blue-400 underline mt-1 block">
                Read Billing Docs
            </a>
          </div>
        </div>

        {/* Right: Preview */}
        <div className="bg-black rounded-xl border border-slate-800 flex items-center justify-center relative aspect-[9/16] lg:aspect-auto lg:h-full min-h-[400px]">
          {state.videoUrl ? (
            <video
              src={state.videoUrl}
              controls
              autoPlay
              loop
              className="w-full h-full object-contain rounded-xl"
            />
          ) : (
            <div className="text-center p-6">
              {state.isGenerating ? (
                <div className="flex flex-col items-center animate-pulse">
                  <div className="w-16 h-16 rounded-full bg-slate-800 mb-4 flex items-center justify-center">
                    <Video className="w-8 h-8 text-slate-600" />
                  </div>
                  <p className="text-slate-300 font-medium animate-bounce">{state.progressMessage}</p>
                  <p className="text-slate-500 text-sm mt-2">This usually takes about 30-60 seconds.</p>
                </div>
              ) : (
                <div className="flex flex-col items-center opacity-50">
                  <Video className="w-16 h-16 text-slate-600 mb-4" />
                  <p className="text-slate-400">Video preview will appear here</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VeoStudio;
