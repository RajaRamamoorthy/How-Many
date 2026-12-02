import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Header
      title: "HOW MANY MORE?",
      subtitle: "Gaza Casualty Classification System",
      
      // Content Warning Modal
      contentWarning: {
        title: "Content Warning",
        description: "This application contains graphic statistics about civilian casualties in Gaza. The content may be disturbing and is intended for educational purposes about the ongoing humanitarian crisis.",
        accept: "I Understand",
        reject: "Leave"
      },
      
      // Denial Console
      denialConsole: {
        title: "Acceptable Losses Ledger",
        subtitle: "Genocide threshold disputed",
        counter: "Lives reclassified",
        livesFormat: "of {{total}} killed, marked \"acceptable\" ({{percent}}%)",
        buttons: {
          stillNot: "RECLASSIFY ANOTHER",
          keepDismissing: "Dispute the Figures",
          almostAcceptable: "Almost Acceptable",
          oneMassGrave: "One More Mass Grave?",
          complete: "CLASSIFICATION COMPLETE"
        }
      },
      
      // Reality Feed
      realityFeed: {
        title: "Reality Feed",
        subtitle: "Live data from Gaza Strip & West Bank",
        gazaDeaths: "Killed in Gaza",
        gazaChildrenDeaths: "Children killed in Gaza",
        westBankDeaths: "Killed in the West Bank",
        infrastructureTitle: "What's Been Flattened",
        dataAttribution: "Source: Tech For Palestine, last updated {{date}}"
      },
      
      // Footer
      footer: {
        attribution: "Live data from Tech For Palestine"
      },
      
      // Satirical Messages (samples)
      satirical: {
        resourceOptimization: "It's a 'resource optimization' initiative, not genocide.",
        populationManagement: "Aggressive population management initiatives.",
        culturalRestructuring: "It's a 'cultural restructuring', not genocide."
      },
      
      // Infrastructure Facts
      infrastructure: {
        schoolsDestroyed: "{{count}} school closures disrupt education for thousands",
        hospitalsDestroyed: "{{count}} hospitals destroyed, crippling healthcare access",
        mosquesDestroyed: "{{count}} mosques destroyed impact religious life",
        churchesDestroyed: "{{count}} churches affected religious communities",
        homesDestroyed: "{{count}} homes destroyed, causing mass displacement"
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    debug: false,
    
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;