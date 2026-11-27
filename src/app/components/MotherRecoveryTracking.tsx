import { Heart, TrendingUp, AlertTriangle } from 'lucide-react';
import { t } from '../translations/translations';
import { Language } from '../context/AppContext';
import { Mother } from '../data/mockData';

interface MotherRecoveryTrackingProps {
  mother: Mother;
  language: Language;
}

export function MotherRecoveryTracking({ mother, language }: MotherRecoveryTrackingProps) {
  const latestRecord = mother.postnatalHealthRecords?.[0];
  
  const getPainLevelColor = (pain: number) => {
    if (pain <= 2) return 'bg-green-500';
    if (pain <= 5) return 'bg-yellow-500';
    if (pain <= 7) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const getPainLevelText = (pain: number) => {
    if (pain === 0) return t('noPain', language);
    if (pain <= 3) return t('mildPain', language);
    if (pain <= 7) return t('moderatePain', language);
    return t('severePain', language);
  };

  const getMentalHealthColor = (score: number) => {
    if (score >= 8) return 'bg-green-100 text-green-700 border-green-300';
    if (score >= 6) return 'bg-blue-100 text-blue-700 border-blue-300';
    if (score >= 4) return 'bg-yellow-100 text-yellow-700 border-yellow-300';
    return 'bg-red-100 text-red-700 border-red-300';
  };

  const getMentalHealthText = (score: number) => {
    if (score >= 8) return t('excellent', language);
    if (score >= 6) return t('good', language);
    if (score >= 4) return t('fair', language);
    if (score >= 2) return t('needsSupport', language);
    return t('urgent', language);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-xl mb-6 flex items-center gap-2" style={{ fontWeight: 600 }}>
        <Heart className="w-6 h-6 text-pink-500" />
        Mother Recovery Tracking
      </h3>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Delivery Type & Pain Level */}
        <div className="space-y-4">
          {/* Delivery Type */}
          <div className="p-4 bg-purple-50 rounded-lg border-2 border-purple-200">
            <p className="text-sm text-gray-600 mb-2">{t('deliveryType', language)}</p>
            <p className="text-lg" style={{ fontWeight: 600 }}>
              {mother.deliveryType === 'normal' ? t('normalDelivery', language) : t('cSectionDelivery', language)}
            </p>
          </div>

          {/* Pain Level */}
          {latestRecord?.painLevel !== undefined && (
            <div className="p-4 bg-white rounded-lg border-2 border-gray-200">
              <p className="text-sm text-gray-600 mb-3">{t('painLevel', language)}</p>
              <div className="flex items-center gap-4 mb-3">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center ${getPainLevelColor(latestRecord.painLevel)}`}>
                  <span className="text-2xl text-white" style={{ fontWeight: 700 }}>{latestRecord.painLevel}</span>
                </div>
                <div>
                  <p style={{ fontWeight: 600 }}>{getPainLevelText(latestRecord.painLevel)}</p>
                  <p className="text-xs text-gray-500">{t('painScale', language)}</p>
                </div>
              </div>
              {/* Pain Scale Visual */}
              <div className="flex gap-1">
                {[...Array(10)].map((_, i) => (
                  <div
                    key={i}
                    className={`flex-1 h-2 rounded ${
                      i < latestRecord.painLevel
                        ? getPainLevelColor(latestRecord.painLevel)
                        : 'bg-gray-200'
                    }`}
                  ></div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Mental Health Check */}
        {mother.mentalHealthScore !== undefined && (
          <div className={`p-6 rounded-lg border-2 ${getMentalHealthColor(mother.mentalHealthScore)}`}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm mb-2">{t('mentalHealthCheck', language)}</p>
                <p className="text-xs text-gray-600">{t('postpartumDepressionScreening', language)}</p>
              </div>
              {mother.mentalHealthScore < 4 && (
                <AlertTriangle className="w-6 h-6 text-red-600" />
              )}
            </div>
            
            <div className="flex items-center gap-4 mb-4">
              <div className="w-20 h-20 rounded-full bg-white/50 flex items-center justify-center">
                <span className="text-3xl" style={{ fontWeight: 700 }}>{mother.mentalHealthScore}/10</span>
              </div>
              <div>
                <p className="text-lg mb-1" style={{ fontWeight: 600 }}>
                  {getMentalHealthText(mother.mentalHealthScore)}
                </p>
                <p className="text-xs">
                  {t('lastCheck', language)}: {mother.lastMentalHealthCheck ? new Date(mother.lastMentalHealthCheck).toLocaleDateString(language === 'en' ? 'en-US' : 'hi-IN', { month: 'short', day: 'numeric' }) : 'N/A'}
                </p>
              </div>
            </div>

            {mother.mentalHealthScore < 6 && (
              <div className="mt-4 p-3 bg-white/50 rounded-lg">
                <p className="text-sm" style={{ fontWeight: 600 }}>⚠️ {t('contactAsha', language)}</p>
                <p className="text-xs mt-1">Professional support recommended</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
