/** What /api/community, /api/posts, /api/comments and /api/feed answer. Mirrors frontend/lib/communityApi.ts, a browser module. */
export interface Author {
  id: string;
  fullName: string;
  avatarUrl: string | null;
  level?: number;
  /** Runs this community. */
  isCreator?: boolean;
}

export interface Poll {
  options: { id: string; text: string; voteCount: number }[];
  myOptionId: string | null;
}

export interface Post {
  id: string;
  postType: string;
  title: string | null;
  contentText: string;
  images: string[];
  isPinned: boolean;
  isLocked: boolean;
  likeCount: number;
  commentCount: number;
  editedAt?: string | null;
  createdAt: string;
  author: Author;
  lesson: { id: string; title: string } | null;
  /** One community covers a whole topic, so a post says which course it came from. */
  course?: { id: string; title: string } | null;
  attachments: { id: string; url: string; filename: string }[];
  poll: Poll | null;
  likedByMe: boolean;
  commenters?: { id: string; fullName: string; avatarUrl: string | null }[];
}

export interface FullPost extends Post {
  canModerate: boolean;
  community: { id: string; name?: string; topic?: string; courseId: string | null; courseTitle: string | null } | null;
}

export interface Comment {
  id: string;
  postId: string;
  parentId: string | null;
  contentText: string;
  likeCount: number;
  createdAt: string;
  author: Author;
  likedByMe: boolean;
  replies?: Comment[];
}

export interface Community {
  id: string;
  name: string;
  topic: string;
  memberCount: number;
  course: { id: string; title: string; thumbnailUrl: string | null } | null;
  isModerator: boolean;
  membersPreview: Author[];
}

export interface MyCommunity {
  id: string;
  name: string;
  topic: string;
  memberCount: number;
  totalPosts: number;
  course: { id: string; title: string; thumbnailUrl: string | null } | null;
}

export interface PostPage {
  total: number;
  page: number;
  pageSize: number;
  posts: Post[];
}

export interface Bootstrap {
  community: Community;
  posts: PostPage;
}

export interface FeedItem {
  reason: string;
  likedByMe: boolean;
  post: Post;
  community: { id: string; name: string; topic?: string; courseId: string | null; courseTitle: string | null };
}

export interface BoardEntry {
  rank: number;
  userId: string;
  fullName: string;
  avatarUrl: string | null;
  isCreator: boolean;
  points: number;
}

export interface Board {
  entries: BoardEntry[];
  me: { rank: number | null; points: number };
}

export interface Boards {
  weekly: Board;
  monthly: Board;
  allTime: Board;
  me: { points: number; level: number; levelName: string; pointsToNextLevel: number | null; levelProgress: number };
}

/** On the lesson result, once: the room they have been a member of since they enrolled. */
export interface CommunityUnlock {
  communityId: string;
  courseId: string;
  topic: string;
  name: string;
  courseTitle: string;
  memberCount: number;
  members: { id: string; fullName: string; avatarUrl: string | null }[];
}
