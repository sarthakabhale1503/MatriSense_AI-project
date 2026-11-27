import { TrendingUp, Baby } from 'lucide-react';
import { t } from '../translations/translations';
import { Language } from '../context/AppContext';
import { NewbornData } from '../data/mockData';

interface BabyWeightTrackingProps {
  newbornData: NewbornData;
  language: Language;
}

export function BabyWeightTracking({ newbornData, language }: BabyWeightTrackingProps) {
  const birthWeight = newbornData.weightHistory[0]?.weight || newbornData.weight;
  const currentWeight = newbornData.weight;
  const weightGain = currentWeight - birthWeight;
  const weightGainPercentage = ((weightGain / birthWeight) * 100).toFixed(1);

  // Calculate max weight for scaling
  const maxWeight = Math.max(...newbornData.weightHistory.map(w => w.weight)) + 0.2;
  const minWeight = Math.min(...newbornData.weightHistory.map(w => w.weight)) - 0.2;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-xl mb-6 flex items-center gap-2" style={{ fontWeight: 600 }}>
        <Baby className="w-6 h-6 text-blue-500" />
        {t('babyWeightTracking', language)}
      </h3>

      {/* Weight Summary Cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="p-4 bg-blue-50 rounded-lg text-center">
          <p className="text-xs text-gray-600 mb-1">{t('birthWeight', language)}</p>
          <p className="text-2xl text-blue-600" style={{ fontWeight: 700 }}>{birthWeight} kg</p>
        </div>
        <div className="p-4 bg-green-50 rounded-lg text-center">
          <p className="text-xs text-gray-600 mb-1">{t('currentWeight', language)}</p>
          <p className="text-2xl text-green-600" style={{ fontWeight: 700 }}>{currentWeight} kg</p>
        </div>
        <div className="p-4 bg-purple-50 rounded-lg text-center">
          <p className="text-xs text-gray-600 mb-1">{t('weightGain', language)}</p>
          <div className="flex items-center justify-center gap-1">
            <TrendingUp className="w-4 h-4 text-purple-600" />
            <p className="text-2xl text-purple-600" style={{ fontWeight: 700 }}>+{weightGain.toFixed(1)} kg</p>
          </div>
          <p className="text-xs text-purple-600 mt-1">({weightGainPercentage}%)</p>
        </div>
      </div>

      {/* Weight Progress Chart */}
      <div className="mb-4">
        <p className="text-sm text-gray-600 mb-3" style={{ fontWeight: 600 }}>{t('weeklyProgress', language)}</p>
        <div className="relative h-48 bg-gradient-to-t from-blue-50 to-transparent rounded-lg p-4">
          {/* Y-axis labels */}
          <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-500">
            <span>{maxWeight.toFixed(1)}</span>
            <span>{((maxWeight + minWeight) / 2).toFixed(1)}</span>
            <span>{minWeight.toFixed(1)}</span>
          </div>

          {/* Chart area */}
          <div className="ml-8 h-full relative">
            {/* Grid lines */}
            <div className="absolute inset-0 flex flex-col justify-between">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="border-t border-gray-200"></div>
              ))}
            </div>

            {/* Weight line */}
            <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
              <polyline
                fill="none"
                stroke="#3b82f6"
                strokeWidth="3"
                points={newbornData.weightHistory
                  .map((record, i) => {
                    const x = (i / (newbornData.weightHistory.length - 1)) * 100;
                    const y = ((maxWeight - record.weight) / (maxWeight - minWeight)) * 100;
                    return `${x}%,${y}%`;
                  })
                  .join(' ')}
              />
            </svg>

            {/* Data points */}
            {newbornData.weightHistory.map((record, i) => {
              const x = (i / (newbornData.weightHistory.length - 1)) * 100;
              const y = ((maxWeight - record.weight) / (maxWeight - minWeight)) * 100;
              return (
                <div
                  key={i}
                  className="absolute w-3 h-3 bg-blue-500 rounded-full border-2 border-white shadow-lg"
                  style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}
                  title={`Week ${record.weekNumber}: ${record.weight} kg`}
                ></div>
              );
            })}
          </div>

          {/* X-axis labels */}
          <div className="absolute bottom-0 left-8 right-0 flex justify-between text-xs text-gray-500 mt-2">
            {newbornData.weightHistory.map((record, i) => (
              <span key={i}>{t('week', language)} {record.weekNumber}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Weight History Table */}
      <div className="mt-6">
        <p className="text-sm text-gray-600 mb-3" style={{ fontWeight: 600 }}>Weight History</p>
        <div className="space-y-2">
          {newbornData.weightHistory.slice().reverse().map((record, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600" style={{ fontWeight: 600 }}>
                  W{record.weekNumber}
                </div>
                <div>
                  <p className="text-sm" style={{ fontWeight: 600 }}>{record.weight} kg</p>
                  <p className="text-xs text-gray-500">
                    {new Date(record.date).toLocaleDateString(language === 'en' ? 'en-US' : 'hi-IN', {
                      month: 'short',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </div>
              {i < newbornData.weightHistory.length - 1 && (
                <div className="text-sm text-green-600">
                  +{(newbornData.weightHistory[newbornData.weightHistory.length - 1 - i].weight - 
                     newbornData.weightHistory[newbornData.weightHistory.length - 2 - i].weight).toFixed(2)} kg
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
