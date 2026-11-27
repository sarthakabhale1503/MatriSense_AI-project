import { Calendar, Activity, AlertCircle, Baby, Syringe, Bell, Users, Volume2, CheckCircle, Clock, XCircle, UserCheck, Thermometer, Droplet, Zap, Scale } from 'lucide-react';
import { t } from '../translations/translations';
import { Language } from '../context/AppContext';
import { Mother } from '../data/mockData';
import { RiskVoiceGuidance } from './RiskVoiceGuidance';
import { MotherRecoveryTracking } from './MotherRecoveryTracking';
import { BabyWeightTracking } from './BabyWeightTracking';
import { FeedingTracker } from './FeedingTracker';
import { VaccinationReminderSystem } from './VaccinationReminderSystem';

interface PostnatalDashboardContentProps {
  mother: Mother;
  language: Language;
}

export function PostnatalDashboardContent({ mother, language }: PostnatalDashboardContentProps) {
  const getRecoveryStatusColor = (status: 'normal' | 'slow' | 'critical' | undefined) => {
    switch (status) {
      case 'normal': return 'bg-green-100 text-green-700 border-green-300';
      case 'slow': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'critical': return 'bg-red-100 text-red-700 border-red-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getRecoveryStatusText = (status: 'normal' | 'slow' | 'critical' | undefined) => {
    switch (status) {
      case 'normal': return t('normalRecovery', language);
      case 'slow': return t('slowRecovery', language);
      case 'critical': return t('criticalRecovery', language);
      default: return '';
    }
  };

  const getBleedingLevelColor = (level: 'normal' | 'moderate' | 'heavy') => {
    switch (level) {
      case 'normal': return 'text-green-600 bg-green-50';
      case 'moderate': return 'text-yellow-600 bg-yellow-50';
      case 'heavy': return 'text-red-600 bg-red-50';
    }
  };

  const getBleedingLevelText = (level: 'normal' | 'moderate' | 'heavy') => {
    switch (level) {
      case 'normal': return t('normalBleeding', language);
      case 'moderate': return t('moderateBleeding', language);
      case 'heavy': return t('heavyBleeding', language);
    }
  };

  const getEnergyLevelColor = (level: 'good' | 'moderate' | 'low') => {
    switch (level) {
      case 'good': return 'text-green-600 bg-green-50';
      case 'moderate': return 'text-yellow-600 bg-yellow-50';
      case 'low': return 'text-red-600 bg-red-50';
    }
  };

  const getEnergyLevelText = (level: 'good' | 'moderate' | 'low') => {
    switch (level) {
      case 'good': return t('goodEnergy', language);
      case 'moderate': return t('moderateEnergy', language);
      case 'low': return t('lowEnergy', language);
    }
  };

  const getFeedingStatusText = (status: 'breastfeeding' | 'formula' | 'mixed') => {
    switch (status) {
      case 'breastfeeding': return t('breastfeeding', language);
      case 'formula': return t('formulaFeeding', language);
      case 'mixed': return t('mixedFeeding', language);
    }
  };

  const getFollowUpStatusColor = (status: 'completed' | 'pending' | 'missed') => {
    switch (status) {
      case 'completed': return 'bg-green-50 border-green-300 text-green-700';
      case 'pending': return 'bg-yellow-50 border-yellow-300 text-yellow-700';
      case 'missed': return 'bg-red-50 border-red-300 text-red-700';
    }
  };

  const getFollowUpStatusIcon = (status: 'completed' | 'pending' | 'missed') => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'pending': return <Clock className="w-5 h-5 text-yellow-600" />;
      case 'missed': return <XCircle className="w-5 h-5 text-red-600" />;
    }
  };

  const getFollowUpStatusText = (status: 'completed' | 'pending' | 'missed') => {
    switch (status) {
      case 'completed': return t('visitCompleted', language);
      case 'pending': return t('visitPending', language);
      case 'missed': return t('visitMissed', language);
    }
  };

  const calculateHoursSinceFeeding = () => {
    if (!mother.newbornData?.lastFeedingTime) return 0;
    const now = new Date();
    const lastFeeding = new Date(mother.newbornData.lastFeedingTime);
    const diffMs = now.getTime() - lastFeeding.getTime();
    return Math.floor(diffMs / (1000 * 60 * 60));
  };

  const latestPostnatalRecord = mother.postnatalHealthRecords?.[0];

  return (
    <>
      {/* Postnatal Recovery Status */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl mb-4 flex items-center gap-2" style={{ fontWeight: 600 }}>
          <Calendar className="w-6 h-6 text-purple-500" />
          {t('postnatalRecoveryStatus', language)}
        </h3>
        <div className="relative">
          <div className="flex justify-between mb-2 text-sm text-gray-600">
            <span>{t('week', language)} 1</span>
            <span>{t('week', language)} {mother.postnatalWeek}</span>
            <span>{t('week', language)} 6</span>
          </div>
          <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-purple-400 to-purple-600 rounded-full transition-all duration-500"
              style={{ width: `${((mother.postnatalWeek || 0) / 6) * 100}%` }}
            ></div>
          </div>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-purple-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">{t('deliveryDate', language)}</p>
              <p style={{ fontWeight: 600 }}>
                {mother.deliveryDate ? new Date(mother.deliveryDate).toLocaleDateString(language === 'en' ? 'en-US' : 'hi-IN', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                }) : ''}
              </p>
            </div>
            <div className={`p-4 rounded-lg border-2 ${getRecoveryStatusColor(mother.postnatalStatus)}`}>
              <p className="text-sm mb-1">{t('status', language)}</p>
              <p style={{ fontWeight: 600 }}>{getRecoveryStatusText(mother.postnatalStatus)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Mother Recovery Tracking - ENHANCED */}
      <MotherRecoveryTracking mother={mother} language={language} />

      {/* Mother Health Records & Postnatal Risk Assessment */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Mother Health Records */}
        {latestPostnatalRecord && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-xl mb-4 flex items-center gap-2" style={{ fontWeight: 600 }}>
              <Activity className="w-6 h-6 text-blue-500" />
              {t('motherHealthRecords', language)}
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <Activity className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700">{t('bloodPressure', language)}</span>
                </div>
                <span style={{ fontWeight: 600 }}>{latestPostnatalRecord.bp} mmHg</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <Thermometer className="w-5 h-5 text-orange-600" />
                  <span className="text-gray-700">{t('bodyTemperature', language)}</span>
                </div>
                <span style={{ fontWeight: 600 }}>{latestPostnatalRecord.temperature}°F</span>
              </div>
              <div className={`flex items-center justify-between p-3 rounded-lg ${getBleedingLevelColor(latestPostnatalRecord.bleedingLevel)}`}>
                <div className="flex items-center gap-3">
                  <Droplet className="w-5 h-5" />
                  <span className="text-gray-700">{t('bleedingLevel', language)}</span>
                </div>
                <span style={{ fontWeight: 600 }}>{getBleedingLevelText(latestPostnatalRecord.bleedingLevel)}</span>
              </div>
              <div className={`flex items-center justify-between p-3 rounded-lg ${getEnergyLevelColor(latestPostnatalRecord.energyLevel)}`}>
                <div className="flex items-center gap-3">
                  <Zap className="w-5 h-5" />
                  <span className="text-gray-700">{t('energyLevel', language)}</span>
                </div>
                <span style={{ fontWeight: 600 }}>{getEnergyLevelText(latestPostnatalRecord.energyLevel)}</span>
              </div>
            </div>
          </div>
        )}

        {/* Postnatal Risk Assessment */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl mb-4 flex items-center gap-2" style={{ fontWeight: 600 }}>
            <AlertCircle className="w-6 h-6 text-green-500" />
            {t('postnatalRiskAssessment', language)}
          </h3>
          <div className={`p-6 rounded-lg border-2 ${mother.riskLevel === 'low' ? 'bg-green-100 text-green-700 border-green-300' : mother.riskLevel === 'medium' ? 'bg-yellow-100 text-yellow-700 border-yellow-300' : 'bg-red-100 text-red-700 border-red-300'}`}>
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-4 h-4 rounded-full ${mother.riskLevel === 'low' ? 'bg-green-500' : mother.riskLevel === 'medium' ? 'bg-yellow-500' : 'bg-red-500'}`}></div>
              <span className="text-2xl" style={{ fontWeight: 700 }}>
                {mother.riskLevel === 'low' ? t('lowRisk', language) : mother.riskLevel === 'medium' ? t('mediumRisk', language) : t('highRisk', language)}
              </span>
            </div>
            <p className="text-sm">
              {mother.riskLevel === 'low' && t('noComplicationsDetected', language)}
              {mother.riskLevel === 'medium' && t('monitorRecovery', language)}
              {mother.riskLevel === 'high' && t('urgentCareNeeded', language)}
            </p>
          </div>
          {/* Voice Guidance for Postnatal Risk Assessment */}
          <RiskVoiceGuidance mother={mother} language={language} />
        </div>
      </div>

      {/* Baby Health Monitoring - ENHANCED */}
      {mother.newbornData && (
        <>
          <BabyWeightTracking newbornData={mother.newbornData} language={language} />
          <FeedingTracker newbornData={mother.newbornData} language={language} />
          <VaccinationReminderSystem newbornData={mother.newbornData} language={language} />
        </>
      )}

      {/* Critical Alerts & ASHA Follow-up */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Critical Alerts */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl mb-4 flex items-center gap-2" style={{ fontWeight: 600 }}>
            <AlertCircle className="w-6 h-6 text-red-500" />
            {t('criticalAlerts', language)}
          </h3>
          <div className="space-y-3">
            {mother.criticalAlerts && mother.criticalAlerts.length > 0 ? (
              mother.criticalAlerts.map((alert, index) => (
                <div key={index} className="p-4 bg-red-50 rounded-lg border-l-4 border-red-500">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
                    <p className="text-sm text-gray-700">{alert}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <CheckCircle className="w-12 h-12 mx-auto mb-2 text-green-500" />
                <p className="text-green-700" style={{ fontWeight: 600 }}>{t('noAlertsActive', language)}</p>
              </div>
            )}
          </div>
        </div>

        {/* ASHA Follow-up Schedule */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl mb-4 flex items-center gap-2" style={{ fontWeight: 600 }}>
            <UserCheck className="w-6 h-6 text-indigo-500" />
            {t('ashaFollowUp', language)}
          </h3>
          <div className="space-y-3">
            {mother.ashaFollowUps && mother.ashaFollowUps.length > 0 ? (
              mother.ashaFollowUps.map((followUp) => (
                <div key={followUp.id} className={`p-4 rounded-lg border-2 ${getFollowUpStatusColor(followUp.status)}`}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {getFollowUpStatusIcon(followUp.status)}
                      <span style={{ fontWeight: 600 }}>{getFollowUpStatusText(followUp.status)}</span>
                    </div>
                    <span className="text-sm">
                      {new Date(followUp.scheduledDate).toLocaleDateString(language === 'en' ? 'en-US' : 'hi-IN', {
                        month: 'short',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                  {followUp.notes && (
                    <p className="text-sm text-gray-600 mt-2">{followUp.notes}</p>
                  )}
                </div>
              ))
            ) : (
              <p className="text-center py-8 text-gray-500">No follow-up visits scheduled</p>
            )}
          </div>
        </div>
      </div>

      {/* Voice Guidance */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
            <Volume2 className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl" style={{ fontWeight: 600 }}>{t('voiceGuidance', language)}</h3>
            <p className="text-sm text-indigo-100">{t('listenToCareTips', language)}</p>
          </div>
        </div>
        <RiskVoiceGuidance mother={mother} language={language} />
      </div>
    </>
  );
}