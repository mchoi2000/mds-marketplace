import React, { useState, useEffect, useCallback } from 'react';
import { Uploader } from './components/Uploader';
import { Button } from './components/Button';
import { LoadingScreen } from './components/LoadingScreen';
import { generateVeoVideo, checkApiKey, promptApiKeySelection } from './services/geminiService';
import { VeoConfig, AppState, GeneratedVideo } from './types';
import { DEFAULT_PROMPT } from './constants';

const App: React.FC = () => {
  const [apiKeyReady, setApiKeyReady] = useState<boolean>(false);
  const [config, setConfig] = useState<VeoConfig>({
    prompt: DEFAULT_PROMPT,
    imageBase64: '',
    imageMimeType: '',
    aspectRatio: '16:9',
  });
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [videoResult, setVideoResult] = useState<GeneratedVideo | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const verifyKey = async () => {
      const ready = await checkApiKey();
      setApiKeyReady(ready);
    };
    verifyKey();
  }, []);

  const handleKeySelection = async () => {
    try {
      await promptApiKeySelection();
      // Assume success after dialog interaction, or retry logic handled by user
      setApiKeyReady(true);
    } catch (e) {
      console.error("Failed to select key", e);
    }
  };

  const handleGenerate = async () => {
    if (!config.imageBase64) return;
    
    // Safety check for API Key before starting expensive operation
    // Re-verify strictly before call if needed, but state should suffice for UI
    if (!apiKeyReady) {
        await handleKeySelection();
        return; 
    }

    setAppState(AppState.GENERATING);
    setError(null);

    try {
      const video = await generateVeoVideo(config);
      setVideoResult(video);
      setAppState(AppState.COMPLETE);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to generate video. Please try again.");
      setAppState(AppState.ERROR);
    }
  };

  const reset = () => {
    setAppState(AppState.IDLE);
    setVideoResult(null);
  };

  if (!apiKeyReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4 relative overflow-hidden">
         {/* Ethereal Background Elements - Pastel Palette */}
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-gradient-to-r from-purple-100/50 to-indigo-50/40 blur-[120px] rounded-full animate-drift" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-gradient-to-l from-rose-100/40 to-pink-50/40 blur-[100px] rounded-full animate-drift" style={{ animationDelay: '-5s' }} />
        <div className="absolute top-[30%] right-[20%] w-[30%] h-[30%] bg-emerald-50/30 blur-[80px] rounded-full animate-float" style={{ animationDelay: '-2s' }} />

        <div className="max-w-md w-full text-center relative z-10 p-10 bg-white/60 backdrop-blur-xl rounded-3xl border border-white/50 shadow-[0_20px_40px_rgba(0,0,0,0.05)]">
          <h1 className="text-3xl font-serif text-slate-800 mb-4">Lumina Veo</h1>
          <p className="text-slate-500 font-light mb-8 leading-relaxed">
            Create ethereal, cinematic videos from your images using Google's Veo model. 
            Access requires a valid API key.
          </p>
          <div className="space-y-4">
            <Button onClick={handleKeySelection} className="w-full">
              Connect API Key
            </Button>
            <p className="text-xs text-slate-400">
               <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="hover:text-slate-600 underline underline-offset-2">
                 Billing Information
               </a>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-purple-100 relative overflow-hidden">
      {/* Background Ambience - Expanded Pastel Palette */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Base Light */}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.9),transparent_70%)]" />
        
        {/* Lavender Orb */}
        <div className="absolute top-[-10%] left-[10%] w-[600px] h-[600px] bg-purple-100/40 blur-[100px] rounded-full mix-blend-multiply animate-float" />
        
        {/* Mint Orb */}
        <div className="absolute top-[20%] right-[15%] w-[500px] h-[500px] bg-emerald-50/40 blur-[120px] rounded-full mix-blend-multiply animate-drift" style={{ animationDelay: '1s' }} />
        
        {/* Blush Pink Orb */}
        <div className="absolute bottom-[5%] right-[5%] w-[550px] h-[550px] bg-rose-100/40 blur-[120px] rounded-full mix-blend-multiply animate-float" style={{ animationDelay: '2s' }} />
        
        {/* Soft Gold Orb */}
        <div className="absolute bottom-[20%] left-[5%] w-[400px] h-[400px] bg-amber-50/30 blur-[100px] rounded-full mix-blend-multiply animate-drift" style={{ animationDelay: '3s' }} />
      </div>

      <header className="fixed top-0 left-0 right-0 z-40 px-6 py-6 flex items-center justify-between bg-white/50 backdrop-blur-md border-b border-white/20">
         <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-slate-900 rounded-full shadow-[0_0_10px_rgba(71,85,105,0.2)]" />
            <span className="font-serif text-lg tracking-tight text-slate-900">Lumina Veo</span>
         </div>
         {appState === AppState.COMPLETE && (
           <Button variant="secondary" onClick={reset} className="!py-2 !px-4 !text-xs">
             New Project
           </Button>
         )}
      </header>

      <main className="relative z-10 pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        
        {appState === AppState.IDLE || appState === AppState.GENERATING || appState === AppState.ERROR ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Config */}
            <div className="lg:col-span-5 space-y-8 animate-[fadeIn_0.8s_ease-out]">
               <div className="space-y-2">
                 <h2 className="text-3xl font-serif text-slate-900">Configure</h2>
                 <p className="text-slate-500 font-light">Customize your video generation parameters.</p>
               </div>

               <div className="space-y-6">
                 <div className="space-y-2">
                   <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Aspect Ratio</label>
                   <div className="grid grid-cols-2 gap-3">
                     {(['16:9', '9:16'] as const).map((ratio) => (
                       <button
                         key={ratio}
                         onClick={() => setConfig(prev => ({ ...prev, aspectRatio: ratio }))}
                         className={`
                           relative group overflow-hidden rounded-2xl p-4 text-center border transition-all duration-300
                           ${config.aspectRatio === ratio 
                             ? 'bg-slate-900 text-white border-slate-900 shadow-lg' 
                             : 'bg-white/40 text-slate-600 border-slate-200 hover:border-slate-300'
                           }
                         `}
                       >
                         <span className="relative z-10 text-sm font-medium">{ratio}</span>
                         {ratio === '16:9' ? (
                            <div className={`absolute inset-x-4 bottom-3 h-2 rounded-sm border ${config.aspectRatio === ratio ? 'border-white/30 bg-white/10' : 'border-slate-300 bg-slate-100'} mx-auto w-12`} />
                         ) : (
                            <div className={`absolute inset-y-3 right-4 w-2 rounded-sm border ${config.aspectRatio === ratio ? 'border-white/30 bg-white/10' : 'border-slate-300 bg-slate-100'} my-auto h-8`} />
                         )}
                       </button>
                     ))}
                   </div>
                 </div>

                 <div className="space-y-2">
                   <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Prompt</label>
                   <textarea
                     className="w-full bg-white/40 backdrop-blur-sm border border-slate-200 rounded-2xl p-4 text-sm text-slate-700 placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-purple-100 resize-none h-48 transition-all duration-300 hover:bg-white/60 leading-relaxed scrollbar-thin scrollbar-thumb-slate-200"
                     placeholder="Describe the motion..."
                     value={config.prompt}
                     onChange={(e) => setConfig(prev => ({ ...prev, prompt: e.target.value }))}
                   />
                 </div>

                 {error && (
                    <div className="p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm">
                      {error}
                    </div>
                 )}

                 <Button 
                    className="w-full py-4 text-base shadow-xl shadow-slate-200/50" 
                    onClick={handleGenerate}
                    disabled={!config.imageBase64}
                    isLoading={appState === AppState.GENERATING}
                 >
                    Generate Video
                 </Button>
               </div>
            </div>

            {/* Right Column: Preview / Upload */}
            <div className="lg:col-span-7 animate-[fadeIn_1s_ease-out]">
               <div className="relative">
                  {appState === AppState.GENERATING && <LoadingScreen />}
                  <Uploader 
                    onFileSelect={(base64, mimeType) => setConfig(prev => ({ ...prev, imageBase64: base64, imageMimeType: mimeType }))}
                    selectedImage={config.imageBase64 || null}
                  />
                  
                  {!config.imageBase64 && (
                     <div className="absolute -bottom-8 right-0 text-slate-400 text-xs font-light italic opacity-60">
                       * Supported formats: PNG, JPEG
                     </div>
                  )}
               </div>
               
               <div className="mt-8 flex gap-8 justify-center opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                  {/* Decorative "Brand" elements */}
                  <div className="h-px w-16 bg-slate-300 self-center" />
                  <span className="font-serif italic text-slate-400">Veo 3.1 Preview</span>
                  <div className="h-px w-16 bg-slate-300 self-center" />
               </div>
            </div>

          </div>
        ) : (
          /* Result View */
          <div className="max-w-4xl mx-auto animate-[scaleIn_0.8s_cubic-bezier(0.16,1,0.3,1)]">
             <div className="bg-white rounded-3xl overflow-hidden shadow-[0_40px_80px_-10px_rgba(0,0,0,0.1)] border border-slate-100">
                {videoResult && (
                  <div className={`relative w-full bg-black ${config.aspectRatio === '9:16' ? 'aspect-[9/16] max-h-[80vh] mx-auto' : 'aspect-[16/9]'}`}>
                     <video 
                       src={videoResult.uri} 
                       controls 
                       autoPlay 
                       loop 
                       className="w-full h-full object-contain"
                     />
                  </div>
                )}
                <div className="p-8 flex items-center justify-between bg-white/80 backdrop-blur-md">
                   <div>
                      <h3 className="text-xl font-serif text-slate-900">Creation Complete</h3>
                      <p className="text-sm text-slate-500 font-light mt-1">Generated with Veo 3.1 Fast</p>
                   </div>
                   <div className="flex gap-4">
                      <Button variant="secondary" onClick={() => {
                        if (videoResult) {
                           const a = document.createElement('a');
                           a.href = videoResult.uri;
                           a.download = `lumina-veo-${Date.now()}.mp4`;
                           a.click();
                        }
                      }}>
                        Download
                      </Button>
                      <Button onClick={reset}>
                        Create Another
                      </Button>
                   </div>
                </div>
             </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;