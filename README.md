# HOW MANY MORE? - Gaza Genocide Classification Tool

A satirical Progressive Web App that challenges users to "reclassify mass killing as acceptable losses" through dark comedy clicker mechanics, powered by authentic live data from Tech For Palestine.

## Overview

"HOW MANY MORE?" is an educational tool that exposes denial mechanisms surrounding genocide through interactive engagement. Users progress through 100 clicks (1% each) of "reclassifying" Palestinian casualties until the system reveals the legal genocide definition. The application uses real-time Tech For Palestine data to ensure all statistics are authentic and current.

## Live Data Integration

This application uses **live data from Tech For Palestine APIs** to ensure accuracy and real-time updates:

- **Casualty Data**: Gaza and West Bank death tolls, including children and women
- **Infrastructure Damage**: Schools, hospitals, mosques, churches, and homes destroyed
- **Regular Updates**: Data refreshes every 10 minutes from official sources

### Data Attribution

All casualty and infrastructure data is sourced from:
**[Tech For Palestine](https://data.techforpalestine.org/)**

Tech For Palestine maintains comprehensive, verified datasets on the humanitarian impact in Gaza and the West Bank. Their APIs provide:
- Real-time casualty statistics
- Age and gender breakdowns
- Infrastructure damage tracking
- Daily updated reports from reliable sources

## Features

### Core Mechanics
- **Content Warning System**: Ethical disclosure before interaction
- **Acceptable Losses Ledger**: Satirical counter requiring exactly 100 clicks (1% progress each)
- **Progressive Denial Interface**: Button text evolves from "RECLASSIFY ANOTHER" through denial stages
- **Progressive Darkening**: Visual interface darkens as denial percentage increases
- **Reality Feed**: Live Gaza and West Bank casualty statistics with children breakdown
- **Genocide Revelation**: Legal definition and UN Convention citation at 100% completion
- **AI-Generated Commentary**: Gemini-powered satirical responses that reflect denial mechanisms

### Live Data Display
- **Gaza Statistics**: Total deaths, children killed, women killed, injured
- **West Bank Statistics**: Total deaths and casualties  
- **Last Updated**: Transparency about data freshness with daily updates
- **Authentic Sources**: All data sourced directly from Tech For Palestine APIs

### Educational Content
- **UN Convention on Genocide (Article II)**: Full legal definition and citation
- **Genocide Threshold Education**: Legal framework explaining "in whole or in part"
- **Share Functionality**: UTM-tracked sharing with genocide classification results
- **Analytics Integration**: Google Analytics 4 event tracking for user engagement
- **Internationalization**: Multi-language support (English, Arabic, Spanish, French)

## Technical Implementation

### Frontend
- **React 18** with TypeScript
- **TanStack Query** for data fetching and caching
- **Tailwind CSS** with responsive design and dark theme support
- **Google Analytics 4** integration with comprehensive event tracking
- **Internationalization** support for multiple languages
- **Progressive Web App** features and accessibility compliance
- **Gemini AI Integration** for dynamic satirical content generation

### Backend
- **Express.js** server with TypeScript and comprehensive security headers
- **Live API Integration** with Tech For Palestine endpoints
- **Input Validation** and sanitization for all user data
- **Rate Limiting** and IP-based request filtering
- **Content Security Policy** implementation
- **Error Handling** with structured logging and fallback mechanisms

### Data Flow
1. Backend fetches from Tech For Palestine APIs every 10 minutes
2. Data is cached and served to frontend via REST endpoints
3. Frontend displays live statistics with automatic updates
4. User interactions are logged for analytics (session-based)

## API Endpoints

### Tech For Palestine Integration
- **Summary Data**: `https://data.techforpalestine.org/api/v3/summary.min.json`
- **Infrastructure**: `https://data.techforpalestine.org/api/v3/infrastructure-damaged.min.json`

### Application Endpoints
- `GET /api/now.json` - Current casualty statistics
- `GET /api/infrastructure` - Infrastructure damage data
- `POST /api/reveal-event` - Log genocide classification events

## Installation & Development

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Setup
```bash
# Clone repository
git clone <repository-url>
cd how-many-gaza

# Install dependencies
npm install

# Start development server
npm run dev
```

### Running Tests

Execute the Vitest suite with:

```bash
npm test
```

The application will be available at `http://localhost:5000`

### Environment Variables
- `VITE_GA_MEASUREMENT_ID` - Google Analytics 4 Measurement ID for user analytics
- `GEMINI_API_KEY` - Google Gemini API key for AI-generated satirical content

Tech For Palestine endpoints are publicly accessible and require no authentication.

## Content Warning

This application addresses real-world violence and loss of life. Content includes:
- References to casualties of war
- Dark humor and satirical commentary  
- Discussion of genocide and human rights

**Mental Health Resources:**
- Crisis Text Line: Text HOME to 741741
- National Suicide Prevention Lifeline: 988

## Data Accuracy & Sources

All casualty and infrastructure data comes directly from **Tech For Palestine**, which aggregates information from:
- Palestinian Ministry of Health
- UN Office for the Coordination of Humanitarian Affairs (OCHA)
- Gaza Government Media Office
- Human rights organizations and verified field reports

Data is updated daily and reflects the most current available information.

## Ethical Considerations

This project aims to:
- Educate about the legal definition of genocide
- Highlight the humanitarian crisis through interactive engagement
- Provide factual, verified data from authoritative sources
- Encourage critical thinking about international law and human rights

The satirical approach is intended to provoke reflection on denial mechanisms and threshold discussions surrounding genocide classification.

## Attribution

### Data Source
**Tech For Palestine** - https://data.techforpalestine.org/
*Comprehensive, verified datasets on humanitarian impact in Gaza and West Bank*

### Legal Framework
UN Convention on the Prevention and Punishment of the Crime of Genocide (1948)

## License

This project is open source and available under the MIT License.

## Support

If you encounter technical issues or have questions about the data sources, please refer to the [Tech For Palestine documentation](https://data.techforpalestine.org/) for the most current information on their APIs and data collection methodology.

---

*Data updated: Live from Tech For Palestine APIs*
*Application version: 1.0.0*
*Last modified: June 2025*