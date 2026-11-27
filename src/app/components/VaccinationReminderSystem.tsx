import { Syringe, Calendar, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { t } from '../translations/translations';
import { Language } from '../context/AppContext';
import { NewbornData } from '../data/mockData';

interface VaccinationReminderSystemProps {
  newbornData: NewbornData;
  language: Language;
}

export function VaccinationReminderSystem({ newbornData, language }: VaccinationReminderSystemProps) {
  const calculateDaysUntil = (dateString: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dueDate = new Date(dateString);
    dueDate.setHours(0, 0, 0, 0);
    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getUrgencyColor = (daysUntil: number) => {
    if (daysUntil < 0) return 'bg-red-100 border-red-500 text-red-700';
    if (daysUntil <= 3) return 'bg-orange-100 border-orange-500 text-orange-700';
    if (daysUntil <= 7) return 'bg-yellow-100 border-yellow-500 text-yellow-700';
    return 'bg-blue-100 border-blue-500 text-blue-700';
  };

  const getUrgencyBadge = (daysUntil: number) => {
    if (daysUntil < 0) {
      return (
        <span className="px-3 py-1 bg-red-500 text-white text-xs rounded-full" style={{ fontWeight: 700 }}>
          ⚠️ {t('overdue', language)}
        </span>
      );
    }
    if (daysUntil === 0) {
      return (
        <span className="px-3 py-1 bg-orange-500 text-white text-xs rounded-full animate-pulse" style={{ fontWeight: 700 }}>
          🔔 TODAY
        </span>
      );
    }
    if (daysUntil <= 3) {
      return (
        <span className="px-3 py-1 bg-orange-500 text-white text-xs rounded-full" style={{ fontWeight: 700 }}>
          ⚠️ {t('dueIn', language)} {daysUntil} {t('days', language)}
        </span>
      );
    }
    if (daysUntil <= 7) {
      return (
        <span className="px-3 py-1 bg-yellow-500 text-white text-xs rounded-full" style={{ fontWeight: 700 }}>
          🕒 {t('dueIn', language)} {daysUntil} {t('days', language)}
        </span>
      );
    }
    return (
      <span className="px-3 py-1 bg-blue-500 text-white text-xs rounded-full" style={{ fontWeight: 700 }}>
        {t('dueIn', language)} {daysUntil} {t('days', language)}
      </span>
    );
  };

  // Separate completed and upcoming vaccines
  const upcomingVaccines = newbornData.vaccinationSchedule.filter(v => !v.completed);
  const completedVaccines = newbornData.vaccinationSchedule.filter(v => v.completed);

  // Sort upcoming by due date
  const sortedUpcoming = [...upcomingVaccines].sort((a, b) => 
    new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
  );

  // Get next vaccine
  const nextVaccine = sortedUpcoming[0];
  const daysUntilNext = nextVaccine ? calculateDaysUntil(nextVaccine.dueDate) : null;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-xl mb-6 flex items-center gap-2" style={{ fontWeight: 600 }}>
        <Syringe className="w-6 h-6 text-blue-500" />
        {t('vaccinationSchedule', language)}
      </h3>

      {/* Next Vaccination Alert - HIGHLIGHTED */}
      {nextVaccine && (
        <div className={`p-6 rounded-xl border-4 mb-6 ${getUrgencyColor(daysUntilNext!)}`}>
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <Syringe className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">{t('nextVaccination', language)}</p>
                <h4 className="text-2xl mb-2" style={{ fontWeight: 700 }}>{nextVaccine.name}</h4>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4" />
                  <span>
                    {new Date(nextVaccine.dueDate).toLocaleDateString(language === 'en' ? 'en-US' : 'hi-IN', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
                <p className="text-xs mt-1">{t('ageWeeks', language)}: {nextVaccine.ageInWeeks} weeks</p>
              </div>
            </div>
            {getUrgencyBadge(daysUntilNext!)}
          </div>

          {/* Countdown Visual */}
          {daysUntilNext !== null && daysUntilNext >= 0 && (
            <div className="mt-4">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-4 h-4" />
                <p className="text-sm" style={{ fontWeight: 600 }}>Countdown</p>
              </div>
              <div className="grid grid-cols-7 gap-1">
                {[...Array(7)].map((_, i) => (
                  <div
                    key={i}
                    className={`h-2 rounded ${
                      i < (7 - Math.min(daysUntilNext, 7))
                        ? daysUntilNext <= 3 ? 'bg-orange-500' : 'bg-blue-500'
                        : 'bg-gray-200'
                    }`}
                  ></div>
                ))}
              </div>
            </div>
          )}

          {/* Action Button */}
          <button className="mt-4 w-full bg-white/80 hover:bg-white transition-all py-3 px-4 rounded-lg flex items-center justify-center gap-2" style={{ fontWeight: 600 }}>
            <Calendar className="w-5 h-5" />
            {t('scheduleAppointment', language)}
          </button>
        </div>
      )}

      {/* Upcoming Vaccines */}
      {sortedUpcoming.length > 1 && (
        <div className="mb-6">
          <p className="text-sm text-gray-600 mb-3" style={{ fontWeight: 600 }}>
            {t('upcomingVaccines', language)} ({sortedUpcoming.length - 1} more)
          </p>
          <div className="space-y-3">
            {sortedUpcoming.slice(1).map((vaccine, i) => {
              const daysUntil = calculateDaysUntil(vaccine.dueDate);
              return (
                <div
                  key={i}
                  className={`p-4 rounded-lg border-2 ${getUrgencyColor(daysUntil)}`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm" style={{ fontWeight: 600 }}>{vaccine.name}</p>
                      <p className="text-xs text-gray-600 mt-1">
                        {new Date(vaccine.dueDate).toLocaleDateString(language === 'en' ? 'en-US' : 'hi-IN', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })} • {vaccine.ageInWeeks} weeks
                      </p>
                    </div>
                    <div className="text-right">
                      {getUrgencyBadge(daysUntil)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Completed Vaccinations */}
      {completedVaccines.length > 0 && (
        <div>
          <p className="text-sm text-gray-600 mb-3 flex items-center gap-2" style={{ fontWeight: 600 }}>
            <CheckCircle className="w-4 h-4 text-green-600" />
            {t('completedVaccinations', language)} ({completedVaccines.length})
          </p>
          <div className="space-y-2">
            {completedVaccines.map((vaccine, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border-2 border-green-200"
              >
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm" style={{ fontWeight: 600 }}>{vaccine.name}</p>
                  <p className="text-xs text-gray-600">
                    {vaccine.date && new Date(vaccine.date).toLocaleDateString(language === 'en' ? 'en-US' : 'hi-IN', {
                      month: 'short',
                      day: 'numeric'
                    })}
                  </p>
                </div>
                <span className="text-xs text-green-600">✓</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Contact ASHA Worker */}
      <div className="mt-6 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border-2 border-indigo-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm" style={{ fontWeight: 600 }}>Need Help?</p>
            <p className="text-xs text-gray-600 mt-1">{t('contactAsha', language)}</p>
          </div>
          <button className="px-4 py-2 bg-indigo-500 text-white rounded-lg text-sm" style={{ fontWeight: 600 }}>
            Contact
          </button>
        </div>
      </div>

      {/* Vaccination Schedule Info */}
      <div className="mt-4 p-4 bg-blue-50 rounded-lg">
        <p className="text-xs text-blue-700" style={{ fontWeight: 600 }}>
          📋 Standard Immunization Schedule (India)
        </p>
        <ul className="mt-2 space-y-1 text-xs text-gray-700">
          <li>• Birth: Hepatitis B, OPV 0, BCG</li>
          <li>• 6 weeks: OPV 1, Pentavalent 1, Rotavirus 1</li>
          <li>• 10 weeks: OPV 2, Pentavalent 2, Rotavirus 2</li>
          <li>• 14 weeks: OPV 3, Pentavalent 3, Rotavirus 3, IPV</li>
        </ul>
      </div>
    </div>
  );
}
