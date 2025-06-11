# AI Agents and Automation

This document outlines the AI agents and automated systems integrated into the humanitarian crisis web application.

## Overview

The application leverages multiple AI agents to enhance user experience, provide dynamic content, and deliver authentic real-time data visualization about the ongoing humanitarian crisis.

## Google Gemini AI Integration

### Satirical Commentary Generator
- **Endpoint**: `/api/quip`
- **Purpose**: Generates dark comedy one-liners mocking bureaucratic language around genocide classification
- **Model**: `gemini-1.5-flash`
- **Content Moderation**: Automated filtering for harmful content while preserving satirical context
- **Fallback**: Static messages when AI service unavailable

### Infrastructure Impact Summarizer  
- **Endpoint**: `/api/infrastructure-feed`
- **Purpose**: Creates factual statements about civilian infrastructure damage based on real data
- **Model**: `gemini-1.5-flash`
- **Data Source**: Live infrastructure damage statistics from Tech For Palestine API
- **Caching**: 30-second cache to prevent API overuse

## Data Automation Agents

### Tech For Palestine API Integration
- **Primary Data Source**: `https://data.techforpalestine.org/api/v3/summary.min.json`
- **Frequency**: Real-time with 12-hour cache
- **Data Points**:
  - Gaza casualties (total, children, women)
  - West Bank casualties
  - Infrastructure damage (schools, hospitals, homes, religious sites)
- **Fallback Strategy**: Cached data with clear labeling when live data unavailable

### Analytics and Tracking
- **Google Analytics 4**: User interaction tracking
- **Custom Events**:
  - Main CTA interactions with progress tracking
  - Language changes
  - Content warning responses
  - Revelation viewing patterns
  - Denial click tracking

## Content Security and Moderation

### Automated Content Filtering
- **Input Sanitization**: All user inputs processed through validation schemas
- **Response Moderation**: AI-generated content filtered for harmful terms
- **Rate Limiting**: API endpoints protected against abuse
- **Security Headers**: Comprehensive CSP, XSS protection, and frame options

### Error Handling Automation
- **Graceful Degradation**: App continues functioning with cached data during API failures
- **Retry Logic**: Exponential backoff for failed API requests
- **User Feedback**: Clear error states with actionable retry options

## Interactive Experience Agents

### Progressive Revelation System
- **Threshold Detection**: Automated trigger when user interactions reach casualty count
- **State Management**: Seamless transitions between interface states
- **Session Tracking**: Anonymous analytics for understanding user engagement patterns

### Multi-language Support
- **i18n Integration**: Automated language detection and switching
- **Content Localization**: Dynamic text rendering based on user preference
- **Analytics Tracking**: Language change events for internationalization insights

## Development and Deployment Automation

### Code Quality Agents
- **TypeScript Validation**: Compile-time type checking
- **Accessibility Compliance**: Automated ARIA label validation
- **Performance Monitoring**: Bundle size optimization and load time tracking

### Data Integrity Validation
- **Schema Validation**: Zod schemas ensure data consistency between frontend and backend
- **API Response Validation**: Automatic validation of external API responses
- **Type Safety**: End-to-end TypeScript coverage for data flow

## Configuration

### Environment Variables
```bash
# Required for AI features
GEMINI_API_KEY=your_gemini_api_key

# Analytics (optional)
VITE_GA_MEASUREMENT_ID=your_ga_id
```

### API Rate Limits
- Gemini API: Requests throttled with caching
- Tech For Palestine: Respectful polling with long cache times
- Infrastructure Feed: 30-second cache minimum

## Ethical Considerations

### Data Authenticity
- All casualty data sourced from verified humanitarian organizations
- Clear labeling when using cached vs. live data
- No synthetic or mock data used for sensitive statistics

### Content Responsibility
- AI-generated satirical content moderated for appropriateness
- Mental health resources prominently displayed
- Content warnings before sensitive material

### Privacy Protection
- Anonymous analytics only
- No personal data collection
- Session IDs for aggregate statistics only

## Monitoring and Maintenance

### Health Checks
- **Endpoint**: `/api/health`
- **Monitors**: API connectivity, data freshness, service status
- **Alerts**: Automated notifications for service degradation

### Performance Metrics
- API response times
- Data fetch success rates
- User engagement patterns
- Error rates and types

## Future Enhancements

### Planned AI Integrations
- Real-time sentiment analysis of news sources
- Automated fact-checking against multiple humanitarian databases
- Intelligent content personalization based on user engagement
- Multi-modal content generation (visual infographics, audio summaries)

### Scalability Considerations
- Database migration from in-memory to persistent storage
- Microservices architecture for individual AI agents
- CDN integration for global content delivery
- Advanced caching strategies for high-traffic scenarios

---

*This documentation reflects the current state of AI agent integration as of June 2025. The application prioritizes authentic data sources and ethical AI usage in addressing humanitarian crisis awareness.*