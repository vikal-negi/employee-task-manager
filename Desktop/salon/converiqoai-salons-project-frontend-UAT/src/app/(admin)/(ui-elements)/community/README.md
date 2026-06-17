# Community & Forums Module

## 📁 Complete File Structure

```
community/
├── README.md                    # This documentation file
├── page.tsx                     # Root page (redirects to /community/hub)
│
├── hub/                         # Community Hub (Main Landing Page)
│   └── page.tsx                 # Hub page with module navigation
│
├── feed/                        # Style Community (Instagram-style feed)
│   └── page.tsx                 # Feed page with posts, infinite scroll
│
├── forum/                       # Trend Discussions (Reddit-style forum)
│   └── page.tsx                 # Forum with threads and replies
│
├── tips/                        # Grooming Tips Knowledge Hub
│   └── page.tsx                 # Tips grid and detail pages
│
└── moderation/                  # Moderation Panel (Admin only)
    └── page.tsx                  # Admin dashboard for reported content
```

## 🛣️ Routes

| Route | Page | Description |
|-------|------|-------------|
| `/community` | Root | Redirects to `/community/hub` |
| `/community/hub` | Community Hub | Main landing page with module navigation |
| `/community/feed` | Style Community | Instagram-style feed with posts |
| `/community/forum` | Trend Discussions | Reddit-style forum discussions |
| `/community/tips` | Grooming Tips | Knowledge hub with grooming tips |
| `/community/moderation` | Moderation Panel | Admin panel for content moderation |

## 🧩 Components Location

All reusable components are located in:
```
src/components/community/
├── index.ts              # Centralized exports
├── RAGBadge.tsx          # AI classification badge component
├── PostCard.tsx          # Instagram-style post card
├── CommentsModal.tsx     # Comments modal component
├── ThreadCard.tsx        # Reddit-style thread card
└── TipCard.tsx           # Grooming tip card
```

## 📦 Module Organization

Each module has its own dedicated folder:
- ✅ **hub/** - Community Hub (main landing)
- ✅ **feed/** - Style Community Feed
- ✅ **forum/** - Trend Discussions
- ✅ **tips/** - Grooming Tips
- ✅ **moderation/** - Moderation Panel

## 🎨 Features

- ✅ Dark + Light mode support
- ✅ Fully responsive (mobile-first)
- ✅ Framer Motion animations
- ✅ RAG classification system
- ✅ Report post functionality
- ✅ Infinite scroll
- ✅ Comments system
- ✅ Admin moderation panel

## 🔧 Usage

### Import Components
```typescript
import { RAGBadge, PostCard, CommentsModal, ThreadCard, TipCard } from '@/components/community';
import type { RAGClassification } from '@/components/community';
```

### Navigation
```typescript
// Navigate to Community Hub
router.push('/community/hub');

// Navigate to Style Community
router.push('/community/feed');

// Navigate to Trend Discussions
router.push('/community/forum');

// Navigate to Grooming Tips
router.push('/community/tips');

// Navigate to Moderation Panel
router.push('/community/moderation');
```
