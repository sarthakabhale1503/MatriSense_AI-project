import { useNavigate } from 'react-router';
import { User, Users, Building2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../translations/translations';
import { LanguageSelector } from '../components/LanguageSelector';

export function Login() {
  const navigate = useNavigate();
  const { language } = useApp();

  const roleCards = [
    {
      title: t('motherLogin', language),
      icon: User,
      gradient: 'from-pink-400 to-pink-600',
      path: '/mother-login',
      description: t('trackPregnancy', language),
    },
    {
      title: t('ashaWorkerLogin', language),
      icon: Users,
      gradient: 'from-green-400 to-green-600',
      path: '/asha-login',
      description: t('manageHealth', language),
    },
    {
      title: t('governmentLogin', language),
      icon: Building2,
      gradient: 'from-blue-400 to-blue-600',
      path: '/government-login',
      description: t('monitorAnalytics', language),
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center p-4">
      <div className="max-w-5xl w-full">
        {/* Language Selector */}
        <div className="flex justify-end mb-6">
          <div className="bg-white rounded-lg p-2 shadow-md">
            <LanguageSelector variant="login" />
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-green-500 rounded-2xl flex items-center justify-center shadow-lg">
              <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
          </div>
          <h1 className="text-5xl mb-2" style={{ fontWeight: 700 }}>{t('appName', language)}</h1>
          <p className="text-xl text-gray-600">{t('tagline', language)}</p>
        </div>

        {/* Role Selection Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {roleCards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.title}
                onClick={() => navigate(card.path)}
                className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className={`w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br ${card.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl mb-2" style={{ fontWeight: 600 }}>{card.title}</h3>
                <p className="text-gray-600">{card.description}</p>
                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-gray-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-500 text-sm">
          <p>Powered by AI • Securing Maternal Health Since 2026</p>
        </div>
      </div>
    </div>
  );
}