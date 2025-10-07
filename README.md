# GRIM - Goods Receiving and Indent Management (Next.js)

This is a Next.js 14 implementation of the GRIM application using the App Router.

## Getting Started

### Installation

First, install the dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

### Running the Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

The application will automatically redirect to `/login` if not authenticated.

## Project Structure

```
nextjs/
├── public/
│   └── assets/              # Static assets (images, fonts)
│
├── src/
│   ├── app/                 # Next.js 14 App Router
│   │   ├── (auth)/         # Authentication routes
│   │   │   └── login/      # Login page
│   │   ├── (dashboard)/    # Dashboard routes
│   │   │   └── dashboard/  # Main dashboard
│   │   ├── layout.jsx      # Root layout
│   │   └── globals.css     # Global styles
│   │
│   ├── components/         # React components
│   │   ├── layout/         # Layout components
│   │   ├── common/         # Common components
│   │   └── modals/         # Modal components
│   │
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Core utilities
│   ├── services/           # API services
│   ├── styles/             # CSS files
│   ├── types/              # TypeScript types
│   └── utils/              # Helper functions
│
└── server/                 # Optional standalone backend
```

## Key Features

- **App Router**: Uses Next.js 14 App Router with route groups
- **Server Components**: Optimized performance with React Server Components
- **Client Components**: Interactive components marked with 'use client'
- **API Routes**: Built-in API endpoints in `app/api/`
- **Image Optimization**: Next.js Image component for optimized images
- **Path Aliases**: Use `@/` to import from `src/` directory

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Environment Variables

Create a `.env.local` file in the root directory for environment variables:

```
NEXT_PUBLIC_API_URL=your_api_url
```

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Next.js App Router](https://nextjs.org/docs/app)
- [React Documentation](https://react.dev)
