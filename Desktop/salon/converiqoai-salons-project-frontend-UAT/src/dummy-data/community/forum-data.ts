// Dummy data for Community Forum page
// This file can be easily deleted when no longer needed

import { RAGClassification } from "@/components/community/RAGBadge";

export const sampleThreads = [
  {
    id: "1",
    title: "2025 Beard Trends – What's Hot Right Now?",
    category: "Trends",
    replies: 45,
    lastActivity: "2 hours ago",
    classification: "general" as RAGClassification,
  },
  {
    id: "2",
    title: "Best products for colored hair?",
    category: "Hair Care",
    replies: 32,
    lastActivity: "5 hours ago",
    classification: "general" as RAGClassification,
  },
  {
    id: "3",
    title: "Daily grooming routine for dry skin?",
    category: "Skincare",
    replies: 28,
    lastActivity: "1 day ago",
    classification: "general" as RAGClassification,
  },
  {
    id: "4",
    title: "Use bleach directly on beard for quick results",
    category: "Beard Care",
    replies: 12,
    lastActivity: "2 days ago",
    classification: "harmful" as RAGClassification,
  },
  {
    id: "5",
    title: "Top 5 mistakes men make in hair care",
    category: "Tips",
    replies: 67,
    lastActivity: "3 days ago",
    classification: "inspiration" as RAGClassification,
  },
  {
    id: "6",
    title: "Best keratin-safe shampoos in India?",
    category: "Products",
    replies: 18,
    lastActivity: "6 hours ago",
    classification: "general" as RAGClassification,
  },
  {
    id: "7",
    title: "Share your go-to spa playlists",
    category: "Lifestyle",
    replies: 22,
    lastActivity: "8 hours ago",
    classification: "inspiration" as RAGClassification,
  },
  {
    id: "8",
    title: "Bleaching beards at home?",
    category: "Beard Care",
    replies: 9,
    lastActivity: "1 day ago",
    classification: "harmful" as RAGClassification,
  },
  {
    id: "9",
    title: "Men's skincare combos for weddings",
    category: "Skincare",
    replies: 31,
    lastActivity: "2 days ago",
    classification: "general" as RAGClassification,
  },
  {
    id: "10",
    title: "Favourite quick styling hacks",
    category: "Tips",
    replies: 54,
    lastActivity: "3 days ago",
    classification: "general" as RAGClassification,
  },
];

export const sampleReplies = [
  {
    id: "1",
    username: "grooming_expert",
    avatar: "/images/user/user-01.jpg",
    text: "Great question! For 2025, we're seeing a shift towards more natural, textured beards with softer lines.",
    likes: 12,
    timestamp: "2 hours ago",
    isLiked: false,
  },
  {
    id: "2",
    username: "style_master",
    avatar: "/images/user/user-02.jpg",
    text: "I agree! The fade is still popular but with more emphasis on the natural hairline.",
    likes: 8,
    timestamp: "1 hour ago",
    isLiked: true,
  },
  {
    id: "3",
    username: "colorchemist",
    avatar: "/images/user/user-03.jpg",
    text: "Keratin-safe shampoos need to be sulfate free. I like the Moroccan Argan range.",
    likes: 11,
    timestamp: "4 hours ago",
    isLiked: false,
  },
  {
    id: "4",
    username: "spa_day",
    avatar: "/images/user/user-04.jpg",
    text: "Sharing my 45-min spa playlist. Lots of lo-fi jazz + rain sounds.",
    likes: 7,
    timestamp: "7 hours ago",
    isLiked: false,
  },
  {
    id: "5",
    username: "safetyfirst",
    avatar: "/images/user/user-05.jpg",
    text: "Please don't bleach facial hair at home—can cause burns.",
    likes: 15,
    timestamp: "20 hours ago",
    isLiked: true,
  },
];

export const categories = [
  "Trends",
  "Hair Care",
  "Beard Care",
  "Skincare",
  "Tips",
  "Products",
  "General",
  "Lifestyle",
];





