import { useTranslation } from 'react-i18next';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Globe } from 'lucide-react';
import { trackLanguageChange } from '../lib/analytics';

const languages = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية' },
  { code: 'he', name: 'Hebrew', nativeName: 'עברית' },
  { code: 'es', name: 'Spanish', nativeName: 'Español' },
  { code: 'fr', name: 'French', nativeName: 'Français' },
  { code: 'de', name: 'German', nativeName: 'Deutsch' }
];

export default function LanguageSelector() {
  const { i18n } = useTranslation();

  const handleLanguageChange = (languageCode: string) => {
    i18n.changeLanguage(languageCode);
    // Update document direction for RTL languages
    document.documentElement.dir = ['ar', 'he'].includes(languageCode) ? 'rtl' : 'ltr';
    // Track language change for analytics
    trackLanguageChange(languageCode);
  };

  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0];

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      <Globe size={16} color="var(--text-muted)" />
      <Select value={i18n.language} onValueChange={handleLanguageChange}>
        <SelectTrigger 
          style={{ 
            width: '120px', 
            fontSize: '0.875rem',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border)',
            color: 'var(--text-primary)',
            position: 'relative',
            zIndex: 1000
          }}
        >
          <SelectValue placeholder="Language">
            {currentLanguage.nativeName}
          </SelectValue>
        </SelectTrigger>
        <SelectContent style={{ 
          zIndex: 9999,
          position: 'fixed',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border)',
          boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
          borderRadius: '6px'
        }}>
          {languages.map((language) => (
            <SelectItem key={language.code} value={language.code}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                <span style={{ fontWeight: '500' }}>{language.nativeName}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{language.name}</span>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}