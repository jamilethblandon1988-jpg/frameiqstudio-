import { useI18n } from '../lib/i18n';

const LANGS = [
  { code: 'en', label: 'EN', flag: '🇺🇸' },
  { code: 'es', label: 'ES', flag: '🇪🇸' },
];

export default function LanguageSwitcher() {
  const { lang, setLang } = useI18n();

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 2, background: '#F3F4F6', borderRadius: 8, padding: '3px 4px', border: '1px solid #E5E7EB' }}>
      {LANGS.map((l) => (
        <button
          key={l.code}
          onClick={() => setLang(l.code)}
          style={{
            display: 'flex', alignItems: 'center', gap: 4,
            padding: '3px 8px', borderRadius: 6, border: 'none', cursor: 'pointer',
            background: lang === l.code ? '#FFFFFF' : 'transparent',
            boxShadow: lang === l.code ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
            fontSize: 12, fontWeight: lang === l.code ? 700 : 500,
            color: lang === l.code ? '#111827' : '#6B7280',
            transition: 'all 0.15s ease',
            fontFamily: "'Inter', sans-serif",
          }}
        >
          <span style={{ fontSize: 13 }}>{l.flag}</span>
          {l.label}
        </button>
      ))}
    </div>
  );
}