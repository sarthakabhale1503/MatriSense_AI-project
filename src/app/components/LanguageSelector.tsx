import { Globe } from 'lucide-react';
import { useApp, Language } from '../context/AppContext';

interface LanguageSelectorProps {
  variant?: 'navbar' | 'login';
}

export function LanguageSelector({ variant = 'navbar' }: LanguageSelectorProps) {
  const { language, setLanguage } = useApp();

  const languages: { code: Language; name: string; nativeName: string }[] = [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
    { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
  ];

  if (variant === 'login') {
    return (
      <div className="flex items-center gap-2 mb-6">
        <Globe className="w-5 h-5 text-gray-600" />
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value as Language)}
          className="px-4 py-2 border-2 border-gray-200 rounded-lg bg-white focus:border-blue-500 focus:outline-none"
        >
          {languages.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.nativeName}
            </option>
          ))}
        </select>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Globe className="w-5 h-5" />
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value as Language)}
        className="px-3 py-1.5 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white/50"
      >
        {languages.map((lang) => (
          <option key={lang.code} value={lang.code} className="text-gray-900">
            {lang.nativeName}
          </option>
        ))}
      </select>
    </div>
  );
}
