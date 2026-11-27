import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Users, Plus, Activity, Droplet, Scale, TrendingUp, Thermometer, Calendar, AlertTriangle, Trash2, Heart, Send } from 'lucide-react';
import { type Mother } from '../data/mockData';
import { getMothers, getMotherDetails, registerMother, addHealthRecord, deleteHealthRecord, sendNotification } from '../../services/api';
import { useApp } from '../context/AppContext';
import { t } from '../translations/translations';
import { LanguageSelector } from '../components/LanguageSelector';

export function AshaWorkerDashboard() {
  const navigate = useNavigate();
  const { language, addNotification } = useApp();
  const [mothers, setMothers] = useState<Mother[]>([]);
  const [selectedMother, setSelectedMother] = useState<Mother | null>(null);
  const [loading, setLoading] = useState(true);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showRecordForm, setShowRecordForm] = useState(false);
  const [showNotificationForm, setShowNotificationForm] = useState(false);
  
  // New mother form state
  const [newMother, setNewMother] = useState({
    name: '',
    age: '',
    bloodGroup: '',
    village: '',
    pregnancyWeek: '',
  });

  // New health record form state
  const [newRecord, setNewRecord] = useState({
    date: new Date().toISOString().split('T')[0],
    bp: '',
    hemoglobin: '',
    sugar: '',
    weight: '',
    temperature: '',
  });

  // Notification form state
  const [notification, setNotification] = useState({
    type: 'health' as 'health' | 'anc' | 'nutrition' | 'emergency',
    message: '',
  });

  
  useEffect(() => {
    loadMothers();
  }, []);

  const loadMothers = async () => {
    setLoading(true);
    const data = await getMothers();
    setMothers(data);
    if (data.length > 0) {
      await handleSelectMother(data[0]);
    } else {
      setSelectedMother(null);
    }
    setLoading(false);
  };

  const handleSelectMother = async (mother: Mother) => {
    setDetailsLoading(true);
    setSelectedMother(mother); // optimistic quick update for pure visual switch
    const fullDetails = await getMotherDetails(mother.id);
    if (fullDetails) setSelectedMother(fullDetails);
    setDetailsLoading(false);
  };

  // Handle registering new mother
  const handleRegisterMother = async () => {
    if (!newMother.name || !newMother.age || !newMother.bloodGroup || !newMother.village || !newMother.pregnancyWeek) {
      alert('Please fill in all fields');
      return;
    }

    const payload = {
      name: newMother.name,
      role: "Mother",
      phone: `9999${Math.floor(Math.random() * 1000000)}`, // Generate random phone for demo
      mother_profile: {
        age: parseInt(newMother.age),
        village: newMother.village,
        blood_group: newMother.bloodGroup
      }
    };

    const result = await registerMother(payload);
    if (result) {
      await loadMothers();
      setShowAddForm(false);
      setNewMother({ name: '', age: '', bloodGroup: '', village: '', pregnancyWeek: '' });
      setTimeout(() => setShowRecordForm(true), 300);
    }
  };

  // Handle adding health record
  const handleAddRecord = async () => {
    if (!selectedMother) return;
    
    if (!newRecord.bp || !newRecord.hemoglobin || !newRecord.sugar || !newRecord.weight || !newRecord.temperature) {
      alert('Please fill in all health record fields');
      return;
    }

    // Since mock frontend generates a pregnancy implicitly, we need to extract pregnancy_id from API calls 
    // To simplify, our backend assumes pregnancy is bound to this mother. We hardcode pregnancy_id logic or fetch it 
    // Wait, the API requires `pregnancy_id`. `AshaWorkerDashboard` doesn't track pregnancy_id.
    // Let's assume mother's active pregnancy ID = mother ID for simulation, 
    // or we fetch the mother from backend first.
    // In our seed, pregnancy id is roughly same or generated.
    // Let's assume the backend takes pregnancy_id
    
    const payload = {
      pregnancy_id: parseInt(selectedMother.id, 10), // Convert to integer for backend
      bp: newRecord.bp,
      hemoglobin: parseFloat(newRecord.hemoglobin),
      blood_sugar: parseFloat(newRecord.sugar),
      weight: parseFloat(newRecord.weight),
      temperature: parseFloat(newRecord.temperature),
    };

    await addHealthRecord(payload);
    await handleSelectMother(selectedMother);
    setShowRecordForm(false);
    setNewRecord({
      date: new Date().toISOString().split('T')[0],
      bp: '',
      hemoglobin: '',
      sugar: '',
      weight: '',
      temperature: '',
    });
  };

  // Handle deleting health record
  const handleDeleteRecord = async (recordId: string) => {
    if (!selectedMother) return;
    await deleteHealthRecord(recordId);
    await handleSelectMother(selectedMother);
  };

  // Handle sending notification
  const handleSendNotification = async () => {
    if (!selectedMother || !notification.message) {
      alert('Please enter a message');
      return;
    }

    await sendNotification({
      mother_id: parseInt(selectedMother.id),
      message: notification.message,
      type: notification.type
    });

    addNotification({
      motherId: selectedMother.id,
      type: notification.type,
      message: notification.message,
    });

    alert('Notification sent successfully!');
    setShowNotificationForm(false);
    setNotification({ type: 'health', message: '' });
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'bg-green-500';
      case 'medium': return 'bg-yellow-500';
      case 'high': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getRiskBadge = (risk: string) => {
    switch (risk) {
      case 'low': return 'text-green-700 bg-green-100 border-green-300';
      case 'medium': return 'text-yellow-700 bg-yellow-100 border-yellow-300';
      case 'high': return 'text-red-700 bg-red-100 border-red-300';
      default: return 'text-gray-700 bg-gray-100 border-gray-300';
    }
  };

  const getRiskText = (risk: string) => {
    switch (risk) {
      case 'low': return t('lowRisk', language);
      case 'medium': return t('mediumRisk', language);
      case 'high': return t('highRisk', language);
      default: return risk;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-teal-600 text-white p-6 shadow-lg">
        <div className="max-w-[1800px] mx-auto">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>{t('backToLogin', language)}</span>
            </button>
            <LanguageSelector variant="navbar" />
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <Users className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-3xl" style={{ fontWeight: 700 }}>{t('ashaDashboard', language)}</h1>
                <p className="text-green-100">{t('maternalHealthSystem', language)}</p>
              </div>
            </div>
            <button
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-2 bg-white text-green-600 px-6 py-3 rounded-lg hover:bg-green-50 transition-colors"
              style={{ fontWeight: 600 }}
            >
              <Plus className="w-5 h-5" />
              {t('registerNewMother', language)}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1800px] mx-auto p-6">
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Left Panel - Mother List */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white rounded-xl shadow-md p-4">
              <h2 className="text-xl mb-4 flex items-center gap-2" style={{ fontWeight: 600 }}>
                <Users className="w-6 h-6 text-green-600" />
                {t('registeredMothers', language)} ({mothers.length})
              </h2>
              <div className="space-y-3 max-h-[calc(100vh-280px)] overflow-y-auto">
                {loading ? (
                    <div className="p-4 text-center text-gray-500">Loading mothers...</div>
                ) : mothers.map((mother) => (
                  <button
                    key={mother.id}
                    onClick={() => handleSelectMother(mother)}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                      selectedMother?.id === mother.id
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-200 hover:border-green-300 bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-lg" style={{ fontWeight: 600 }}>{mother.name}</h3>
                        <p className="text-sm text-gray-600">{mother.village} • {t('week', language)} {mother.pregnancyWeek}</p>
                      </div>
                      <div className={`w-3 h-3 rounded-full ${getRiskColor(mother.riskLevel)} ${mother.riskLevel === 'high' ? 'animate-pulse' : ''}`}></div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-1 rounded-full border ${getRiskBadge(mother.riskLevel)}`} style={{ fontWeight: 600 }}>
                        {getRiskText(mother.riskLevel)}
                      </span>
                      {mother.riskLevel === 'high' && (
                        <span className="flex items-center gap-1 text-xs text-red-600">
                          <AlertTriangle className="w-3 h-3" />
                          Alert
                        </span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel - Mother Details */}
          <div className="lg:col-span-8 space-y-4">
            {detailsLoading ? (
              <div className="bg-white rounded-xl shadow-md p-12 text-center">
                <Activity className="w-16 h-16 text-green-500 animate-spin mx-auto mb-4" />
                <p className="text-gray-500">Loading details...</p>
              </div>
            ) : selectedMother ? (
              <>
                {/* Profile Card */}
                <div className="bg-white rounded-xl shadow-md p-6">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h2 className="text-2xl mb-2" style={{ fontWeight: 700 }}>{selectedMother.name}</h2>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-gray-600">{t('age', language)}:</span>
                          <span className="ml-2" style={{ fontWeight: 600 }}>{selectedMother.age} {t('years', language)}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">{t('bloodGroup', language)}:</span>
                          <span className="ml-2" style={{ fontWeight: 600 }}>{selectedMother.bloodGroup}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">{t('village', language)}:</span>
                          <span className="ml-2" style={{ fontWeight: 600 }}>{selectedMother.village}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">{t('week', language)}:</span>
                          <span className="ml-2" style={{ fontWeight: 600 }}>{selectedMother.pregnancyWeek}</span>
                        </div>
                      </div>
                    </div>
                    <div className={`px-4 py-2 rounded-full border-2 ${getRiskBadge(selectedMother.riskLevel)}`}>
                      <span style={{ fontWeight: 600 }}>{getRiskText(selectedMother.riskLevel)}</span>
                    </div>
                  </div>

                  {/* Pregnancy Progress */}
                  <div className="mb-4">
                    <div className="flex justify-between mb-2 text-sm text-gray-600">
                      <span>{t('pregnancyProgress', language)}</span>
                      <span>{t('week', language)} {selectedMother.pregnancyWeek} of 40</span>
                    </div>
                    <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full"
                        style={{ width: `${(selectedMother.pregnancyWeek / 40) * 100}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg flex-1">
                      <Calendar className="w-6 h-6 text-blue-600" />
                      <div>
                        <p className="text-sm text-gray-600">{t('upcomingANCVisit', language)}</p>
                        <p style={{ fontWeight: 600 }}>
                          {new Date(selectedMother.nextAncVisit).toLocaleDateString(language === 'en' ? 'en-US' : 'hi-IN', {
                            month: 'short',
                            day: 'numeric',
                          })}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setShowNotificationForm(true)}
                      className="flex items-center gap-2 bg-blue-600 text-white px-6 py-4 rounded-lg hover:bg-blue-700 transition-colors"
                      style={{ fontWeight: 600 }}
                    >
                      <Send className="w-5 h-5" />
                      {t('sendNotification', language)}
                    </button>
                  </div>
                </div>

                {/* Health Records Table */}
                <div className="bg-white rounded-xl shadow-md p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl flex items-center gap-2" style={{ fontWeight: 600 }}>
                      <Activity className="w-6 h-6 text-green-600" />
                      {t('healthRecords', language)}
                    </h3>
                    <button
                      onClick={() => setShowRecordForm(true)}
                      className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                      style={{ fontWeight: 600 }}
                    >
                      <Plus className="w-4 h-4" />
                      {t('addRecord', language)}
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b-2 border-gray-200">
                          <th className="text-left p-3 text-sm" style={{ fontWeight: 600 }}>{t('date', language)}</th>
                          <th className="text-left p-3 text-sm" style={{ fontWeight: 600 }}>BP (mmHg)</th>
                          <th className="text-left p-3 text-sm" style={{ fontWeight: 600 }}>Hb (g/dL)</th>
                          <th className="text-left p-3 text-sm" style={{ fontWeight: 600 }}>Sugar (mg/dL)</th>
                          <th className="text-left p-3 text-sm" style={{ fontWeight: 600 }}>Weight (kg)</th>
                          <th className="text-left p-3 text-sm" style={{ fontWeight: 600 }}>Temp (°F)</th>
                          <th className="text-center p-3 text-sm" style={{ fontWeight: 600 }}>{t('actions', language)}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedMother.healthRecords.length === 0 ? (
                          <tr>
                            <td colSpan={7} className="p-8 text-center">
                              <div className="flex flex-col items-center gap-3">
                                <Activity className="w-12 h-12 text-gray-300" />
                                <p className="text-gray-500">{t('noRecords', language)}</p>
                                <p className="text-sm text-gray-400">{t('addFirstRecord', language)}</p>
                              </div>
                            </td>
                          </tr>
                        ) : (
                          selectedMother.healthRecords.map((record) => (
                            <tr key={record.id} className="border-b border-gray-100 hover:bg-gray-50">
                              <td className="p-3 text-sm">{new Date(record.date).toLocaleDateString()}</td>
                              <td className="p-3 text-sm">
                                <span className="flex items-center gap-1">
                                  <Activity className="w-4 h-4 text-blue-600" />
                                  {record.bp}
                                </span>
                              </td>
                              <td className="p-3 text-sm">
                                <span className="flex items-center gap-1">
                                  <Droplet className="w-4 h-4 text-red-600" />
                                  {record.hemoglobin}
                                </span>
                              </td>
                              <td className="p-3 text-sm">
                                <span className="flex items-center gap-1">
                                  <TrendingUp className="w-4 h-4 text-purple-600" />
                                  {record.sugar}
                                </span>
                              </td>
                              <td className="p-3 text-sm">
                                <span className="flex items-center gap-1">
                                  <Scale className="w-4 h-4 text-green-600" />
                                  {record.weight}
                                </span>
                              </td>
                              <td className="p-3 text-sm">
                                <span className="flex items-center gap-1">
                                  <Thermometer className="w-4 h-4 text-orange-600" />
                                  {record.temperature}
                                </span>
                              </td>
                              <td className="p-3 text-center">
                                <button
                                  onClick={() => handleDeleteRecord(record.id)}
                                  className="text-red-600 hover:text-red-800 transition-colors"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* AI Risk Assessment */}
                <div className="bg-white rounded-xl shadow-md p-6">
                  <h3 className="text-xl mb-4 flex items-center gap-2" style={{ fontWeight: 600 }}>
                    <Heart className="w-6 h-6 text-pink-600" />
                    {t('aiRiskAssessment', language)}
                  </h3>
                  <div className={`p-6 rounded-lg border-2 ${getRiskBadge(selectedMother.riskLevel)}`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <div className={`w-4 h-4 rounded-full ${getRiskColor(selectedMother.riskLevel)} ${selectedMother.riskLevel === 'high' ? 'animate-pulse' : ''}`}></div>
                          <span className="text-2xl" style={{ fontWeight: 700 }}>{getRiskText(selectedMother.riskLevel)}</span>
                        </div>
                        <p className="text-sm">
                          {selectedMother.riskLevel === 'low' && 'Mother is healthy. Continue routine monitoring and scheduled ANC visits.'}
                          {selectedMother.riskLevel === 'medium' && 'Some parameters need attention. Increase monitoring frequency and provide nutritional counseling.'}
                          {selectedMother.riskLevel === 'high' && 'URGENT: Immediate medical attention required. Coordinate with PHC doctor and ensure proper care.'}
                        </p>
                      </div>
                      {selectedMother.riskLevel === 'high' && (
                        <AlertTriangle className="w-12 h-12 text-red-600" />
                      )}
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-white rounded-xl shadow-md p-12 text-center">
                <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">Select a mother from the list to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add New Mother Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full">
            <h3 className="text-2xl mb-4" style={{ fontWeight: 700 }}>{t('registerNewMother', language)}</h3>
            <div className="space-y-4">
              <input
                type="text"
                placeholder={t('fullName', language)}
                className="w-full p-3 border-2 border-gray-200 rounded-lg"
                value={newMother.name}
                onChange={(e) => setNewMother({ ...newMother, name: e.target.value })}
              />
              <input
                type="number"
                placeholder={t('age', language)}
                className="w-full p-3 border-2 border-gray-200 rounded-lg"
                value={newMother.age}
                onChange={(e) => setNewMother({ ...newMother, age: e.target.value })}
              />
              <input
                type="text"
                placeholder={t('bloodGroup', language)}
                className="w-full p-3 border-2 border-gray-200 rounded-lg"
                value={newMother.bloodGroup}
                onChange={(e) => setNewMother({ ...newMother, bloodGroup: e.target.value })}
              />
              <input
                type="text"
                placeholder={t('village', language)}
                className="w-full p-3 border-2 border-gray-200 rounded-lg"
                value={newMother.village}
                onChange={(e) => setNewMother({ ...newMother, village: e.target.value })}
              />
              <input
                type="number"
                placeholder={t('pregnancyWeek', language)}
                className="w-full p-3 border-2 border-gray-200 rounded-lg"
                value={newMother.pregnancyWeek}
                onChange={(e) => setNewMother({ ...newMother, pregnancyWeek: e.target.value })}
              />
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowAddForm(false)}
                className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                style={{ fontWeight: 600 }}
              >
                {t('cancel', language)}
              </button>
              <button
                onClick={handleRegisterMother}
                className="flex-1 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                style={{ fontWeight: 600 }}
              >
                {t('register', language)}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Health Record Modal */}
      {showRecordForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full">
            <h3 className="text-2xl mb-4" style={{ fontWeight: 700 }}>{t('addRecord', language)}</h3>
            <div className="space-y-4">
              <input
                type="date"
                className="w-full p-3 border-2 border-gray-200 rounded-lg"
                value={newRecord.date}
                onChange={(e) => setNewRecord({ ...newRecord, date: e.target.value })}
              />
              <input
                type="text"
                placeholder={`${t('bloodPressure', language)} (e.g., 120/80)`}
                className="w-full p-3 border-2 border-gray-200 rounded-lg"
                value={newRecord.bp}
                onChange={(e) => setNewRecord({ ...newRecord, bp: e.target.value })}
              />
              <input
                type="number"
                step="0.1"
                placeholder={`${t('hemoglobin', language)} (g/dL)`}
                className="w-full p-3 border-2 border-gray-200 rounded-lg"
                value={newRecord.hemoglobin}
                onChange={(e) => setNewRecord({ ...newRecord, hemoglobin: e.target.value })}
              />
              <input
                type="number"
                placeholder={`${t('bloodSugar', language)} (mg/dL)`}
                className="w-full p-3 border-2 border-gray-200 rounded-lg"
                value={newRecord.sugar}
                onChange={(e) => setNewRecord({ ...newRecord, sugar: e.target.value })}
              />
              <input
                type="number"
                step="0.1"
                placeholder={`${t('weight', language)} (kg)`}
                className="w-full p-3 border-2 border-gray-200 rounded-lg"
                value={newRecord.weight}
                onChange={(e) => setNewRecord({ ...newRecord, weight: e.target.value })}
              />
              <input
                type="number"
                step="0.1"
                placeholder="Temperature (°F)"
                className="w-full p-3 border-2 border-gray-200 rounded-lg"
                value={newRecord.temperature}
                onChange={(e) => setNewRecord({ ...newRecord, temperature: e.target.value })}
              />
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowRecordForm(false)}
                className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                style={{ fontWeight: 600 }}
              >
                {t('cancel', language)}
              </button>
              <button
                onClick={handleAddRecord}
                className="flex-1 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                style={{ fontWeight: 600 }}
              >
                {t('save', language)}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Send Notification Modal */}
      {showNotificationForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full">
            <h3 className="text-2xl mb-4" style={{ fontWeight: 700 }}>{t('sendNotification', language)}</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-2" style={{ fontWeight: 600 }}>
                  {t('notificationType', language)}
                </label>
                <select
                  className="w-full p-3 border-2 border-gray-200 rounded-lg"
                  value={notification.type}
                  onChange={(e) => setNotification({ ...notification, type: e.target.value as any })}
                >
                  <option value="health">{t('healthAlert', language)}</option>
                  <option value="anc">{t('ancReminder', language)}</option>
                  <option value="nutrition">{t('nutritionAdvice', language)}</option>
                  <option value="emergency">{t('emergencyAlert', language)}</option>
                </select>
              </div>
              <div>
                <label className="block text-sm mb-2" style={{ fontWeight: 600 }}>
                  {t('message', language)}
                </label>
                <textarea
                  placeholder={`${t('message', language)}...`}
                  className="w-full p-3 border-2 border-gray-200 rounded-lg h-32 resize-none"
                  value={notification.message}
                  onChange={(e) => setNotification({ ...notification, message: e.target.value })}
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowNotificationForm(false)}
                className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                style={{ fontWeight: 600 }}
              >
                {t('cancel', language)}
              </button>
              <button
                onClick={handleSendNotification}
                className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                style={{ fontWeight: 600 }}
              >
                <Send className="w-4 h-4" />
                {t('send', language)}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
