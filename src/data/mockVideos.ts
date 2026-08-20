import { Video, Comment, NotificationItem, CreatorStats } from '../types';

export const INITIAL_VIDEOS: Video[] = [
  {
    id: 'vid-1',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-developer-typing-on-a-keyboard-40546-large.mp4',
    creator: 'coder_ninja',
    creatorAvatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=coder_ninja',
    creatorBio: 'Building the future of mobile systems 📱 | TypeScript & Rust Enthusiast',
    caption: 'Implementing standard AI models on local mobile engines is absolutely blazing fast now! See this performance metric! #programming #codetok #tech',
    musicName: 'Original Audio - coder_ninja',
    likes: 12400,
    commentsCount: 382,
    shares: 890,
    category: 'Tech',
    isLiked: false,
    isFollowed: false,
    isVerified: true
  },
  {
    id: 'vid-2',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-woman-dancing-under-neon-lights-40019-large.mp4',
    creator: 'dance_queen',
    creatorAvatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=dance_queen',
    creatorBio: 'Movement is medicine 💃 Weekly neon battles!',
    caption: 'Neon shuffle session in the retro arcade room 🕹️⚡ Did you catch that footer beat? Match this sequence! #dance #arcade #dancechallenge',
    musicName: 'Arcade Beats - DJ Electro',
    likes: 45200,
    commentsCount: 1420,
    shares: 4320,
    category: 'Dance',
    isLiked: false,
    isFollowed: false,
    isVerified: false
  },
  {
    id: 'vid-3',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-creamy-white-sauce-poured-over-pasta-41619-large.mp4',
    creator: 'chef_gabriel',
    creatorAvatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=chef_gabriel',
    creatorBio: 'Michelin star trainer 🧑‍🍳 Recipes cooked live every Friday',
    caption: 'Creamy white truffle Rigatoni starting from absolute scratch. The secret is standard emulsifying with parmigiano stock. #chef #pasta #foodtok',
    musicName: 'Leticia - Acoustic Trio',
    likes: 31200,
    commentsCount: 890,
    shares: 1250,
    category: 'Food',
    isLiked: false,
    isFollowed: false,
    isVerified: true
  },
  {
    id: 'vid-4',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-holding-a-smartphone-with-a-vertical-green-screen-39847-large.mp4',
    creator: 'gadget_review',
    creatorAvatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=gadget_review',
    creatorBio: 'First look at upcoming wearable gadgets 🕶️',
    caption: 'First hand-on look at the prototype holographic mobile interface. This overrides the need for traditional screens entirely! #gadgets #techtok #future',
    musicName: 'Ambient Lo-Fi - ChillWave',
    likes: 8900,
    commentsCount: 154,
    shares: 204,
    category: 'Tech',
    isLiked: false,
    isFollowed: false,
    isVerified: false
  },
  {
    id: 'vid-5',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-waves-breaking-in-a-beautiful-blue-ocean-aerial-40432-large.mp4',
    creator: 'wanderlust_vlog',
    creatorAvatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=wanderlust_vlog',
    creatorBio: 'Traveling the world on $20 a day 🌍✈️',
    caption: 'Waking up to standard turquoise wave formations of hidden islands in Fiji. Would you dwell on this pristine beach? 👇 #travel #wanderlust #ocean',
    musicName: 'Ocean Breeze - Tropical Sounds',
    likes: 24700,
    commentsCount: 512,
    shares: 1530,
    category: 'Travel',
    isLiked: false,
    isFollowed: false,
    isVerified: true
  },
  {
    id: 'vid-6',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-girl-in-neon-sign-smiling-39824-large.mp4',
    creator: 'mel_shuffles',
    creatorAvatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=mel_shuffles',
    creatorBio: 'Neon stage performer | Teaching you to shuffle step-by-step',
    caption: 'Replying to @user839: Here is the custom step-by-step breakdown of the neon glide slide. Make it look lightweight! #tutorial #dance #shuffle',
    musicName: 'Glitch Pop Electro - Mel Shuffles',
    likes: 18900,
    commentsCount: 304,
    shares: 180,
    category: 'Dance',
    isLiked: false,
    isFollowed: false,
    isVerified: false
  }
];

export const INITIAL_COMMENTS: Comment[] = [
  {
    id: 'c-1',
    videoId: 'vid-1',
    username: 'tech_guru',
    avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=tech_guru',
    text: 'Can you show how the local pipeline is configured? Is it running WebGL or WebGPU under the hood?',
    timestamp: '2h ago'
  },
  {
    id: 'c-2',
    videoId: 'vid-1',
    username: 'swift_coder',
    avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=swift_coder',
    text: 'Standard tensor weights quantization on custom mobile units is definitely the golden trick.',
    timestamp: '4h ago'
  },
  {
    id: 'c-3',
    videoId: 'vid-2',
    username: 'rhythm_lover',
    avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=rhythm_lover',
    text: 'Oh my, the timing on those double reverse footwork slides is unreal! 🔥',
    timestamp: '1h ago'
  },
  {
    id: 'c-4',
    videoId: 'vid-3',
    username: 'filippo_chef',
    avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=filippo_chef',
    text: 'Perfection! White truffle with Rigatoni is the absolute king of Italian comfort food!',
    timestamp: '5h ago'
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    type: 'like',
    username: 'gabriel_cooks',
    avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=gabriel_cooks',
    details: 'liked your cooking video submission',
    timestamp: '5m ago',
    unread: true
  },
  {
    id: 'notif-2',
    type: 'comment',
    username: 'cyber_pioneer',
    avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=cyber_pioneer',
    details: 'commented: "This algorithm perfectly matches modern recomendation structures!"',
    timestamp: '30m ago',
    unread: true
  },
  {
    id: 'notif-3',
    type: 'follow',
    username: 'rhythm_addict',
    avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=rhythm_addict',
    details: 'started following your channel',
    timestamp: '2h ago',
    unread: false
  },
  {
    id: 'notif-4',
    type: 'gift',
    username: 'travel_junkie',
    avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=travel_junkie',
    details: 'sent you a Golden Cup creator gift worth 100 Coins!',
    timestamp: '1d ago',
    unread: false
  }
];

export const INITIAL_STATS: CreatorStats = {
  views: 148900,
  likes: 47200,
  comments: 1820,
  coinsEarned: 2450,
  growthPercentage: 14.5,
  viewsHistory: [
    { day: 'Mon', count: 12000 },
    { day: 'Tue', count: 15400 },
    { day: 'Wed', count: 18900 },
    { day: 'Thu', count: 14200 },
    { day: 'Fri', count: 22000 },
    { day: 'Sat', count: 35000 },
    { day: 'Sun', count: 31400 }
  ]
};
