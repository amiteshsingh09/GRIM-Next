# Quick Start Guide - GRIM Next.js

## Prerequisites
- Node.js 18.x or higher
- npm, yarn, or pnpm

## Installation & Setup

### 1. Navigate to the Next.js directory
```bash
cd E:\GRIM-UI\nextjs
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the development server
```bash
npm run dev
```

### 4. Open your browser
Navigate to [http://localhost:3000](http://localhost:3000)

The app will automatically redirect you to the login page.

## Default Login Flow

1. **Login Page** (`/login`)
   - Enter any email and password
   - Click "Login"
   - You'll be redirected to the dashboard

2. **Dashboard** (`/dashboard`)
   - View greeting with current date/time
   - See stats overview (Total, Open, Pending, Closed Indents)
   - Browse most consumed products table
   - Use the header to navigate

## Available Routes

- `/` - Home (redirects to login or dashboard)
- `/login` - Login page
- `/dashboard` - Main dashboard
- `/cart` - Shopping cart (to be implemented)
- `/profile` - User profile (to be implemented)
- `/new-indent` - Create new indent (to be implemented)

## Project Structure

```
nextjs/
├── public/
│   └── assets/
│       └── logo.png          # Logo file
│
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   └── login/        # Login page
│   │   ├── (dashboard)/
│   │   │   ├── dashboard/    # Dashboard page
│   │   │   └── layout.jsx    # Dashboard layout with Header
│   │   ├── layout.jsx        # Root layout
│   │   ├── globals.css       # Global styles
│   │   └── page.jsx          # Home page (redirects)
│   │
│   ├── components/
│   │   └── layout/
│   │       ├── Header.jsx    # Header component
│   │       └── SubHeader.jsx # Breadcrumb component
│   │
│   └── hooks/
│       └── useLoading.jsx    # Loading hook
│
├── package.json              # Dependencies
├── next.config.js            # Next.js configuration
└── jsconfig.json             # Path aliases (@/)
```

## Key Features Implemented

✅ Login page with authentication
✅ Root layout (App.jsx equivalent)
✅ Dashboard with stats and products table
✅ Header with search, cart, and profile
✅ Client-side routing with Next.js App Router
✅ Custom hooks (useLoading)
✅ Responsive design
✅ Path aliases (@/ for src/)

## Building for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## Troubleshooting

### Port already in use
If port 3000 is already in use, you can specify a different port:
```bash
npm run dev -- -p 3001
```

### Module not found errors
Make sure you've installed all dependencies:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Image not loading
Make sure the logo.png file exists in `public/assets/logo.png`

## Next Steps

To continue development:
1. Add more pages to `src/app/(dashboard)/`
2. Implement API routes in `src/app/api/`
3. Add more components to `src/components/`
4. Connect to your backend API
5. Add environment variables in `.env.local`

## Support

For issues or questions, refer to:
- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
