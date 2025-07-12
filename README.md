# HOW MANY MORE? - Gaza Genocide Classification Tool

A powerful Progressive Web App that challenges users to determine when mass casualties constitute genocide through interactive, dark satirical mechanics. Built with real-time data from Tech For Palestine APIs and AI-generated commentary.

## 🎯 Purpose

This application exposes denial mechanisms surrounding genocide through interactive engagement. Users progress through denial stages to ultimately reveal the legal definition of genocide according to UN Convention Article II, using live casualty data to create visceral awareness of humanitarian crisis.

## 🚀 Features

- **Real-time Data Integration**: Live casualty statistics from Tech For Palestine
- **AI-Powered Satirical Commentary**: Google Gemini-generated contextual responses
- **Progressive Dark UI**: Interface darkens as denial percentage increases
- **Multi-language Support**: English, Arabic, Spanish, French, Hebrew, German
- **Anonymous Analytics**: Privacy-respecting user interaction tracking
- **Responsive Design**: Optimized for mobile and desktop experiences
- **Accessibility**: Screen reader support and WCAG compliance

## 🛠 Technology Stack

### Frontend
- **React 18** with TypeScript
- **Radix UI** components with shadcn/ui styling
- **Tailwind CSS** for responsive design
- **TanStack Query** for server state management
- **i18next** for internationalization
- **Vite** for development and building

### Backend
- **Node.js** with Express server
- **PostgreSQL** with Neon serverless hosting
- **Drizzle ORM** for type-safe database operations
- **Google Gemini AI** for dynamic content generation
- **Google Analytics 4** for user behavior insights

### Infrastructure
- **Replit** deployment with autoscale
- **Content Security Policy** headers
- **Rate limiting** and input validation
- **Error boundaries** for crash protection

## 📊 Data Sources

- **Tech For Palestine API**: Real-time Gaza and West Bank casualty statistics
- **Infrastructure Damage API**: Destroyed buildings, schools, hospitals data
- **Google Gemini**: AI-generated satirical commentary
- **PostgreSQL**: User interaction analytics and caching

## 🔒 Security & Privacy

- **Anonymous Sessions**: No personal data collection
- **Input Sanitization**: Zod schema validation on all endpoints
- **CSRF Protection**: Express security headers
- **Content Filtering**: AI-generated content moderation
- **Rate Limiting**: Protection against abuse
- **Search Engine Optimization**: Google Search Console optimized with proper sitemap and indexing

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- PostgreSQL database (Neon recommended)
- Google Gemini API key
- Google Analytics measurement ID

### Environment Variables
```env
DATABASE_URL=postgresql://...
GEMINI_API_KEY=your_gemini_key
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

### Installation
```bash
# Install dependencies
npm install

# Push database schema
npm run db:push

# Start development server
npm run dev
```

### Production Build
```bash
# Build for production
npm run build

# Start production server
npm start
```

## 📈 Analytics & Monitoring

- **Google Analytics 4**: User engagement tracking with 2025 key events standards
- **Custom Events**: Denial progression, completion rates, session metrics
- **Performance Metrics**: API response times, error rates, page load analysis
- **Health Checks**: `/api/health` endpoint for monitoring
- **SEO Tracking**: Enhanced sitemap with mobile and image optimization
- **Search Console**: Optimized indexing with proper XML headers and structured data

## 🌍 API Endpoints

- `GET /api/now.json` - Live casualty data with caching
- `GET /api/infrastructure` - Infrastructure damage statistics
- `GET /api/stats` - Anonymized reveal statistics
- `GET /api/quip` - AI-generated satirical messages
- `POST /api/reveal-event` - Log user completion events
- `GET /api/health` - Service health status
- `GET /sitemap.xml` - SEO optimized sitemap with mobile and image signals
- `GET /robots.txt` - Search engine crawling guidelines

## 🎨 Design Philosophy

The application uses progressive visual darkening and satirical commentary to mirror the psychological mechanisms of genocide denial. As users click through stages, the interface becomes more ominous, culminating in the revelation of actual genocide classification criteria.

## 📱 Progressive Web App

- **Service Worker**: Offline capability for core functionality
- **App Manifest**: Installable on mobile devices
- **Performance**: Optimized loading and caching strategies
- **Responsive**: Mobile-first design approach

## 🔄 Development Workflow

```bash
# Development
npm run dev          # Start dev server with hot reload
npm run check        # TypeScript type checking
npm run db:push      # Update database schema

# Production
npm run build        # Build for production
npm start           # Start production server
```

## 📄 License

MIT License - See LICENSE file for details

## 🤝 Contributing

This project addresses sensitive humanitarian content. Contributions should maintain the educational and awareness-raising purpose while respecting the gravity of the subject matter.

## 📞 Support

For technical issues or questions about the project's educational mission, please open an issue in the repository.

---

*Built to raise awareness about humanitarian crises through interactive digital storytelling and real-time data visualization.*