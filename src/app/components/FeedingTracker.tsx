import { Milk, Clock } from 'lucide-react';
import { t } from '../translations/translations';
import { Language } from '../context/AppContext';
import { NewbornData } from '../data/mockData';

interface FeedingTrackerProps {
  newbornData: NewbornData;
  language: Language;
}

export function FeedingTracker({ newbornData, language }: FeedingTrackerProps) {
  const getFeedingIcon = (type: 'breastfeeding' | 'formula' | 'mixed') => {
    return '🍼';
  };

  const getFeedingColor = (type: 'breastfeeding' | 'formula' | 'mixed') => {
    switch (type) {
      case 'breastfeeding': return 'bg-pink-50 border-pink-300 text-pink-700';
      case 'formula': return 'bg-blue-50 border-blue-300 text-blue-700';
      case 'mixed': return 'bg-purple-50 border-purple-300 text-purple-700';
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-xl mb-6 flex items-center gap-2" style={{ fontWeight: 600 }}>
        <Milk className="w-6 h-6 text-pink-500" />
        {t('feedingTracker', language)}
      </h3>

      {/* Feeding Summary */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-4 bg-gradient-to-br from-pink-50 to-purple-50 rounded-lg">
          <p className="text-sm text-gray-600 mb-1">{t('feedingStatus', language)}</p>
          <p className="text-lg" style={{ fontWeight: 600 }}>
            {newbornData.feedingStatus === 'breastfeeding' ? t('breastfeeding', language) : 
             newbornData.feedingStatus === 'formula' ? t('formulaFeeding', language) : 
             t('mixedFeeding', language)}
          </p>
        </div>
        <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg">
          <p className="text-sm text-gray-600 mb-1">{t('todayFeedings', language)}</p>
          <p className="text-3xl text-blue-600" style={{ fontWeight: 700 }}>
            {newbornData.feedingHistory?.length || 0}
          </p>
        </div>
      </div>

      {/* Sleep Pattern */}
      <div className="p-4 mb-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border-2 border-indigo-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 mb-1">{t('sleepPattern', language)}</p>
            <p className="text-2xl text-indigo-600" style={{ fontWeight: 700 }}>
              {newbornData.sleepHours} {t('hoursPerDay', language)}
            </p>
          </div>
          <div className="text-5xl">💤</div>
        </div>
        <div className="mt-3 flex gap-1">
          {[...Array(24)].map((_, i) => (
            <div
              key={i}
              className={`flex-1 h-2 rounded ${
                i < newbornData.sleepHours ? 'bg-indigo-500' : 'bg-gray-200'
              }`}
            ></div>
          ))}
        </div>
      </div>

      {/* Today's Feeding Log */}
      {newbornData.feedingHistory && newbornData.feedingHistory.length > 0 && (
        <div>
          <p className="text-sm text-gray-600 mb-3" style={{ fontWeight: 600 }}>
            {t('todayFeedings', language)}
          </p>
          <div className="space-y-3">
            {newbornData.feedingHistory.map((feeding, i) => (
              <div
                key={i}
                className={`p-4 rounded-lg border-2 ${getFeedingColor(feeding.type)}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">{getFeedingIcon(feeding.type)}</div>
                    <div>
                      <p style={{ fontWeight: 600 }}>
                        {feeding.type === 'breastfeeding' ? t('breastfeeding', language) :
                         feeding.type === 'formula' ? t('formulaFeeding', language) :
                         t('mixedFeeding', language)}
                      </p>
                      <p className="text-xs text-gray-600">{feeding.time}</p>
                    </div>
                  </div>
                  {feeding.duration && (
                    <div className="flex items-center gap-1 text-sm">
                      <Clock className="w-4 h-4" />
                      <span style={{ fontWeight: 600 }}>{feeding.duration} {t('minutes', language)}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Feeding Tips */}
      <div className="mt-6 p-4 bg-yellow-50 rounded-lg border-2 border-yellow-200">
        <p className="text-sm" style={{ fontWeight: 600 }}>💡 Feeding Tips</p>
        <ul className="mt-2 space-y-1 text-xs text-gray-700">
          <li>• Feed every 2-3 hours for newborns</li>
          <li>• Look for hunger cues: rooting, sucking</li>
          <li>• Burp baby after feeding</li>
          <li>• Track wet diapers (6-8 per day is normal)</li>
        </ul>
      </div>
    </div>
  );
}
