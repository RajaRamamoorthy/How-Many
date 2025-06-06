import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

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
        title: "Official Denial Console",
        subtitle: "Classification pending review",
        counter: "CIVILIAN DEATHS DISMISSED",
        progress: "Progress: {{percent}}%",
        livesFormat: "{{dismissed}} / {{total}} lives denied ({{percent}}%)",
        buttons: {
          stillNot: "Still Not Genocide",
          keepDismissing: "Keep Dismissing", 
          almostAcceptable: "Almost Acceptable",
          oneMassGrave: "One More Mass Grave?",
          complete: "CLASSIFICATION COMPLETE"
        }
      },
      
      // Reality Feed
      realityFeed: {
        title: "Reality Feed",
        subtitle: "Live data from Gaza Strip & West Bank",
        gazaDeaths: "Gaza Deaths",
        gazaChildrenDeaths: "Gaza Children Deaths",
        westBankDeaths: "West Bank Deaths", 
        lastUpdated: "Last Updated",
        infrastructureTitle: "What's Been Flattened",
        dataAttribution: "Data: Tech For Palestine, updated {{date}}"
      },
      
      // Footer
      footer: {
        attribution: "Live data ©️ Tech For Palestine –"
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
  },
  ar: {
    translation: {
      // Header
      title: "كم عدد الآخرين؟",
      subtitle: "نظام تصنيف ضحايا غزة",
      
      // Content Warning Modal
      contentWarning: {
        title: "تحذير المحتوى",
        description: "يحتوي هذا التطبيق على إحصائيات صادمة حول الضحايا المدنيين في غزة. قد يكون المحتوى مؤذيًا وهو مخصص لأغراض تعليمية حول الأزمة الإنسانية المستمرة.",
        accept: "أفهم",
        reject: "مغادرة"
      },
      
      // Denial Console
      denialConsole: {
        title: "وحدة التحكم الرسمية للإنكار",
        subtitle: "التصنيف قيد المراجعة",
        counter: "وفيات المدنيين المُرفوضة",
        progress: "التقدم: {{percent}}%",
        livesFormat: "{{dismissed}} / {{total}} حياة مُنكرة ({{percent}}%)",
        buttons: {
          stillNot: "ما زالت ليست إبادة جماعية",
          keepDismissing: "استمر في الرفض",
          almostAcceptable: "مقبول تقريباً",
          oneMassGrave: "مقبرة جماعية أخرى؟",
          complete: "اكتمل التصنيف"
        }
      },
      
      // Reality Feed
      realityFeed: {
        title: "تغذية الواقع",
        subtitle: "بيانات حية من قطاع غزة والضفة الغربية",
        gazaDeaths: "وفيات غزة",
        gazaChildrenDeaths: "وفيات أطفال غزة",
        westBankDeaths: "وفيات الضفة الغربية",
        lastUpdated: "آخر تحديث",
        infrastructureTitle: "ما تم تدميره",
        dataAttribution: "البيانات: تك فور فلسطين، محدثة {{date}}"
      },
      
      // Footer
      footer: {
        attribution: "بيانات حية ©️ تك فور فلسطين –"
      },
      
      // Satirical Messages (samples)
      satirical: {
        resourceOptimization: "إنها مبادرة 'تحسين الموارد'، وليس إبادة جماعية.",
        populationManagement: "مبادرات إدارة سكانية قوية.",
        culturalRestructuring: "إنها 'إعادة هيكلة ثقافية'، وليس إبادة جماعية."
      },
      
      // Infrastructure Facts
      infrastructure: {
        schoolsDestroyed: "إغلاق {{count}} مدرسة يعطل التعليم لآلاف الطلاب",
        hospitalsDestroyed: "تدمير {{count}} مستشفى يشل الوصول للرعاية الصحية",
        mosquesDestroyed: "تدمير {{count}} مسجد يؤثر على الحياة الدينية",
        churchesDestroyed: "تضرر {{count}} كنيسة يؤثر على المجتمعات الدينية",
        homesDestroyed: "تدمير {{count}} منزل يسبب نزوحاً جماعياً"
      }
    }
  },
  he: {
    translation: {
      // Header
      title: "כמה?",
      subtitle: "מערכת סיווג נפגעים בעזה",
      
      // Content Warning Modal
      contentWarning: {
        title: "אזהרת תוכן",
        description: "יישום זה מכיל סטטיסטיקות קשות על נפגעים אזרחיים בעזה. התוכן עלול להיות מטריד ומיועד למטרות חינוכיות על המשבר ההומניטרי המתמשך.",
        accept: "אני מבין/ה",
        reject: "עזיבה"
      },
      
      // Denial Console
      denialConsole: {
        title: "קונסולת הכחשה רשמית",
        subtitle: "סיווג בבדיקה",
        counter: "מקרי מוות אזרחיים שנדחו",
        progress: "התקדמות: {{percent}}%",
        livesFormat: "{{dismissed}} / {{total}} חיים שנכחדו ({{percent}}%)",
        buttons: {
          stillNot: "עדיין לא רצח עם",
          keepDismissing: "המשך לדחות",
          almostAcceptable: "כמעט מקובל",
          oneMassGrave: "עוד קבר אחים אחד?",
          complete: "הסיווג הושלם"
        }
      },
      
      // Reality Feed
      realityFeed: {
        title: "פיד מציאות",
        subtitle: "נתונים חיים מרצועת עזה והגדה המערבית",
        gazaDeaths: "מקרי מוות בעזה",
        gazaChildrenDeaths: "מקרי מוות ילדים בעזה",
        westBankDeaths: "מקרי מוות בגדה המערבית",
        lastUpdated: "עודכן לאחרונה",
        infrastructureTitle: "מה נהרס",
        dataAttribution: "נתונים: טק פור פלסטין, עודכן {{date}}"
      },
      
      // Footer
      footer: {
        attribution: "נתונים חיים ©️ טק פור פלסטין –"
      },
      
      // Satirical Messages (samples)
      satirical: {
        resourceOptimization: "זו יוזמת 'אופטימיזציה של משאבים', לא רצח עם.",
        populationManagement: "יוזמות ניהול אוכלוסין אגרסיביות.",
        culturalRestructuring: "זו 'שיקום תרבותי', לא רצח עם."
      },
      
      // Infrastructure Facts
      infrastructure: {
        schoolsDestroyed: "סגירת {{count}} בתי ספר משבשת חינוך לאלפים",
        hospitalsDestroyed: "הרס {{count}} בתי חולים משתק גישה לבריאות",
        mosquesDestroyed: "הרס {{count}} מסגדים משפיע על החיים הדתיים",
        churchesDestroyed: "פגיעה ב-{{count}} כנסיות משפיעה על קהילות דתיות",
        homesDestroyed: "הרס {{count}} בתים גורם לעקירה המונית"
      }
    }
  },
  es: {
    translation: {
      // Header
      title: "¿Cuántos?",
      subtitle: "Sistema de Clasificación de Víctimas de Gaza",
      
      // Content Warning Modal
      contentWarning: {
        title: "Advertencia de Contenido",
        description: "Esta aplicación contiene estadísticas gráficas sobre víctimas civiles en Gaza. El contenido puede ser perturbador y está destinado a fines educativos sobre la crisis humanitaria en curso.",
        accept: "Entiendo",
        reject: "Salir"
      },
      
      // Denial Console
      denialConsole: {
        title: "Consola Oficial de Negación",
        subtitle: "Clasificación pendiente de revisión",
        counter: "MUERTES CIVILES DESCARTADAS",
        progress: "Progreso: {{percent}}%",
        livesFormat: "{{dismissed}} / {{total}} vidas negadas ({{percent}}%)",
        buttons: {
          stillNot: "Aún No Es Genocidio",
          keepDismissing: "Seguir Descartando",
          almostAcceptable: "Casi Aceptable",
          oneMassGrave: "¿Una Fosa Común Más?",
          complete: "CLASIFICACIÓN COMPLETA"
        }
      },
      
      // Reality Feed
      realityFeed: {
        title: "Feed de Realidad",
        subtitle: "Datos en vivo de la Franja de Gaza y Cisjordania",
        gazaDeaths: "Muertes en Gaza",
        gazaChildrenDeaths: "Muertes de Niños en Gaza",
        westBankDeaths: "Muertes en Cisjordania",
        lastUpdated: "Última Actualización",
        infrastructureTitle: "Lo Que Ha Sido Destruido",
        dataAttribution: "Datos: Tech For Palestine, actualizado {{date}}"
      },
      
      // Footer
      footer: {
        attribution: "Datos en vivo ©️ Tech For Palestine –"
      }
    }
  },
  fr: {
    translation: {
      // Header
      title: "Combien ?",
      subtitle: "Système de Classification des Victimes de Gaza",
      
      // Content Warning Modal
      contentWarning: {
        title: "Avertissement de Contenu",
        description: "Cette application contient des statistiques graphiques sur les victimes civiles à Gaza. Le contenu peut être troublant et est destiné à des fins éducatives sur la crise humanitaire en cours.",
        accept: "Je Comprends",
        reject: "Quitter"
      },
      
      // Denial Console
      denialConsole: {
        title: "Console de Déni Officielle",
        subtitle: "Classification en cours d'examen",
        counter: "MORTS CIVILES REJETÉES",
        progress: "Progrès : {{percent}}%",
        livesFormat: "{{dismissed}} / {{total}} vies niées ({{percent}}%)",
        buttons: {
          stillNot: "Toujours Pas un Génocide",
          keepDismissing: "Continuer à Rejeter",
          almostAcceptable: "Presque Acceptable",
          oneMassGrave: "Encore un Charnier ?",
          complete: "CLASSIFICATION TERMINÉE"
        }
      },
      
      // Reality Feed
      realityFeed: {
        title: "Fil de Réalité",
        subtitle: "Données en direct de la Bande de Gaza et de la Cisjordanie",
        gazaDeaths: "Morts à Gaza",
        gazaChildrenDeaths: "Morts d'Enfants à Gaza",
        westBankDeaths: "Morts en Cisjordanie",
        lastUpdated: "Dernière Mise à Jour",
        infrastructureTitle: "Ce Qui a Été Détruit",
        dataAttribution: "Données : Tech For Palestine, mis à jour {{date}}"
      },
      
      // Footer
      footer: {
        attribution: "Données en direct ©️ Tech For Palestine –"
      }
    }
  },
  de: {
    translation: {
      // Header
      title: "Wie Viele?",
      subtitle: "Gaza-Opfer-Klassifizierungssystem",
      
      // Content Warning Modal
      contentWarning: {
        title: "Inhaltswarnung",
        description: "Diese Anwendung enthält grafische Statistiken über zivile Opfer in Gaza. Der Inhalt kann verstörend sein und dient Bildungszwecken über die anhaltende humanitäre Krise.",
        accept: "Ich Verstehe",
        reject: "Verlassen"
      },
      
      // Denial Console
      denialConsole: {
        title: "Offizielle Verweigerungs-Konsole",
        subtitle: "Klassifizierung unter Überprüfung",
        counter: "VERWORFENE ZIVILE TODESFÄLLE",
        progress: "Fortschritt: {{percent}}%",
        livesFormat: "{{dismissed}} / {{total}} Leben verweigert ({{percent}}%)",
        buttons: {
          stillNot: "Immer Noch Kein Völkermord",
          keepDismissing: "Weiter Verwerfen",
          almostAcceptable: "Fast Akzeptabel",
          oneMassGrave: "Noch Ein Massengrab?",
          complete: "KLASSIFIZIERUNG ABGESCHLOSSEN"
        }
      },
      
      // Reality Feed
      realityFeed: {
        title: "Realitäts-Feed",
        subtitle: "Live-Daten aus dem Gazastreifen und dem Westjordanland",
        gazaDeaths: "Gaza-Todesfälle",
        gazaChildrenDeaths: "Gaza-Kinder-Todesfälle",
        westBankDeaths: "Westjordanland-Todesfälle",
        lastUpdated: "Zuletzt Aktualisiert",
        infrastructureTitle: "Was Zerstört Wurde",
        dataAttribution: "Daten: Tech For Palestine, aktualisiert {{date}}"
      },
      
      // Footer
      footer: {
        attribution: "Live-Daten ©️ Tech For Palestine –"
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: false,
    
    interpolation: {
      escapeValue: false,
    },
    
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    },
  });

export default i18n;