import React, { useState, useRef, useEffect } from 'react';
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  Music, 
  UserPlus, 
  UserCheck, 
  VolumeX, 
  Volume2, 
  Send, 
  Check, 
  ArrowLeft,
  Coins,
  Smile
} from 'lucide-react';
import { Video, Comment } from '../types';

interface PhoneSimulatorProps {
  videos: Video[];
  onToggleLike: (id: string) => void;
  onToggleFollow: (id: string | string[]) => void;
  comments: Comment[];
  onAddComment: (videoId: string, text: string) => void;
  onSelectCreator: (creator: string) => void;
  onSendGift: (creator: string, coins: number) => void;
}

export default function PhoneSimulator({
  videos,
  onToggleLike,
  onToggleFollow,
  comments,
  onAddComment,
  onSelectCreator,
  onSendGift
}: PhoneSimulatorProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [showComments, setShowComments] = useState(false);
  const [newCommentText, setNewCommentText] = useState('');
  const [showGiftModal, setShowGiftModal] = useState(false);
  const [giftSuccessMsg, setGiftSuccessMsg] = useState('');
  const [heartAnim, setHeartAnim] = useState<{ x: number; y: number; id: number } | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<{ [key: string]: HTMLVideoElement | null }>({});

  const currentVideo = videos[activeIndex];

  // Auto-play active index, pause rest
  useEffect(() => {
    videos.forEach((vid, idx) => {
      const player = videoRefs.current[vid.id];
      if (player) {
         if (idx === activeIndex) {
          player.currentTime = 0;
          player.play().catch(() => {
            // Un-interactive autoplay blocked - expected default on chrome
          });
        } else {
          player.pause();
        }
      }
    });
  }, [activeIndex, videos]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const height = container.clientHeight;
    const scrollTop = container.scrollTop;
    
    // Calculate page
    const index = Math.round(scrollTop / height);
    if (index !== activeIndex && index >= 0 && index < videos.length) {
      setActiveIndex(index);
    }
  };

  const currentComments = comments.filter(c => c.videoId === currentVideo?.id);

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim() || !currentVideo) return;
    onAddComment(currentVideo.id, newCommentText.trim());
    setNewCommentText('');
  };

  const triggerDoubleTapLike = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.detail === 2 && currentVideo) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      setHeartAnim({ x, y, id: Date.now() });
      if (!currentVideo.isLiked) {
        onToggleLike(currentVideo.id);
      }
      setTimeout(() => setHeartAnim(null), 800);
    }
  };

  const handleSendGift = (coins: number, giftName: string) => {
    if (!currentVideo) return;
    onSendGift(currentVideo.creator, coins);
    setGiftSuccessMsg(`Sent a ${giftName} to @${currentVideo.creator}! (+${coins} Coins)`);
    setTimeout(() => {
      setGiftSuccessMsg('');
      setShowGiftModal(false);
    }, 2000);
  };

  return (
    <div className="relative flex flex-col items-center">
      {/* Phone Case Outer Shell with premium frosted panels */}
      <div className="relative w-[370px] h-[780px] bg-black/60 rounded-[48px] shadow-2xl border-[11px] border-white/5 p-2 overflow-hidden flex flex-col select-none frosted-panel">
        
        {/* Dynamic Notch / Camera */}
        <div className="absolute top-[16px] left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-full z-40 flex items-center justify-between px-4">
          <span className="text-[10px] text-white/80 font-medium">9:41</span>
          <div className="w-2.5 h-2.5 rounded-full bg-white/10 border border-white/5"></div>
          <span className="text-[10px] text-white/40 font-medium tracking-wider">5G</span>
        </div>

        {/* Global Mute Toggle Floating Banner */}
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="absolute top-12 right-6 z-30 bg-white/10 hover:bg-white/20 text-white rounded-full p-2 border border-white/20 backdrop-blur-md transition-all active:scale-90 cursor-pointer"
          id="btn-volume-toggle"
        >
          {isMuted ? <VolumeX size={16} className="text-[#fe2c55]" /> : <Volume2 size={16} className="text-[#25f4ee]" />}
        </button>

        {/* Swipe Feedback indicator */}
        <div className="absolute top-[52px] left-6 z-30 flex items-center space-x-1.5 bg-black/40 rounded-full px-2.5 py-1 backdrop-blur-md border border-white/5">
          <span className="text-[10px] text-white/80 font-mono tracking-wide">
            Video {activeIndex + 1}/{videos.length}
          </span>
          {currentVideo?.recommendationScore && (
            <span className="text-[10px] bg-[#fe2c55]/80 font-bold px-1 rounded-sm text-white">
              AI Match: {currentVideo.recommendationScore}%
            </span>
          )}
        </div>

        {/* Infinite Scroll Vertical Frame */}
        <div 
          ref={containerRef}
          onScroll={handleScroll}
          className="flex-1 w-full h-full overflow-y-scroll snap-y snap-mandatory bg-black rounded-[38px] scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {videos.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-zinc-500 p-6 text-center font-sans">
              <Smile size={48} className="mb-4 text-white/20 animate-pulse" />
              <p className="text-sm font-medium text-white/80">No videos match current AI profile filters.</p>
              <p className="text-xs text-white/40 mt-2">Adjust your Interest sliders to fetch re-ranked recommendation feeds!</p>
            </div>
          ) : (
            videos.map((vid, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div 
                  key={vid.id}
                  onClick={triggerDoubleTapLike}
                  className="relative w-full h-full snap-start snap-always overflow-hidden flex flex-col justify-end bg-zinc-950"
                  style={{ height: '742px' }}
                >
                  {/* Real Video Component with Mute/Loop Controls */}
                  <video
                    ref={el => { videoRefs.current[vid.id] = el; }}
                    src={vid.url}
                    loop
                    muted={isMuted}
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover z-0 cursor-pointer"
                  />

                  {/* Gradient Overlay for Video Texts */}
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-10 pointer-events-none"></div>

                  {/* Double Tap Heart Animation Instance */}
                  {heartAnim && (
                    <div 
                      className="absolute pointer-events-none z-30 text-[#fe2c55] animate-ping"
                      style={{ 
                        left: `${heartAnim.x - 40}px`, 
                        top: `${heartAnim.y - 40}px` 
                      }}
                    >
                      <Heart size={80} fill="currentColor" stroke="none" className="drop-shadow-lg opacity-90 animate-bounce" />
                    </div>
                  )}

                  {/* Sidebar Interactive Actions */}
                  <div className="absolute right-3.5 bottom-28 z-20 flex flex-col items-center space-y-5">
                    
                    {/* Creator Avatar Indicator with Follow toggle */}
                    <div className="relative mb-3">
                      <img 
                        onClick={() => onSelectCreator(vid.creator)}
                        src={vid.creatorAvatar}
                        alt={vid.creator}
                        className="w-11 h-11 rounded-full border border-white/90 bg-white/5 scale-100 hover:scale-105 transition cursor-pointer"
                      />
                      <button 
                        onClick={() => onToggleFollow(vid.creator)}
                        className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-[#fe2c55] hover:bg-rose-400 text-white rounded-full p-0.5 focus:ring-1 focus:ring-white transition cursor-pointer"
                        title={vid.isFollowed ? "Following" : "Follow"}
                        id={`btn-follow-${vid.id}`}
                      >
                        {vid.isFollowed ? (
                          <Check size={10} className="stroke-[3.5]" />
                        ) : (
                          <UserPlus size={10} className="stroke-[3.5]" />
                        )}
                      </button>
                    </div>

                    {/* Like Action */}
                    <button 
                      onClick={() => onToggleLike(vid.id)}
                      className="group flex flex-col items-center focus:outline-hidden cursor-pointer"
                      id={`btn-like-${vid.id}`}
                    >
                      <div className="w-11 h-11 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white backdrop-blur-md transition-all scale-100 hover:bg-white/20 active:scale-90">
                        <Heart 
                          size={22} 
                          fill={vid.isLiked ? "#fe2c55" : "none"} 
                          stroke={vid.isLiked ? "#fe2c55" : "currentColor"} 
                          className={vid.isLiked ? "animate-pulse" : ""}
                        />
                      </div>
                      <span className="text-[11px] text-white font-medium mt-1 font-sans">
                        {vid.likes >= 1000 ? `${(vid.likes / 1000).toFixed(1)}k` : vid.likes}
                      </span>
                    </button>

                    {/* Comments Action */}
                    <button 
                      onClick={() => setShowComments(true)}
                      className="group flex flex-col items-center focus:outline-hidden cursor-pointer"
                      id={`btn-comments-${vid.id}`}
                    >
                      <div className="w-11 h-11 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white backdrop-blur-md transition-all scale-100 hover:bg-white/20 active:scale-95">
                        <MessageCircle size={22} />
                      </div>
                      <span className="text-[11px] text-white font-medium mt-1 font-sans">
                        {vid.commentsCount}
                      </span>
                    </button>

                    {/* Monetization Creator Coins gifting */}
                    <button 
                      onClick={() => setShowGiftModal(true)}
                      className="group flex flex-col items-center focus:outline-hidden cursor-pointer"
                      id={`btn-gift-${vid.id}`}
                    >
                      <div className="w-11 h-11 rounded-full bg-yellow-500/10 hover:bg-yellow-500/20 border border-yellow-500/30 flex items-center justify-center text-yellow-400 backdrop-blur-md transition-all active:scale-95">
                        <Coins size={20} />
                      </div>
                      <span className="text-[10px] text-yellow-300 font-bold mt-1 font-sans">GIFT</span>
                    </button>

                    {/* Share Action */}
                    <button 
                      onClick={() => alert(`Copied video link for @${vid.creator}'s dynamic post!`)}
                      className="group flex flex-col items-center focus:outline-hidden cursor-pointer"
                      id={`btn-share-${vid.id}`}
                    >
                      <div className="w-11 h-11 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white backdrop-blur-md transition-all scale-100 hover:bg-white/20 active:scale-90">
                        <Share2 size={20} />
                      </div>
                      <span className="text-[11px] text-white font-medium mt-1 font-sans">Share</span>
                    </button>
                  </div>

                  {/* Left Bottom Creator & Music details text block */}
                  <div className="absolute left-4 bottom-16 right-20 z-20 text-white flex flex-col text-left font-sans">
                    <div className="flex items-center space-x-1.5 cursor-pointer" onClick={() => onSelectCreator(vid.creator)}>
                      <span className="font-bold text-[14px] hover:underline">@{vid.creator}</span>
                      {vid.isVerified && (
                        <span className="bg-[#25f4ee] text-black text-[9px] font-extrabold px-1 rounded-full">✓</span>
                      )}
                    </div>
                    
                    <p className="text-[12px] text-white/90 mt-1 line-clamp-3 text-ellipsis">
                      {vid.caption}
                    </p>

                    <div className="flex items-center space-x-1.5 mt-2 text-white/70 text-[11px] font-medium bg-black/40 border border-white/5 rounded-full py-0.5 px-3 w-max backdrop-blur-md">
                      <Music size={11} className="animate-spin text-[#fe2c55]" />
                      <span className="truncate max-w-[130px]">{vid.musicName}</span>
                    </div>

                    {vid.recommendationScore && (
                      <div className="mt-2.5 text-[10px] text-white/70 border border-white/10 bg-black/40 backdrop-blur-md rounded-xl p-3 flex flex-col pointer-events-auto">
                        <span className="text-[#fe2c55] font-bold mb-0.5 font-sans">AI Match Signal</span>
                        <span>{vid.aiExplanation}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Dynamic Static Bottom Safe Area indicators representing the App Navigation Bar */}
        <div className="bg-black/30 backdrop-blur-md border-t border-white/10 py-2.5 px-4 flex justify-between items-center text-white z-20 text-xs font-sans">
          <button onClick={() => containerRef.current?.scrollTo({ top: 0, behavior: 'smooth' })} className="flex flex-col items-center text-[#fe2c55] font-bold cursor-pointer">
            <span>Home</span>
          </button>
          <button onClick={() => onSelectCreator('wanderlust_vlog')} className="flex flex-col items-center text-white/50 hover:text-white transition cursor-pointer">
            <span>Profile</span>
          </button>
          <button onClick={() => alert("Simulate Upload: Switch to the Creator Studio tab above!")} className="h-7 w-12 bg-gradient-to-r from-[#25f4ee] via-[#fe2c55] to-yellow-300 rounded-lg flex items-center justify-center font-bold text-black border border-white/20 cursor-pointer">
            +
          </button>
          <button onClick={() => alert("Notification center: Visit the alert logs list on the right side!")} className="flex flex-col items-center text-white/50 hover:text-white transition cursor-pointer">
            <span>Inbox</span>
          </button>
        </div>

        {/* Swipe-Up indicator at bottom edge representing mobile shell */}
        <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-28 h-1 bg-white/40 rounded-full z-30"></div>

        {/* Real-time Slidable Drawer overlay for comments CRUD */}
        {showComments && currentVideo && (
          <div className="absolute inset-x-0 bottom-0 h-[480px] bg-black/70 backdrop-blur-2xl rounded-t-[28px] z-40 border-t border-white/15 text-white flex flex-col p-4 animate-slide-up font-sans shadow-2xl">
            <div className="flex justify-between items-center pb-3 border-b border-white/10">
              <span className="font-bold text-sm text-white/95">Comments ({currentComments.length})</span>
              <button 
                onClick={() => setShowComments(false)}
                className="text-white/40 hover:text-white text-xs font-bold cursor-pointer"
                id="btn-close-comments"
              >
                Close
              </button>
            </div>

            {/* List block */}
            <div className="flex-1 overflow-y-auto pt-2 space-y-3.5 pr-1">
              {currentComments.length === 0 ? (
                <div className="text-center py-10 text-white/40 text-xs">
                  Aura of quiet... Be the first to comment on this AI model!
                </div>
              ) : (
                currentComments.map(c => (
                  <div key={c.id} className="flex space-x-2.5 text-left text-xs items-start">
                    <img src={c.avatar} alt={c.username} className="w-8 h-8 rounded-full border border-white/10 bg-white/5 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white/95">@{c.username}</span>
                        <span className="text-[10px] text-white/40 font-mono">{c.timestamp}</span>
                      </div>
                      <p className="text-white/80 mt-0.5 break-words leading-relaxed">{c.text}</p>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Comment Input Bar */}
            <form onSubmit={handleCommentSubmit} className="pt-2 border-t border-white/10 flex items-center space-x-2">
              <input
                type="text"
                placeholder="Add standard comment..."
                value={newCommentText}
                onChange={e => setNewCommentText(e.target.value)}
                className="flex-1 bg-white/5 rounded-full px-4 py-2 text-xs border border-white/10 focus:outline-hidden focus:ring-1 focus:ring-[#fe2c55] text-white placeholder-white/30"
                id="input-new-comment"
              />
              <button 
                type="submit" 
                className="bg-[#fe2c55] hover:opacity-90 text-white rounded-full p-2 transition cursor-pointer shrink-0"
                id="btn-send-comment"
              >
                <Send size={14} />
              </button>
            </form>
          </div>
        )}

        {/* Creator Coins Tipping Dynamic Modal */}
        {showGiftModal && currentVideo && (
          <div className="absolute inset-x-4 top-[24%] bg-black/85 border border-white/10 text-white p-5 rounded-[28px] shadow-2xl z-40 text-center select-none backdrop-blur-xl font-sans">
            <h4 className="text-yellow-400 font-bold flex items-center justify-center gap-1.5 text-sm">
              <Coins size={18} /> Send Creative Reward
            </h4>
            <p className="text-xs text-white/40 mt-1">Support @{currentVideo.creator}'s digital content indexing!</p>
            
            {giftSuccessMsg ? (
              <p className="mt-4 text-emerald-400 font-bold text-xs animate-bounce">{giftSuccessMsg}</p>
            ) : (
              <div className="grid grid-cols-3 gap-2 mt-4">
                <button onClick={() => handleSendGift(5, "Emoji Heart")} className="bg-white/5 hover:bg-white/10 p-2.5 rounded-xl border border-white/10 flex flex-col items-center transition cursor-pointer">
                  <span className="text-lg">💖</span>
                  <span className="text-[10px] text-yellow-300 font-bold mt-1">5 Coins</span>
                  <span className="text-[8px] text-white/40">Heart</span>
                </button>
                <button onClick={() => handleSendGift(25, "Sparkle Cup")} className="bg-white/5 hover:bg-white/10 p-2.5 rounded-xl border border-white/10 flex flex-col items-center transition cursor-pointer">
                  <span className="text-lg">🏆</span>
                  <span className="text-[10px] text-yellow-300 font-bold mt-1">25 Coins</span>
                  <span className="text-[8px] text-white/40">Winner</span>
                </button>
                <button onClick={() => handleSendGift(100, "Viral Rocket")} className="bg-white/5 hover:bg-white/10 p-2.5 rounded-xl border border-white/10 flex flex-col items-center transition cursor-pointer">
                  <span className="text-lg">🚀</span>
                  <span className="text-[10px] text-yellow-300 font-bold mt-1">100 Coins</span>
                  <span className="text-[8px] text-white/40">Rocket</span>
                </button>
              </div>
            )}

            <button 
              onClick={() => setShowGiftModal(false)}
              className="mt-4 border border-white/10 hover:bg-white/5 font-semibold text-white/40 text-[10px] px-3 py-1.5 rounded-xl w-full transition cursor-pointer"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
