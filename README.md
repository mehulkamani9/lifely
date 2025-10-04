# Lifely ReGenflō™ - Subscriber Home

A mobile-first healing journey dashboard built with Next.js, React, Tailwind CSS, and shadcn/ui.

## Features

✅ **Healing Momentum Score (HMS)** - Interactive dial chart showing your healing progress (0-100)
✅ **Smart Dock** - Horizontally scrollable navigation chips with real-time status badges
✅ **Next 2 Actions** - Inline action cards with one-tap ✔/✖/⏸ buttons
✅ **Calm Alerts** - Supportive notifications (info/warning/critical)
✅ **Bottom Navigation** - Sticky 4-item nav (Today, Meals, Messages, More)
✅ **Mobile-first Design** - Optimized for 360-430px width with WCAG AA accessibility

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **UI Library**: React 19
- **Styling**: Tailwind CSS v4
- **Components**: shadcn/ui
- **Icons**: Lucide React
- **Charts**: Recharts
- **State**: Zustand

## Design Language: Lifely ReGenflō™

- **Midnight Green**: `#0F3B37` (primary text, buttons)
- **Earth Beige**: `#E9E3D5` (backgrounds, secondary elements)
- **Copper Gold**: `#C88C3A` (accents, highlights)
- **Neutrals**: Slate/Stone for muted elements

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Build

```bash
npm run build
npm start
```

## Project Structure

```
subscriber-app/
├── app/
│   ├── (subscriber)/
│   │   ├── home/          # Main dashboard (HMS, Smart Dock, Actions)
│   │   ├── meals/         # Placeholder: Meal tracking
│   │   ├── messages/      # Placeholder: Counselor messages
│   │   ├── more/          # Placeholder: Control hub
│   │   ├── today/         # Placeholder: Full day guidance
│   │   ├── terrain/       # Placeholder: Body terrain map
│   │   ├── protocol/      # Placeholder: Supplement protocol
│   │   └── leftovers/     # Placeholder: Paused/skipped actions
│   ├── layout.tsx         # Root layout with mobile container & BottomNav
│   ├── page.tsx           # Root redirect to /home
│   └── globals.css        # Tailwind + brand color CSS variables
├── components/
│   ├── ui/                # shadcn/ui primitives (button, card, badge)
│   ├── AlertBanner.tsx    # Info/warning/critical alerts
│   ├── BottomNav.tsx      # Sticky bottom navigation
│   ├── HealingMomentumCard.tsx  # HMS dial with trend & explanations
│   ├── NextActionsList.tsx      # Action cards with ✔/✖/⏸ interactions
│   └── SmartDock.tsx      # Horizontal scrollable chips
└── lib/
    ├── mock.ts            # Mock data (subscriber, HMS, actions, badges)
    ├── store.ts           # Zustand state management
    └── utils.ts           # Utility functions (cn, etc.)
```

## Key Interactions

### Action Buttons
- **✔ Took**: Marks action as complete → success toast
- **✖ Skipped**: Opens reason sheet (forgot/away/felt heavy/other)
- **⏸ Pause**: Opens pause duration sheet (1d/3d/until review)

### Explanations
- **Simple/Detailed Toggle**: Remembers user preference
- **HMS Details**: Expandable "What is HMS?" disclosure

### Smart Dock Badges
- **Meals**: FAS 68
- **Messages**: 1 new
- **Protocol**: v3 · Day 8
- **Leftovers**: 2 items

## Mobile Testing

Test at these viewport widths:
- 360px (Samsung Galaxy S8)
- 390px (iPhone 12/13/14)
- 414px (iPhone 11 Pro Max)

## Accessibility

- ✅ Minimum 44px touch targets
- ✅ Focus rings visible on all interactive elements
- ✅ WCAG AA contrast ratios
- ✅ `aria-label` and `aria-expanded` attributes
- ✅ Semantic HTML (`nav`, `main`, etc.)
- ✅ Reduced motion support via `animate-in`

## Next Features (Out of Scope)

- Full Today's Guidance with time blocks
- Meals engine & FAS calculation
- Terrain deep-dive across 6 axes
- Protocol & Leftovers detail screens
- Counselor/Admin consoles
- Backend API integration

## Mock Data

Located in `lib/mock.ts`:
- Subscriber: Neha (en-IN locale)
- HMS: 74/100, steady trend
- 2 Today Actions (Morning Pack A, Midday Probiotic)
- Badges & Alert samples

## License

Private - Lifely ReGenflō™ internal project
