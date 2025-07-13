# HOW MANY MORE? - Gaza Genocide Classification Tool

## Overview

"HOW MANY MORE?" is a satirical Progressive Web App that challenges users to "reclassify mass killing as acceptable losses" through dark comedy clicker mechanics. The application uses live data from Tech For Palestine APIs to expose denial mechanisms surrounding genocide through interactive engagement. Users progress through denial stages to reveal the legal definition of genocide according to UN Convention Article II.

**Current Status**: Production-ready with PostgreSQL database, comprehensive error handling, and real-time data integration. All critical bugs resolved as of July 12, 2025.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **UI Library**: Radix UI components with shadcn/ui styling system
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: React hooks with TanStack Query for server state
- **Internationalization**: i18next with multi-language support (English, Arabic, Spanish, French, Hebrew, German)
- **Build Tool**: Vite with custom configuration for development and production

### Backend Architecture
- **Runtime**: Node.js with Express server
- **Database**: PostgreSQL with Drizzle ORM
- **Session Management**: Express sessions with connect-pg-simple
- **API Integration**: Tech For Palestine REST APIs for real-time casualty data
- **Security**: Content Security Policy headers, rate limiting, and input validation

### Data Storage Solutions
- **Primary Database**: PostgreSQL using Neon serverless
- **ORM**: Drizzle with type-safe schema definitions
- **Tables**:
  - `tech_for_palestine_data`: Stores Gaza and West Bank casualty statistics
  - `infrastructure_damage`: Tracks destroyed buildings, schools, hospitals
  - `reveal_events`: Analytics for user interactions and completion tracking

### Authentication and Authorization
- **Session-based**: No user accounts required
- **Anonymous Tracking**: UUID-based session identification for analytics
- **Rate Limiting**: Built-in protection against abuse

## Key Components

### Core Application Logic
- **Game State Management**: Counter progression from 0 to casualty threshold
- **Progressive UI Changes**: Interface darkens as denial percentage increases
- **Stage-based Messaging**: Button text evolves through denial stages
- **Satirical Response System**: AI-generated commentary using Google Gemini API

### Data Integration
- **Live Data Fetching**: Real-time casualty statistics from Tech For Palestine
- **Caching Strategy**: 1-hour cache with stale-while-revalidate for performance
- **Error Handling**: Graceful degradation with cached fallback data
- **Update Frequency**: Data refreshes every 10 minutes

### Interactive Features
- **Content Warning System**: Ethical disclosure before user engagement
- **Reality Feed**: Live Gaza and West Bank statistics display
- **Genocide Revelation**: UN Convention citation at completion (100%)
- **Fact Panel**: Educational content about humanitarian impact
- **Share Functionality**: UTM-tracked social sharing capabilities

## Data Flow

1. **Initial Load**: Application fetches latest casualty data from `/api/now.json`
2. **User Interaction**: Each click increments counter and triggers satirical message
3. **Progress Tracking**: Visual and text changes based on completion percentage
4. **Analytics Logging**: Anonymous interaction data stored for insights
5. **Completion Flow**: At 100%, reveals genocide definition and educational content
6. **Data Refresh**: Background updates every 10 minutes maintain accuracy

## External Dependencies

### Core APIs
- **Tech For Palestine**: Primary data source for casualty statistics
- **Google Gemini AI**: Generates contextual satirical responses
- **Google Analytics 4**: User engagement and interaction tracking

### UI and Styling
- **Radix UI Primitives**: Accessible component foundation
- **Tailwind CSS**: Utility-first styling framework
- **Lucide React**: Icon library for consistent visual elements
- **Inter Font**: Typography from Google Fonts

### Development Tools
- **Drizzle Kit**: Database migrations and schema management
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form validation and handling
- **Zod**: Runtime type validation

## Deployment Strategy

### Production Build
- **Frontend**: Vite builds static assets to `dist/public`
- **Backend**: ESBuild bundles server code to `dist/index.js`
- **Database**: Drizzle migrations applied via `db:push` command

### Hosting Configuration
- **Platform**: Replit with autoscale deployment target
- **Environment**: Node.js 20 with PostgreSQL 16
- **Port Configuration**: Internal port 5000, external port 80
- **Process Management**: npm scripts for development and production

### Performance Optimizations
- **Service Worker**: Caches static assets for offline capability
- **Progressive Enhancement**: Core functionality works without JavaScript
- **Image Optimization**: Compressed assets for faster loading
- **Code Splitting**: Vite automatically splits bundles for optimal loading
- **Strategic Caching**: 1-year static assets, 1-hour HTML, 5-minute API responses
- **Search Engine Optimization**: Google Search Console optimized with proper headers
- **Mobile-First Indexing**: Enhanced sitemap with mobile and image signals

## Changelog

- July 13, 2025: **Google Search Console Sitemap Fix**
  - ✅ Fixed sitemap.xml serving with proper Content-Type headers (`application/xml; charset=utf-8`)
  - ✅ Implemented dynamic sitemap route handlers to override static file serving
  - ✅ Updated robots.txt with correct absolute sitemap URL reference
  - ✅ Removed static XML files to prevent route conflicts
  - ✅ Enhanced sitemap with mobile optimization and image metadata for better indexing
  - ✅ Verified sitemap accessibility and proper XML structure validation

- July 12, 2025: **Critical Bug Fixes and Security Audit**
  - ✅ Fixed database implementation: Migrated from MemStorage to PostgreSQL
  - ✅ Resolved schema mismatch: Fixed reveal_events API to match database schema  
  - ✅ Added React Error Boundaries for crash protection
  - ✅ Updated dependencies and resolved moderate security vulnerabilities
  - ✅ Improved error handling with graceful fallbacks
  - ✅ Enhanced database connectivity with Neon PostgreSQL integration
  - ✅ **Documentation Update**: Comprehensive README.md and audit reports
  - ✅ **SEO Audit**: Complete SEO analysis with optimization roadmap (Score: 8.2/10)
  - ✅ **GA4 Audit**: Advanced analytics review with enhancement plan (Score: 8.7/10)
  - ✅ **Google Search Console Fix**: Resolved indexing issues with proper sitemap headers and metadata
  - ✅ **Cache Optimization**: Enhanced performance with strategic cache headers for different content types
- June 24, 2025: Initial setup

## User Preferences

Preferred communication style: Simple, everyday language.

## Project Status

**Current State**: Production-ready with comprehensive optimizations
- ✅ Database: PostgreSQL with Neon serverless integration
- ✅ Security: Comprehensive headers and input validation
- ✅ Analytics: GA4 with 2025 key events standards  
- ✅ SEO: Google Search Console optimized with 8.2/10 audit score
- ✅ Performance: Strategic caching and mobile-first optimization
- ✅ Documentation: Complete technical and user guides
- ✅ Error Handling: React error boundaries and graceful fallbacks

**Ready for Deployment**: All critical systems operational and optimized.