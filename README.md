# ValuStrat AI Engineering Platform

A modern, responsive marketing website for ValuStrat - Leaders in Applied AI Engineering. Built with React 19, TypeScript, Vite 8, Tailwind CSS 4, and Framer Motion.

## 🚀 Features

- **Modern Tech Stack**: React 19, TypeScript, Vite 8, Tailwind CSS 4
- **Smooth Animations**: Framer Motion for engaging user interactions
- **Fully Responsive**: Mobile-first design that works on all devices
- **Accessible**: WCAG 2.1 compliant with proper ARIA labels and keyboard navigation
- **SEO Optimized**: Proper meta tags, Open Graph, and semantic HTML
- **Contact Form**: Built-in form with validation using React Hook Form and Zod
- **Comprehensive Testing**: Unit tests with Vitest and E2E tests with Playwright

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn

## 🛠️ Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd v3
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # Reusable UI components (Shadcn)
│   ├── __tests__/      # Component tests
│   ├── Navbar.tsx      # Navigation bar
│   ├── HeroSection.tsx # Hero section
│   ├── ContactForm.tsx # Contact form with validation
│   └── ...
├── hooks/              # Custom React hooks
│   ├── __tests__/      # Hook tests
│   ├── useSmoothScroll.ts
│   ├── useSectionNavigation.ts
│   └── useIsMobile.ts
├── pages/              # Page components
│   ├── Index.tsx       # Home page
│   └── NotFound.tsx    # 404 page
├── lib/                # Utilities and helpers
│   ├── utils.ts        # General utilities
│   └── animations.ts   # Framer Motion animations
├── assets/             # Images, videos, and static files
├── test/               # Test configuration
└── index.css           # Global styles
```

## 🎨 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript project references |
| `npm run test` | Run unit tests |
| `npm run test:watch` | Run tests in watch mode |
| `npx playwright test` | Run E2E tests |

## 🧪 Testing

### Unit Tests
```bash
npm run test
```

### E2E Tests
```bash
npx playwright test
```

### E2E Tests with UI
```bash
npx playwright test --ui
```

## 🚢 Deployment

### Vercel (Recommended)
This project is configured for Vercel deployment. Simply connect your repository to Vercel and it will automatically build and deploy.

### Manual Deployment
```bash
npm run build
npm run preview
```

The build artifacts will be stored in the `dist/` directory.

## 🎯 Key Sections

1. **Hero Section** - Animated introduction with video background
2. **Capabilities** - Core AI capabilities showcase
3. **FloTorch** - Enterprise AI Gateway product section
4. **Clients** - Animated client logo marquee
5. **Testimonials** - Client testimonial carousel
6. **Case Studies** - Success stories carousel
7. **Services** - Accordion-style service listings
8. **Contact** - Working contact form with validation
9. **Footer** - Links, social media, and contact info

## 🔧 Configuration

### TypeScript
Strict TypeScript configuration for type safety. See `tsconfig.json`.

### Tailwind CSS
Custom theme configuration in `tailwind.config.ts` with brand colors and animations.

### ESLint
Configuration in `eslint.config.js` with React and TypeScript rules.

## 🌐 Environment Variables

Create a `.env` file in the root directory (copy from `.env.example`):

```bash
cp .env.example .env
```

### Available Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_GA4_ID` | Google Analytics 4 tracking ID (e.g., G-XXXXXXXXXX) | Optional |
| `VITE_PLAUSIBLE_DOMAIN` | Plausible Analytics domain for privacy-friendly tracking | Optional |
| `VITE_CONTACT_API_URL` | Endpoint for contact form submissions | Optional |
| `VITE_BASE_URL` | Base URL for sitemap generation (default: /) | Optional |

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

The optimized build will be in the `dist/` directory.

### Deployment Options

#### Option 1: Static Hosting (Netlify, Vercel, Cloudflare Pages)

1. Connect your repository to the platform
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Environment variables: Set in platform dashboard

#### Option 2: Manual Upload

```bash
npm run build
# Upload dist/ contents to your web server
```

#### Option 3: Docker

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
```

### Post-Deployment Checklist

- [ ] Set up analytics (GA4 or Plausible)
- [ ] Configure custom domain
- [ ] Enable HTTPS
- [ ] Test contact form submission
- [ ] Verify all pages load correctly
- [ ] Test mobile responsiveness
- [ ] Check SEO meta tags
- [ ] Verify sitemap.xml and robots.txt accessible

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## ♿ Accessibility

This application follows WCAG 2.1 guidelines:
- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Focus management
- Reduced motion support
- Color contrast compliance

## 📄 License

Copyright © 2025 ValuStrat. All rights reserved.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Contact

For inquiries, please visit [valustrat.com](https://valustrat.com) or email info@valustrat.com.
