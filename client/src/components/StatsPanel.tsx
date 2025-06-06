import { useTranslation } from 'react-i18next';

interface StatProps {
  label: string;
  value: string | number;
  isDate?: boolean;
  isChildren?: boolean;
}

function Stat({ label, value, isDate, isChildren }: StatProps) {
  const displayValue = isDate 
    ? new Date(value).toLocaleDateString()
    : typeof value === 'number' 
      ? value.toLocaleString() 
      : value;

  return (
    <div className="stat-item">
      <span className="stat-label">{label}</span>
      <span className={`stat-value ${isChildren ? 'children' : ''}`}>
        {displayValue}
      </span>
    </div>
  );
}

interface StatsPanelProps {
  data: {
    gazaDeaths: number;
    gazaChildren: number;
    wbDeaths: number;
    lastUpdated: string;
    infra: string[];
    infraLastUpdated?: string;
  };
}

export default function StatsPanel({ data }: StatsPanelProps) {
  const { t } = useTranslation();

  return (
    <>
      {/* Mobile: Accordion */}
      <details className="lg:hidden">
        <summary className="panel-header cursor-pointer select-none">
          <h2 className="panel-title inline">▼ Ground Truth Data</h2>
          <p className="panel-subtitle">Live figures from Gaza Strip & West Bank</p>
        </summary>
        <div className="accordion-content">
          <div className="casualty-stats">
            <Stat label={t('realityFeed.gazaDeaths')} value={data.gazaDeaths} />
            <Stat label={t('realityFeed.gazaChildrenDeaths')} value={data.gazaChildren} isChildren />
            <Stat label={t('realityFeed.westBankDeaths')} value={data.wbDeaths} />
            <Stat label={t('realityFeed.lastUpdated')} value={data.lastUpdated} isDate />
          </div>
          <div className="infrastructure-feed">
            <h3 style={{ fontSize: '1rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
              {t('realityFeed.infrastructureTitle')}
            </h3>
            <div className="feed-ticker max-h-[35vh] overflow-y-auto pr-1">
              {data.infra.map((fact, index) => (
                <div key={index} className="ticker-item border-t border-zinc-700 pt-2 first:border-t-0 first:pt-0">
                  {fact}
                </div>
              ))}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '1rem' }}>
              Data: Tech For Palestine, updated {data.infraLastUpdated}
            </div>
          </div>
        </div>
      </details>

      {/* Desktop: Always Visible */}
      <div className="hidden lg:block">
        <div className="panel-header">
          <h2 className="panel-title">Ground Truth Data</h2>
          <p className="panel-subtitle">Live figures from Gaza Strip & West Bank</p>
        </div>
        <div className="casualty-stats">
          <Stat label={t('realityFeed.gazaDeaths')} value={data.gazaDeaths} />
          <Stat label={t('realityFeed.gazaChildrenDeaths')} value={data.gazaChildren} isChildren />
          <Stat label={t('realityFeed.westBankDeaths')} value={data.wbDeaths} />
          <Stat label={t('realityFeed.lastUpdated')} value={data.lastUpdated} isDate />
        </div>
        <div className="infrastructure-feed">
          <h3 style={{ fontSize: '1rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
            {t('realityFeed.infrastructureTitle')}
          </h3>
          <div className="feed-ticker max-h-[35vh] overflow-y-auto pr-1">
            {data.infra.map((fact, index) => (
              <div key={index} className="ticker-item border-t border-zinc-700 pt-2 first:border-t-0 first:pt-0">
                {fact}
              </div>
            ))}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '1rem' }}>
            Data: Tech For Palestine, updated {data.infraLastUpdated}
          </div>
        </div>
      </div>
    </>
  );
}