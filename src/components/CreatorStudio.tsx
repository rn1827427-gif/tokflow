import React, { useState } from 'react';
import { UploadCloud, Sparkles, Wand2, Music, Tag, FileText, CheckCircle, Brain } from 'lucide-react';

interface CreatorStudioProps {
  onAddUploadedVideo: (videoData: {
    title: string;
    category: 'Tech' | 'Dance' | 'Food' | 'Travel';
    musicName: string;
    caption: string;
  }) => void;
}

export default function CreatorStudio({ onAddUploadedVideo }: CreatorStudioProps) {
  const [videoTitle, setVideoTitle] = useState('');
  const [category, setCategory] = useState<'Tech' | 'Dance' | 'Food' | 'Travel'>('Tech');
  const [transcript, setTranscript] = useState('');
  
  // States for dynamic upload progress
  const [isUploading, setIsUploading] = useState(false);
  const [uploadPercent, setUploadPercent] = useState(0);

  // States for AI dynamic extraction
  const [isAILoading, setIsAILoading] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<{
    caption: string;
    hashtags: string[];
    musicSuggestion: string;
    recommendationTip: string;
    fallback?: boolean;
  } | null>(null);

  // Handle running the Express backend Copilot (Gemini API)
  const handleGenerateAICopilot = async () => {
    if (!videoTitle) {
      alert("Please specify a draft title or video description first!");
      return;
    }

    setIsAILoading(true);
    setAiSuggestions(null);

    try {
      const response = await fetch("/api/generate-copilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: videoTitle,
          category: category,
          mockTranscript: transcript
        })
      });

      const data = await response.json();
      if (data) {
        setAiSuggestions({
          caption: data.caption || "",
          hashtags: data.hashtags || [],
          musicSuggestion: data.musicSuggestion || "",
          recommendationTip: data.recommendationTip || "",
          fallback: data.fallback
        });
      }
    } catch (err) {
      console.error("Failed to query AI copilot:", err);
      // Fallback
      setAiSuggestions({
        caption: `✨ Viral preview hooks: ${videoTitle}! Let us know what you think below!`,
        hashtags: [category.toLowerCase(), 'trending', 'codetok'],
        musicSuggestion: "Fast Phonk Synthwave Mix",
        recommendationTip: "To unleash full Gemini automated scripting, ensure your API key resides under Secrets.",
        fallback: true
      });
    } finally {
      setIsAILoading(false);
    }
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!videoTitle.trim()) return;

    setIsUploading(true);
    setUploadPercent(10);

    // Simulate standard mobile uploading stages
    const timer = setInterval(() => {
      setUploadPercent((old) => {
        if (old >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onAddUploadedVideo({
              title: videoTitle,
              category: category,
              musicName: aiSuggestions?.musicSuggestion || `Original Sound - creatorID`,
              caption: aiSuggestions?.caption || `${videoTitle} #${category.toLowerCase()}`
            });
            
            // Clean out state
            setVideoTitle('');
            setTranscript('');
            setUploadPercent(0);
            setIsUploading(false);
            setAiSuggestions(null);
            alert("Success! Your video was processed, indexed, and published successfully to the vertical feed database.");
          }, 800);
          return 100;
        }
        return old + 30;
      });
    }, 250);
  };

  return (
    <div className="frosted-panel rounded-2xl p-6 text-left text-zinc-100 flex flex-col justify-between h-full space-y-6">
      <div className="space-y-4">
        <div className="flex items-center space-x-2 border-b border-white/10 pb-3">
          <UploadCloud className="text-[#fe2c55] w-5 h-5 animate-pulse" />
          <h3 className="font-bold text-base text-white font-sans tracking-tight">Creator Video Publisher</h3>
        </div>

        <p className="text-xs text-white/60 leading-relaxed font-sans">
          Upload mock short videos directly to the feed index. You can harness our **Gemini-powered Creator Copilot** to write automatic viral descriptions and tags for click traction!
        </p>

        <form onSubmit={handlePublish} className="space-y-4 pt-1">
          {/* Draft Title */}
          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-white/50 uppercase tracking-widest block font-sans">Video Pitch Title</label>
            <input
              type="text"
              placeholder="e.g. Coding a neural network in 3 minutes on my kitchen table"
              value={videoTitle}
              onChange={(e) => setVideoTitle(e.target.value)}
              className="w-full bg-black/40 border border-white/10 rounded-xl px-3.5 py-2 text-xs focus:ring-1 focus:ring-[#fe2c55] focus:outline-hidden text-white"
              required
              id="input-video-title"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Category Select */}
            <div className="space-y-1">
              <label className="text-[11px] font-semibold text-white/50 uppercase tracking-widest block font-sans">Core Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-3.5 py-2 text-xs focus:ring-1 focus:ring-[#fe2c55] focus:outline-hidden text-white"
                id="select-video-category"
              >
                <option value="Tech">💻 Tech / Engineering</option>
                <option value="Dance">💃 Dance & Performance</option>
                <option value="Food">🍝 Food & Cooking</option>
                <option value="Travel">✈️ Travel Vlog</option>
              </select>
            </div>

            {/* Simulated Audio File context */}
            <div className="space-y-1">
              <label className="text-[11px] font-semibold text-white/50 uppercase tracking-widest block font-sans">Speech Transcript (Optional)</label>
              <input
                type="text"
                placeholder="Speech script to analyze..."
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-3.5 py-2 text-xs focus:ring-1 focus:ring-[#fe2c55] focus:outline-hidden text-white"
                id="input-video-transcript"
              />
            </div>
          </div>

          {/* Autocomplete button */}
          <button
            type="button"
            onClick={handleGenerateAICopilot}
            disabled={isAILoading || !videoTitle}
            className="w-full py-2 bg-gradient-to-r from-[#fe2c55] via-purple-600 to-[#25f4ee] hover:opacity-95 font-bold text-xs text-white rounded-xl transition flex items-center justify-center gap-1.5 focus:ring-2 focus:ring-[#fe2c55]/50 disabled:opacity-40 select-none cursor-pointer"
            id="btn-trigger-ai-copilot"
          >
            <Sparkles size={14} className={isAILoading ? "animate-spin" : ""} />
            {isAILoading ? "Invoking Gemini Client..." : "Generate Creative AI Copilot"}
          </button>
        </form>
      </div>

      {/* Rendering results from AI Copilot */}
      {aiSuggestions && (
        <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-3.5 animate-fadeIn">
          <div className="flex items-center justify-between">
            <h4 className="text-[11px] font-bold font-mono tracking-widest text-[#fe2c55] uppercase flex items-center gap-1">
              <Brain size={12} /> Gemini Autoresonance Result
            </h4>
            {aiSuggestions.fallback && (
              <span className="text-[9px] bg-white/10 font-semibold px-1.5 rounded-sm text-white/50 font-sans">Sandbox Preview</span>
            )}
          </div>

          <div className="space-y-2.5 text-xs text-left font-sans">
            <div>
              <span className="text-[9px] text-white/40 font-semibold block uppercase font-mono mb-1">Catchy Hook Caption</span>
              <p className="font-medium text-white/90 bg-black/20 border border-white/10 p-2.5 rounded-xl italic leading-relaxed">
                "{aiSuggestions.caption}"
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-[9px] text-white/40 font-semibold mb-1 block uppercase font-mono">Trending Hashtags</span>
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {aiSuggestions.hashtags.map((tag, i) => (
                    <span key={i} className="text-[10px] bg-[#fe2c55]/10 text-[#fe2c55] font-bold px-2 py-0.5 rounded-full border border-[#fe2c55]/10">
                      #{tag.replace('#', '')}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[9px] text-white/40 font-semibold mb-1 block uppercase font-mono">Suggested Audio Soundtrack</span>
                <span className="text-[10px] bg-[#25f4ee]/15 text-[#25f4ee] px-2 py-0.5 rounded-full border border-[#25f4ee]/20 inline-flex items-center gap-1.5 font-semibold">
                  <Music size={10} /> {aiSuggestions.musicSuggestion}
                </span>
              </div>
            </div>

            <div className="border-t border-white/5 pt-2.5">
              <span className="text-[9px] text-white/40 font-semibold block uppercase font-mono mb-0.5">AI Vector Placement Insight</span>
              <p className="text-[10px] text-white/60">{aiSuggestions.recommendationTip}</p>
            </div>
          </div>
        </div>
      )}

      {/* Uploading states & triggers */}
      <div className="border-t border-white/10 pt-4 font-sans">
        {isUploading ? (
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-white/40 font-semibold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-yellow-400 animate-ping"></span>
                Chunking and uploading content stream to S3 bucket...
              </span>
              <span className="font-mono text-yellow-400 font-bold">{uploadPercent}%</span>
            </div>
            <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-gradient-to-r from-yellow-400 via-[#fe2c55] to-[#25f4ee] h-full transition-all duration-300" 
                style={{ width: `${uploadPercent}%` }}
              />
            </div>
          </div>
        ) : (
          <button
            onClick={handlePublish}
            disabled={!videoTitle}
            className="w-full py-2.5 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-xs rounded-xl transition-all focus:ring-2 focus:ring-white/10 disabled:opacity-30 disabled:pointer-events-none select-none duration-150 cursor-pointer"
            id="btn-publish-final"
          >
            Publish New Video Post
          </button>
        )}
      </div>
    </div>
  );
}
