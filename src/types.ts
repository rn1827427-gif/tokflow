export interface Video {
  id: string;
  url: string;
  creator: string;
  creatorAvatar: string;
  creatorBio: string;
  caption: string;
  musicName: string;
  likes: number;
  commentsCount: number;
  shares: number;
  category: 'Tech' | 'Dance' | 'Food' | 'Travel';
  isLiked: boolean;
  isFollowed: boolean;
  isVerified?: boolean;
  recommendationScore?: number;
  aiExplanation?: string;
}

export interface Comment {
  id: string;
  videoId: string;
  username: string;
  avatar: string;
  text: string;
  timestamp: string;
}

export interface UserProfile {
  username: string;
  displayName: string;
  avatar: string;
  bio: string;
  followers: number;
  following: number;
  likes: number;
  isVerified: boolean;
}

export interface NotificationItem {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'gift';
  username: string;
  avatar: string;
  details: string;
  timestamp: string;
  unread: boolean;
}

export interface CreatorStats {
  views: number;
  likes: number;
  comments: number;
  coinsEarned: number;
  growthPercentage: number;
  viewsHistory: { day: string; count: number }[];
}

export interface RecommendationWeight {
  Tech: number;
  Dance: number;
  Food: number;
  Travel: number;
}
