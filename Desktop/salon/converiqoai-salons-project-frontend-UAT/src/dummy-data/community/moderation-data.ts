// Dummy data for Community Moderation page
// This file can be easily deleted when no longer needed

export type FilterType = "all" | "general" | "amber" | "red" | "inspiration";

export interface ReportedPost {
  id: string;
  postId: string;
  username: string;
  flag: string;
  reason: string;
  status: "pending" | "approved" | "deleted" | "warned";
  classification: FilterType;
  reportedAt: string;
}

export const sampleReportedPosts: ReportedPost[] = [
  {
    id: "1",
    postId: "post-123",
    username: "style_guru",
    flag: "🟥 Harmful Beauty Hack",
    reason: "Use bleach directly on beard",
    status: "pending",
    classification: "red",
    reportedAt: "2 hours ago",
  },
  {
    id: "2",
    postId: "post-456",
    username: "hair_expert",
    flag: "🟧 Incorrect Advice",
    reason: "Misleading product recommendations",
    status: "pending",
    classification: "amber",
    reportedAt: "5 hours ago",
  },
  {
    id: "3",
    postId: "post-789",
    username: "grooming_pro",
    flag: "🟩 General",
    reason: "Spam content",
    status: "approved",
    classification: "general",
    reportedAt: "1 day ago",
  },
  {
    id: "4",
    postId: "post-101",
    username: "beard_master",
    flag: "⚡ Inspiration",
    reason: "Offensive content",
    status: "pending",
    classification: "inspiration",
    reportedAt: "3 days ago",
  },
  {
    id: "5",
    postId: "post-202",
    username: "color_hacks",
    flag: "🟧 Incorrect Advice",
    reason: "Suggesting to mix bleach with cola",
    status: "pending",
    classification: "amber",
    reportedAt: "4 days ago",
  },
  {
    id: "6",
    postId: "post-225",
    username: "spa_addict",
    flag: "🟩 General",
    reason: "Duplicate content/spam",
    status: "deleted",
    classification: "general",
    reportedAt: "5 days ago",
  },
  {
    id: "7",
    postId: "post-239",
    username: "grooming_guru",
    flag: "⚡ Inspiration",
    reason: "Unverified medical claims",
    status: "pending",
    classification: "inspiration",
    reportedAt: "1 week ago",
  },
  {
    id: "8",
    postId: "post-260",
    username: "stylist101",
    flag: "🟥 Harmful Beauty Hack",
    reason: "Advising clients to skip allergy patch tests",
    status: "warned",
    classification: "red",
    reportedAt: "1 week ago",
  },
];





