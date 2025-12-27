# OMNIA - Personal Life Dashboard

A stunning, aurora-themed personal productivity dashboard built with React, Vite, TypeScript, and Tailwind CSS. Features a glassmorphic UI with particle effects and smooth animations.

## 🎨 Design System

- **Theme**: Dark aurora aesthetic with glass-card effects
- **Fonts**: Outfit (display), Source Serif 4 (serif)
- **Colors**: HSL-based semantic tokens with aurora gradients (purple/blue/cyan)
- **Effects**: Particle field backgrounds, glassmorphism, fade-in animations

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📄 Pages

| Route | Page | Description |
|-------|------|-------------|
| `/` | Index | Redirects to Aurora splash |
| `/aurora` | Aurora | Inspirational quote splash with 5-second auto-redirect |
| `/omnia` | Omnia | Main dashboard hub with navigation cards |
| `/lumina` | Lumina | AI Assistant with streaming chat |
| `/vox` | Vox | Voice memos with audio recording & AI transcription |
| `/orbis` | Orbis | Contact manager for storing personal/professional contacts |
| `/beacon` | Beacon | Personal link hub for organizing bookmarks |
| `/nexus` | Nexus | Task/project management |
| `/chronos` | Chronos | Time tracking/calendar |
| `/flux` | Flux | Finance/budget tracker |
| `/prisma` | Prisma | Notes/ideas capture |
| `/saga` | Saga | Journal/diary |
| `/aether` | Aether | Goals & habits |
| `/elan` | Elan | Health & wellness |
| `/voyageur` | Voyageur | Travel planning |
| `/porta` | Porta | Document storage |
| `/flux-ledger` | FluxLedger | Detailed financial ledger |

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Backend**: Lovable Cloud (Supabase) - *Configure as needed*
- **AI**: Lovable AI Gateway (google/gemini-2.5-flash) - *Configure as needed*

## 🧩 Key Components

- **ParticleField** - Animated background particles
- **GlassCard** - Frosted glass card component
- **PageLayout** - Consistent page wrapper
- **NavLink** - Navigation link component

## 🔧 Backend Integration

To connect to Lovable Cloud backend:

1. Set up your Supabase project
2. Configure environment variables in `.env`:
   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. For AI features (Lumina chat), configure the Lovable AI Gateway:
   - Update the API endpoint in `src/pages/Lumina.tsx`
   - Use the `ai-chat` edge function

4. For audio transcription (Vox), configure the transcription service:
   - Update the API endpoint in `src/pages/Vox.tsx`
   - Use the `transcribe-audio` edge function

## 📝 Notes

- All data is currently stored in local state (client-side only)
- To persist data, integrate with your backend (Supabase/Lovable Cloud)
- AI features require backend API configuration
- Audio recording requires HTTPS in production

## 🎯 Features

- ✨ Glassmorphic UI design
- 🌌 Aurora-themed color scheme
- ⚡ Particle field animations
- 📱 Responsive design
- 🎨 Smooth transitions and animations
- 🔄 Real-time updates (when backend is connected)

## 📄 License

MIT

