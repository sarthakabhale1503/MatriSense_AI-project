import { useNavigate } from 'react-router';
import { ArrowLeft, Heart, Calendar, Activity, Droplet, Scale, TrendingUp, Bell, MessageCircle, AlertCircle, CheckSquare, Square, Trash2, Plus, X, Send, Loader2 } from 'lucide-react';
import { getMotherDetails, getNotifications, chatWithAI, ChatHistoryMessage } from '../../services/api';
import { useApp } from '../context/AppContext';
import { t } from '../translations/translations';
import { LanguageSelector } from '../components/LanguageSelector';
import { useEffect, useState, useRef } from 'react';
import { PostnatalDashboardContent } from '../components/PostnatalDashboardContent';
import { RiskVoiceGuidance } from '../components/RiskVoiceGuidance';

export function MotherDashboard() {
  const navigate = useNavigate();
  const { language, loggedInMother, notifications, markNotificationAsRead, getTodayTasks, addTask, toggleTaskCompletion, deleteTask } = useApp();
  const [newTaskText, setNewTaskText] = useState('');

  const [mother, setMother] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [apiNotifications, setApiNotifications] = useState<any[]>([]);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{ id: string; role: 'user' | 'assistant' | 'error'; content: string }>>([]);
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isChatOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, chatLoading, isChatOpen]);

  const handleSendChat = async () => {
    const trimmed = chatInput.trim();
    if (!trimmed || chatLoading) return;

    const userMsg = { id: `${Date.now()}-u`, role: 'user' as const, content: trimmed };
    const history: ChatHistoryMessage[] = chatMessages
      .filter((m): m is { id: string; role: 'user' | 'assistant'; content: string } => m.role === 'user' || m.role === 'assistant')
      .map((m) => ({ role: m.role, content: m.content }));

    setChatMessages((prev) => [...prev, userMsg]);
    setChatInput('');
    setChatLoading(true);

    try {
      const data = await chatWithAI({
        message: trimmed,
        history,
        context: {
          pregnancyWeek: mother?.pregnancyWeek,
          riskLevel: mother?.riskLevel,
          language,
          isPostnatal: mother?.isPostnatal,
        },
      });
      setChatMessages((prev) => [
        ...prev,
        { id: `${Date.now()}-a`, role: 'assistant', content: data.reply },
      ]);
    } catch (err: any) {
      setChatMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-e`,
          role: 'error',
          content: err?.message || 'Unable to reach the AI Health Assistant. Please try again.',
        },
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  // Redirect if not logged in
  useEffect(() => {
    if (!loggedInMother) {
      navigate('/mother-login');
    } else {
      loadMotherData();
    }
  }, [loggedInMother, navigate]);

  const loadMotherData = async () => {
    setLoading(true);
    const m = await getMotherDetails(loggedInMother!);
    const notifs = await getNotifications(loggedInMother!);
    setMother(m);
    setApiNotifications(notifs);
    setLoading(false);
  };
  
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Activity className="w-16 h-16 text-pink-500 animate-spin" />
      </div>
    );
  }

  if (!mother) {
    return null;
  }

  // Combine local context notifications with backend notifications (mapped to local format)
  const backendNotifs = apiNotifications.map((n: any) => ({
    id: n.id.toString(),
    motherId: n.mother_id.toString(),
    type: n.type,
    message: n.message,
    timestamp: n.timestamp || new Date().toISOString(),
    read: false // simplistic approach
  }));

  const allNotifications = [...backendNotifs, ...notifications.filter((n: any) => n.motherId === mother.id)];
  
  const motherNotifications = allNotifications;
  const unreadCount = motherNotifications.filter(n => !n.read).length;
  
  const todayTasks = getTodayTasks(mother.id);
  const completedTasksCount = todayTasks.filter((task: any) => task.completed).length;

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTaskText.trim()) {
      addTask({
        motherId: mother.id,
        text: newTaskText.trim(),
        completed: false,
      });
      setNewTaskText('');
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'bg-green-100 text-green-700 border-green-300';
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'high': return 'bg-red-100 text-red-700 border-red-300';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getRiskBadgeColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'bg-green-500';
      case 'medium': return 'bg-yellow-500';
      case 'high': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'health': return 'bg-red-50 border-l-4 border-red-400';
      case 'anc': return 'bg-blue-50 border-l-4 border-blue-400';
      case 'nutrition': return 'bg-green-50 border-l-4 border-green-400';
      case 'emergency': return 'bg-red-100 border-l-4 border-red-600';
      default: return 'bg-gray-50 border-l-4 border-gray-400';
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'health': return <AlertCircle className="w-5 h-5 text-red-600" />;
      case 'anc': return <Calendar className="w-5 h-5 text-blue-600" />;
      case 'nutrition': return <Activity className="w-5 h-5 text-green-600" />;
      case 'emergency': return <Bell className="w-5 h-5 text-red-600" />;
      default: return <Bell className="w-5 h-5 text-gray-600" />;
    }
  };

  const getNotificationTypeLabel = (type: string) => {
    switch (type) {
      case 'health': return t('healthAlert', language);
      case 'anc': return t('ancReminder', language);
      case 'nutrition': return t('nutritionAdvice', language);
      case 'emergency': return t('emergencyAlert', language);
      default: return type;
    }
  };

  const latestRecord = mother.healthRecords && mother.healthRecords.length > 0 ? mother.healthRecords[0] : null;

  const getRiskText = (risk: string) => {
    switch (risk) {
      case 'low': return t('lowRisk', language);
      case 'medium': return t('mediumRisk', language);
      case 'high': return t('highRisk', language);
      default: return risk;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-blue-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-500 to-blue-500 text-white p-6 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => {
                navigate('/');
              }}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>{t('backToLogin', language)}</span>
            </button>
            <div className="flex items-center gap-4">
              <LanguageSelector variant="navbar" />
              <div className="relative">
                <Bell className="w-6 h-6" />
                {unreadCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <Heart className="w-8 h-8" />
            </div>
            <div>
              <p className="text-pink-100">{t('welcome', language)}, {mother.name}!</p>
              <h1 className="text-3xl" style={{ fontWeight: 700 }}>{t('myPregnancyJourney', language)}</h1>
              <p className="text-pink-100">{t('appName', language)} - {t('healthCompanion', language)}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-2xl mb-2" style={{ fontWeight: 600 }}>{mother.name}</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">{t('age', language)}:</span>
                  <span className="ml-2" style={{ fontWeight: 600 }}>{mother.age} {t('years', language)}</span>
                </div>
                <div>
                  <span className="text-gray-600">{t('bloodGroup', language)}:</span>
                  <span className="ml-2" style={{ fontWeight: 600 }}>{mother.bloodGroup}</span>
                </div>
                <div>
                  <span className="text-gray-600">{t('village', language)}:</span>
                  <span className="ml-2" style={{ fontWeight: 600 }}>{mother.village}</span>
                </div>
                <div>
                  <span className="text-gray-600">{t('pregnancyWeek', language)}:</span>
                  <span className="ml-2" style={{ fontWeight: 600 }}>{t('week', language)} {mother.pregnancyWeek}</span>
                </div>
              </div>
            </div>
            <div className={`px-4 py-2 rounded-full border-2 ${getRiskColor(mother.riskLevel)}`}>
              <span style={{ fontWeight: 600 }}>{getRiskText(mother.riskLevel)}</span>
            </div>
          </div>
        </div>

        {/* Conditional rendering: Postnatal or Pregnancy content */}
        {mother.isPostnatal ? (
          <PostnatalDashboardContent mother={mother} language={language} />
        ) : (
          <>
            {/* Pregnancy Week Tracker */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl mb-4 flex items-center gap-2" style={{ fontWeight: 600 }}>
                <Calendar className="w-6 h-6 text-pink-500" />
                {t('pregnancyProgress', language)}
              </h3>
              <div className="relative">
                <div className="flex justify-between mb-2 text-sm text-gray-600">
                  <span>{t('week', language)} 1</span>
                  <span>{t('week', language)} {mother.pregnancyWeek}</span>
                  <span>{t('week', language)} 40</span>
                </div>
                <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-pink-400 to-pink-600 rounded-full transition-all duration-500"
                    style={{ width: `${(mother.pregnancyWeek / 40) * 100}%` }}
                  ></div>
                </div>
                <div className="mt-4 p-4 bg-pink-50 rounded-lg">
                  <p className="text-sm text-gray-700">
                    <strong>{t('week', language)} {mother.pregnancyWeek}:</strong> Your baby is growing rapidly! Continue taking your prenatal vitamins and staying hydrated.
                  </p>
                </div>
              </div>
            </div>

            {/* Health Records & AI Risk Status */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Health Records */}
              {latestRecord && (
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h3 className="text-xl mb-4 flex items-center gap-2" style={{ fontWeight: 600 }}>
                    <Activity className="w-6 h-6 text-blue-500" />
                    {t('latestHealthRecords', language)}
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Activity className="w-5 h-5 text-blue-600" />
                        <span className="text-gray-700">{t('bloodPressure', language)}</span>
                      </div>
                      <span style={{ fontWeight: 600 }}>{latestRecord.bp} mmHg</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Droplet className="w-5 h-5 text-red-600" />
                        <span className="text-gray-700">{t('hemoglobin', language)}</span>
                      </div>
                      <span style={{ fontWeight: 600 }}>{latestRecord.hemoglobin} g/dL</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <TrendingUp className="w-5 h-5 text-purple-600" />
                        <span className="text-gray-700">{t('bloodSugar', language)}</span>
                      </div>
                      <span style={{ fontWeight: 600 }}>{latestRecord.sugar} mg/dL</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Scale className="w-5 h-5 text-green-600" />
                        <span className="text-gray-700">{t('weight', language)}</span>
                      </div>
                      <span style={{ fontWeight: 600 }}>{latestRecord.weight} kg</span>
                    </div>
                  </div>
                </div>
              )}

              {/* AI Risk Status & Upcoming Visits */}
              <div className="space-y-6">
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h3 className="text-xl mb-4 flex items-center gap-2" style={{ fontWeight: 600 }}>
                    <AlertCircle className="w-6 h-6 text-green-500" />
                    {t('aiRiskAssessment', language)}
                  </h3>
                  <div className={`p-6 rounded-lg border-2 ${getRiskColor(mother.riskLevel)}`}>
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-4 h-4 rounded-full ${getRiskBadgeColor(mother.riskLevel)}`}></div>
                      <span className="text-2xl" style={{ fontWeight: 700 }}>{getRiskText(mother.riskLevel)}</span>
                    </div>
                    <p className="text-sm">
                      {mother.riskLevel === 'low' && 'Your pregnancy is progressing well. Keep following your care plan and attend regular checkups.'}
                      {mother.riskLevel === 'medium' && 'Some parameters need monitoring. Follow your healthcare worker\'s advice closely.'}
                      {mother.riskLevel === 'high' && 'Important: Please consult with your healthcare provider immediately.'}
                    </p>
                  </div>
                  {/* Voice Guidance for AI Risk Assessment */}
                  <RiskVoiceGuidance mother={mother} language={language} />
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h3 className="text-xl mb-4 flex items-center gap-2" style={{ fontWeight: 600 }}>
                    <Calendar className="w-6 h-6 text-blue-500" />
                    {t('upcomingANCVisit', language)}
                  </h3>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-gray-600">{t('nextCheckup', language)}</p>
                    <p className="text-xl mt-1" style={{ fontWeight: 600 }}>
                      {new Date(mother.nextAncVisit).toLocaleDateString(language === 'en' ? 'en-US' : 'hi-IN', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Notifications from ASHA Worker */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl mb-4 flex items-center gap-2" style={{ fontWeight: 600 }}>
            <Bell className="w-6 h-6 text-yellow-500" />
            {t('notifications', language)}
            {unreadCount > 0 && (
              <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">{unreadCount}</span>
            )}
          </h3>
          <div className="space-y-3">
            {motherNotifications.length > 0 ? (
              motherNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`flex items-start gap-3 p-4 rounded ${getNotificationColor(notification.type)} ${!notification.read ? 'border-2' : ''}`}
                  onClick={() => markNotificationAsRead(notification.id)}
                >
                  {getNotificationIcon(notification.type)}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <p style={{ fontWeight: 600 }}>{getNotificationTypeLabel(notification.type)}</p>
                      <span className="text-xs text-gray-500">
                        {new Date(notification.timestamp).toLocaleTimeString(language === 'en' ? 'en-US' : 'hi-IN', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700">{notification.message}</p>
                    {!notification.read && (
                      <span className="inline-block mt-2 text-xs bg-blue-500 text-white px-2 py-1 rounded">New</span>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Bell className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                <p>No notifications yet</p>
              </div>
            )}
          </div>
        </div>

        {/* AI Chat Assistant */}
        <button
          type="button"
          onClick={() => setIsChatOpen(true)}
          className="w-full bg-gradient-to-r from-pink-500 to-blue-500 text-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
        >
          <div className="flex items-center justify-center gap-3">
            <MessageCircle className="w-6 h-6" />
            <span className="text-xl" style={{ fontWeight: 600 }}>{t('chatWithAI', language)}</span>
          </div>
          <p className="text-sm text-pink-100 mt-2">{t('instantAnswers', language)}</p>
        </button>

        {isChatOpen && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl flex flex-col max-h-[85vh] overflow-hidden">
              <div className="bg-gradient-to-r from-pink-500 to-blue-500 text-white p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-6 h-6" />
                  <div>
                    <h3 className="text-lg" style={{ fontWeight: 600 }}>{t('chatWithAI', language)}</h3>
                    <p className="text-xs text-pink-100">{t('instantAnswers', language)}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsChatOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-white/20 transition-colors"
                  aria-label="Close chat"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="px-4 py-2 bg-amber-50 border-b border-amber-200 text-xs text-amber-800">
                General pregnancy education only — not a medical diagnosis. Contact your doctor or ASHA worker immediately for urgent symptoms.
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
                {chatMessages.length === 0 && (
                  <div className="text-center py-8 text-gray-500 text-sm">
                    Ask any pregnancy or maternal health question below to start chatting.
                  </div>
                )}
                {chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm whitespace-pre-wrap ${
                        msg.role === 'user'
                          ? 'bg-blue-600 text-white rounded-br-sm'
                          : msg.role === 'error'
                          ? 'bg-red-50 text-red-700 border border-red-200 rounded-bl-sm'
                          : 'bg-white text-gray-800 border border-gray-200 shadow-sm rounded-bl-sm'
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))}
                {chatLoading && (
                  <div className="flex justify-start">
                    <div className="bg-white text-gray-600 border border-gray-200 rounded-2xl rounded-bl-sm px-4 py-3 text-sm flex items-center gap-2 shadow-sm">
                      <Loader2 className="w-4 h-4 animate-spin text-blue-500" />
                      <span>Thinking...</span>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendChat();
                }}
                className="p-4 bg-white border-t border-gray-200 flex items-center gap-2"
              >
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendChat();
                    }
                  }}
                  placeholder="Ask a pregnancy health question..."
                  disabled={chatLoading}
                  className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 disabled:bg-gray-100"
                />
                <button
                  type="submit"
                  disabled={chatLoading || !chatInput.trim()}
                  className="bg-gradient-to-r from-pink-500 to-blue-500 text-white px-4 py-3 rounded-lg hover:opacity-90 disabled:opacity-50 flex items-center gap-2 transition-opacity"
                >
                  <Send className="w-4 h-4" />
                  <span className="text-sm" style={{ fontWeight: 600 }}>Send</span>
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Today's Tasks */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl mb-4 flex items-center gap-2" style={{ fontWeight: 600 }}>
            <CheckSquare className="w-6 h-6 text-green-500" />
            {t('todaysTasks', language)}
            {completedTasksCount > 0 && (
              <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">{completedTasksCount}/{todayTasks.length}</span>
            )}
          </h3>
          <div className="space-y-3">
            {todayTasks.length > 0 ? (
              todayTasks.map((task) => (
                <div
                  key={task.id}
                  className={`flex items-start gap-3 p-4 rounded ${task.completed ? 'bg-green-50 border-l-4 border-green-400' : 'bg-gray-50 border-l-4 border-gray-400'}`}
                >
                  <button
                    onClick={() => toggleTaskCompletion(task.id)}
                    className={`w-5 h-5 ${task.completed ? 'text-green-600' : 'text-gray-600'}`}
                  >
                    {task.completed ? <CheckSquare className="w-5 h-5" /> : <Square className="w-5 h-5" />}
                  </button>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <p style={{ fontWeight: 600 }}>{task.text}</p>
                      <button
                        onClick={() => deleteTask(task.id)}
                        className="text-red-600"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <CheckSquare className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                <p>No tasks yet</p>
              </div>
            )}
          </div>
          <form onSubmit={handleAddTask} className="mt-4">
            <div className="flex items-center gap-3">
              <input
                type="text"
                value={newTaskText}
                onChange={(e) => setNewTaskText(e.target.value)}
                placeholder={t('addNewTask', language)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
              <button
                type="submit"
                className="bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition-all duration-300"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}