# How Many? - Tech For Palestine Live Edition

A satirical Progressive Web App using dark comedy clicker mechanics to educate about Gaza casualties and genocide definition, powered by live data from Tech For Palestine.

## Overview

"How Many?" is an interactive educational tool that uses dark humor and game mechanics to address the ongoing humanitarian crisis in Gaza and the West Bank. The application fetches real-time casualty data and infrastructure damage statistics to provide an unfiltered view of the situation.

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
- **Denial Counter**: Satirical clicker interface that progresses toward genocide recognition
- **Progressive Darkening**: Visual interface changes as the counter increases
- **Reality Feed**: Live casualty statistics displayed alongside the interactive elements
- **Genocide Classification**: Educational reveal when threshold is reached

### Live Data Display
- **Gaza Statistics**: Total deaths, children killed, women killed, injured
- **West Bank Statistics**: Total deaths and casualties
- **Infrastructure Ticker**: Rotating display of destroyed civilian infrastructure
- **Last Updated**: Transparency about data freshness

### Educational Content
- UN Convention on Genocide (Article II) citation
- Legal thresholds and definitions
- Mental health resources and crisis support
- Permanent attribution to data sources

## Technical Implementation

### Frontend
- **React 18** with TypeScript
- **TanStack Query** for data fetching and caching
- **Tailwind CSS** for responsive design
- **Accessibility Features**: Screen reader support, reduced motion options

### Backend
- **Express.js** server with TypeScript
- **Live API Integration** with Tech For Palestine endpoints
- **Error Handling** and fallback mechanisms
- **CORS Configuration** for cross-origin requests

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

The application will be available at `http://localhost:5000`

### Environment Variables
No API keys required - Tech For Palestine endpoints are publicly accessible.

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