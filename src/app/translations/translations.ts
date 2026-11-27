import { Language } from '../context/AppContext';

export const translations = {
  // Login Page
  appName: {
    en: 'MatriSense AI',
    hi: 'मैट्रीसेंस एआई',
    mr: 'मॅट्रीसेन्स एआय',
  },
  tagline: {
    en: 'Smart Maternal Healthcare Platform',
    hi: 'स्मार्ट मातृ स्वास्थ्य प्लेटफ़ॉर्म',
    mr: 'स्मार्ट मातृ आरोग्य प्लॅटफॉर्म',
  },
  motherLogin: {
    en: 'Mother Login',
    hi: 'माँ लॉगिन',
    mr: 'आई लॉगिन',
  },
  ashaWorkerLogin: {
    en: 'ASHA Worker Login',
    hi: 'आशा कार्यकर्ता लॉगिन',
    mr: 'आशा कार्यकर्ता लॉगिन',
  },
  governmentLogin: {
    en: 'Government Login',
    hi: 'सरकारी लॉगिन',
    mr: 'सरकारी लॉगिन',
  },
  trackPregnancy: {
    en: 'Track your pregnancy journey',
    hi: 'अपनी गर्भावस्था यात्रा ट्रैक करें',
    mr: 'आपला गर्भधारणा प्रवास ट्रॅक करा',
  },
  manageHealth: {
    en: 'Manage maternal health care',
    hi: 'मातृ स्वास्थ्य देखभाल प्रबंधित करें',
    mr: 'मातृ आरोग्य सेवा व्यवस्थापित करा',
  },
  monitorAnalytics: {
    en: 'Monitor health analytics',
    hi: 'स्वास्थ्य विश्लेषण मॉनिटर करें',
    mr: 'आरोग्य विश्लेषण मॉनिटर करा',
  },

  // Mother Login Page
  phoneNumber: {
    en: 'Phone Number',
    hi: 'फोन नंबर',
    mr: 'फोन नंबर',
  },
  enterPhone: {
    en: 'Enter your phone number',
    hi: 'अपना फोन नंबर दर्ज करें',
    mr: 'आपला फोन नंबर प्रविष्ट करा',
  },
  otp: {
    en: 'OTP',
    hi: 'ओटीपी',
    mr: 'ओटीपी',
  },
  enterOTP: {
    en: 'Enter OTP',
    hi: 'ओटीपी दर्ज करें',
    mr: 'ओटीपी प्रविष्ट करा',
  },
  sendOTP: {
    en: 'Send OTP',
    hi: 'ओटीपी भेजें',
    mr: 'ओटीपी पाठवा',
  },
  verifyLogin: {
    en: 'Verify & Login',
    hi: 'सत्यापित करें और लॉगिन करें',
    mr: 'सत्यापित करा आणि लॉगिन करा',
  },
  backToLogin: {
    en: 'Back to Login',
    hi: 'लॉगिन पर वापस जाएं',
    mr: 'लॉगिनवर परत जा',
  },

  // Mother Dashboard
  welcome: {
    en: 'Welcome',
    hi: 'स्वागत है',
    mr: 'स्वागत आहे',
  },
  myPregnancyJourney: {
    en: 'My Pregnancy Journey',
    hi: 'मेरी गर्भावस्था यात्रा',
    mr: 'माझा गर्भधारणा प्रवास',
  },
  healthCompanion: {
    en: 'Your health companion',
    hi: 'आपका स्वास्थ्य साथी',
    mr: 'तुमचा आरोग्य साथी',
  },
  age: {
    en: 'Age',
    hi: 'उम्र',
    mr: 'वय',
  },
  years: {
    en: 'years',
    hi: 'वर्ष',
    mr: 'वर्षे',
  },
  bloodGroup: {
    en: 'Blood Group',
    hi: 'रक्त समूह',
    mr: 'रक्त गट',
  },
  village: {
    en: 'Village',
    hi: 'गाँव',
    mr: 'गाव',
  },
  pregnancyWeek: {
    en: 'Pregnancy Week',
    hi: 'गर्भावस्था सप्ताह',
    mr: 'गर्भधार���ा आठवडा',
  },
  week: {
    en: 'Week',
    hi: 'सप्ताह',
    mr: 'आठवडा',
  },
  lowRisk: {
    en: 'LOW RISK',
    hi: 'कम जोखिम',
    mr: 'कमी धोका',
  },
  mediumRisk: {
    en: 'MEDIUM RISK',
    hi: 'मध्यम जोखिम',
    mr: 'मध्यम धोका',
  },
  highRisk: {
    en: 'HIGH RISK',
    hi: 'उच्च जोखिम',
    mr: 'उच्च धोका',
  },
  // Voice Guidance Messages for Risk Assessment
  voiceLowRiskMessage: {
    en: 'Your risk level is low. Your pregnancy is progressing well. Keep following your care plan and attend regular checkups. Continue taking your prenatal vitamins and maintaining a healthy diet.',
    hi: 'आपकी जोखिम का स्तर कम है। आपकी गर्भावस्था अच्छी तरह से आगे बढ़ रही है। अपनी देखभाल योजना का पालन करते रहें और नियमित जांच में भाग लें। अपने प्रसव पूर्व विटामिन लेना जारी रखें और स्वस्थ आहार बनाए रखें।',
    mr: 'तुमचा धोक्याचा स्तर कमी आहे. तुमची गर्भधारणा चांगली वाढत आहे. तुमच्या काळजी योजनेचे पालन करत रहा आणि नियमित तपासणीला उपस्थित राहा. तुमची प्रसवपूर्व जीवनसत्त्वे घेत रहा आणि निरोगी आहार राखा.',
  },
  voiceMediumRiskMessage: {
    en: 'Your risk level is medium. Some health parameters need attention. Please increase monitoring frequency and follow nutritional counseling. Contact your ASHA worker regularly and follow all recommendations carefully.',
    hi: 'आपकी जोखिम का स्तर मध्यम है। कुछ स्वास्थ्य मापदंडों पर ध्यान देने की आवश्यकता है। कृपया निगरानी की आवृत्ति बढ़ाएं और पोषण परामर्श का पालन करें। अपनी आशा कार्यकर्ता से नियमित रूप से संपर्क करें और सभी सिफारिशों का सावधानीपूर्वक पालन करें।',
    mr: 'तुमचा धोक्याचा स्तर मध्यम आहे. काही आरोग्य घटकांवर लक्ष देण्याची गरज आहे. कृपया देखरेखीची वारंवारता वाढवा आणि पोषण सल्ल्याचे पालन करा. तुमच्या आशा कार्यकर्त्याशी नियमितपणे संपर्क साधा आणि सर्व शिफारशींचे काळजीपूर्वक पालन करा.',
  },
  voiceHighRiskMessage: {
    en: 'Important alert: Your risk level is high. Immediate medical attention is required. Please contact your healthcare provider or nearest health facility immediately. This is urgent and needs immediate care.',
    hi: 'महत्वपूर्ण चेतावनी: आपकी जोखिम का स्तर उच्च है। तत्काल चिकित्सा ध्यान देने की आवश्यकता है। कृपया तुरंत अपने स्वास्थ्य सेवा प्रदाता या निकटतम स्वास्थ्य सुविधा से संपर्क करें। यह जरूरी है और तत्काल देखभाल की आवश्यकता है।',
    mr: 'महत्त्वाचा इशारा: तुमचा धोक्याचा स्तर उच्च आहे. तात्काळ वैद्यकीय लक्ष आवश्यक आहे. कृपया तुमच्या आरोग्य सेवा प्रदात्याशी किंवा जवळच्या आरोग्य सुविधेशी लगेच संपर्क साधा. हे तातडीचे आहे आणि त्वरित काळजी आवश्यक आहे.',
  },
  voicePostnatalLowRiskMessage: {
    en: 'Your postnatal recovery risk level is low. Continue resting well, eating nutritious meals, staying hydrated, and attending your scheduled postnatal checkups.',
    hi: 'आपकी प्रसवोत्तर रिकवरी का जोखिम स्तर कम है। अच्छी तरह आराम करना, पौष्टिक भोजन लेना, पर्याप्त पानी पीना और नियमित जांच कराना जारी रखें।',
    mr: 'तुमचा प्रसूतीनंतरचा धोका स्तर कमी आहे. पुरेशी विश्रांती घ्या, पौष्टिक आहार घ्या, भरपूर पाणी प्या आणि नियमित तपासणीस उपस्थित राहा.',
  },
  voicePostnatalMediumRiskMessage: {
    en: 'Your postnatal recovery risk level is medium. Please monitor your symptoms closely, follow your ASHA worker guidance, and schedule a checkup with your healthcare provider.',
    hi: 'आपकी प्रसवोत्तर रिकवरी का जोखिम स्तर मध्यम है। कृपया अपने लक्षणों पर ध्यान दें, आशा कार्यकर्ता की सलाह का पालन करें और डॉक्टर से जांच कराएं।',
    mr: 'तुमचा प्रसूतीनंतरचा धोका स्तर मध्यम आहे. कृपया तुमच्या लक्षणांवर लक्ष ठेवा, आशा कार्यकर्त्याच्या सल्ल्याचे पालन करा आणि डॉक्टरांची तपासणी करून घ्या.',
  },
  voicePostnatalHighRiskMessage: {
    en: 'Important alert: Your postnatal recovery risk level is high. Please contact your doctor or nearest health facility immediately for urgent postnatal care.',
    hi: 'महत्वपूर्ण चेतावनी: आपकी प्रसवोत्तर रिकवरी का जोखिम स्तर उच्च है। तत्काल देखभाल के लिए कृपया तुरंत अपने डॉक्टर या निकटतम स्वास्थ्य केंद्र से संपर्क करें।',
    mr: 'महत्त्वाचा इशारा: तुमचा प्रसूतीनंतरचा धोका स्तर उच्च आहे. तातडीच्या काळजीसाठी कृपया लगेच तुमच्या डॉक्टरांशी किंवा जवळच्या आरोग्य केंद्राशी संपर्क साधा.',
  },
  pregnancyProgress: {
    en: 'Pregnancy Progress',
    hi: 'गर्भावस्था प्रगति',
    mr: 'गर्भधारणा प्रगती',
  },
  latestHealthRecords: {
    en: 'Latest Health Records',
    hi: 'नवीनतम स्वास्थ्य रिकॉर्ड',
    mr: 'नवीनतम आरोग्य रेकॉर्ड',
  },
  bloodPressure: {
    en: 'Blood Pressure',
    hi: 'रक्तचाप',
    mr: 'रक्तदाब',
  },
  hemoglobin: {
    en: 'Hemoglobin',
    hi: 'हीमोग्लोबिन',
    mr: 'हिमोग्लोबिन',
  },
  bloodSugar: {
    en: 'Blood Sugar',
    hi: 'रक्त शर्करा',
    mr: 'रक्त साखर',
  },
  weight: {
    en: 'Weight',
    hi: 'वजन',
    mr: 'वजन',
  },
  aiRiskAssessment: {
    en: 'AI Risk Assessment',
    hi: 'एआई जोखिम मूल्यांकन',
    mr: 'एआय धोका मूल्यांकन',
  },
  upcomingANCVisit: {
    en: 'Upcoming ANC Visit',
    hi: 'आगामी एएनसी विज़िट',
    mr: 'आामी एएनसी भेट',
  },
  nextCheckup: {
    en: 'Next Checkup',
    hi: 'अगली जांच',
    mr: 'पुढील तपासणी',
  },
  notifications: {
    en: 'Notifications & Reminders',
    hi: 'सूचनाएं और अनुस्मारक',
    mr: 'सूचना आणि स्मरणपत्रे',
  },
  chatWithAI: {
    en: 'Chat with AI Health Assistant',
    hi: 'एआई स्वास्थ्य सहायक से चैट करें',
    mr: 'एआय आरोग्य सहाय्यकाशी चॅट करा',
  },
  instantAnswers: {
    en: 'Get instant answers to your pregnancy questions',
    hi: 'अपने गर्भावस्था प्रश्नों के तुरंत उत्तर पाएं',
    mr: 'तुमच्या गर्भधारणा प्रश्नांची तात्काळ उत्तरे मिळवा',
  },

  // ASHA Worker Dashboard
  ashaDashboard: {
    en: 'ASHA Worker Dashboard',
    hi: 'आशा कार्यकर्ता डैशबोर्ड',
    mr: 'आशा कार्यकर्ता डॅशबोर्ड',
  },
  maternalHealthSystem: {
    en: 'Maternal Health Management System',
    hi: 'मातृ स्वास्थ्य प्रबंधन ्रणाली',
    mr: 'मातृ आरोग्य व्यवस्थापन प्रणाली',
  },
  registerNewMother: {
    en: 'Register New Mother',
    hi: 'नई माँ पंजीकृत करें',
    mr: 'नवीन आई नोंदणी करा',
  },
  registeredMothers: {
    en: 'Registered Mothers',
    hi: 'पंजीकृत माताएं',
    mr: 'नोंदणीकृत माता',
  },
  healthRecords: {
    en: 'Health Records',
    hi: 'स्वास्थ्य रिकॉर्ड',
    mr: 'आरोग्य रेकॉर्ड',
  },
  addRecord: {
    en: 'Add Record',
    hi: 'रिकॉर्ड जोड़ें',
    mr: 'रेकॉर्ड जोडा',
  },
  sendNotification: {
    en: 'Send Notification',
    hi: 'सूचना भेजें',
    mr: 'सूचना पाठवा',
  },
  date: {
    en: 'Date',
    hi: 'तारीख',
    mr: 'तारीख',
  },
  actions: {
    en: 'Actions',
    hi: 'क्रियाएँ',
    mr: 'क्रिया',
  },
  cancel: {
    en: 'Cancel',
    hi: 'रद्द करें',
    mr: 'रद्द करा',
  },
  register: {
    en: 'Register',
    hi: 'पंजीकृत करें',
    mr: 'नोंदणी करा',
  },
  save: {
    en: 'Save Record',
    hi: 'रिकॉर्ड सहेजें',
    mr: 'रेकॉर्ड जत करा',
  },
  send: {
    en: 'Send',
    hi: 'भेजें',
    mr: 'पाठवा',
  },

  // Notification Types
  healthAlert: {
    en: 'Health Alert',
    hi: 'स्वास्थ्य चेतावनी',
    mr: 'आरोग्य इशारा',
  },
  ancReminder: {
    en: 'ANC Visit Reminder',
    hi: 'एएनसी विज़िट अनुस्मारक',
    mr: 'एएनसी भेट स्मरणपत���र',
  },
  nutritionAdvice: {
    en: 'Nutrition Advice',
    hi: 'पोषण सलाह',
    mr: 'पोषण सल्ला',
  },
  emergencyAlert: {
    en: 'Emergency Alert',
    hi: 'आपातकालीन चेतावनी',
    mr: 'आपत्कालीन इशारा',
  },

  // Government Dashboard
  governmentDashboard: {
    en: 'Government Health Dashboard',
    hi: 'सरकारी स्वास्थ्य डैशबोर्ड',
    mr: 'सरकारी आरोग्य डॅशबोर्ड',
  },
  monitoringSystem: {
    en: 'Maternal Health Monitoring & Analytics System',
    hi: 'मातृ स्वास्थ्य निगरानी और विश्लेषण प्रणाली',
    mr: 'मातृ आरोग्य निरीक्क आणि विश्लेषण प्रणाली',
  },
  totalPregnancies: {
    en: 'Total Pregnancies',
    hi: 'कुल गर्भधारण',
    mr: 'एकूण गर्भधारणा',
  },
  highRiskCases: {
    en: 'High Risk Cases',
    hi: 'उच्च जोखिम मामले',
    mr: 'उच्च धोका प्रकरणे',
  },
  mediumRiskCases: {
    en: 'Medium Risk Cases',
    hi: 'मध्यम जोखिम मामले',
    mr: 'मध्यम धोका प्रकरणे',
  },
  missedAncVisits: {
    en: 'Missed ANC Visits',
    hi: 'छूटी हुई एएनसी विज़िट',
    mr: 'सुटलेल्या एएनसी भेटी',
  },
  riskDistribution: {
    en: 'Risk Distribution',
    hi: 'जोखिम वितरण',
    mr: 'धोका वितरण',
  },
  villageWiseDistribution: {
    en: 'Village-wise Risk Distribution',
    hi: 'गाँव-वार जोखिम वितरण',
    mr: 'गाव-निहाय धोका वितरण',
  },

  // Common
  fullName: {
    en: 'Full Name',
    hi: 'पूरा नाम',
    mr: 'पूर्ण नाव',
  },
  message: {
    en: 'Message',
    hi: 'संदेश',
    mr: 'संदेश',
  },
  notificationType: {
    en: 'Notification Type',
    hi: 'सूचना प्रकार',
    mr: 'सूचना प्रकार',
  },
  selectLanguage: {
    en: 'Select Language',
    hi: 'भाषा चुनें',
    mr: 'भाषा निवडा',
  },
  noRecords: {
    en: 'No health records yet',
    hi: 'अभी तक कोई स्वास्थ्य रिकॉर्ड नहीं',
    mr: 'अद्याप आरोग्य रेकॉर्ड नाही',
  },
  addFirstRecord: {
    en: 'Click "Add Record" to add the first health record',
    hi: 'पहला स्वास्थ्य रिकॉर्ड जोड़ने के लिए "रिकॉर्ड जोड़ें" पर क्लिक करें',
    mr: 'पहिला आरोग्य रेकॉर्ड जोडण्यासाठी "रेकॉर्ड जोडा" वर क्लिक करा',
  },
  monthlyRegistrations: {
    en: 'Monthly Registrations & High Risk Cases',
    hi: 'मासिक पंजीकरण और उच्च जोखिम मामले',
    mr: 'मासिक नोंदणी आणि उच्च धोका प्रकरणे',
  },
  villageWiseRiskDistribution: {
    en: 'Village-wise Risk Distribution',
    hi: 'गाँव-वार जोखिम वितरण',
    mr: 'गाव-निहाय धोका वितरण',
  },
  recentHighRiskAlerts: {
    en: 'Recent High Risk Alerts',
    hi: 'हाल की उच्च जोखिम चेतावनियां',
    mr: 'अलीकडील उच्च धोका इशारे',
  },
  maternalHealthStatisticsSummary: {
    en: 'Maternal Health Statistics Summary',
    hi: 'मातृ स्वास्थ्य सांख्यिकी सारांश',
    mr: 'मातृ आरोग्य सांख्यिकी सारांश',
  },
  metric: {
    en: 'Metric',
    hi: 'मीट्रिक',
    mr: 'मेट्रिक',
  },
  count: {
    en: 'Count',
    hi: 'गिनती',
    mr: 'मोजणी',
  },
  percentage: {
    en: 'Percentage',
    hi: 'प्रतिशत',
    mr: 'टक्केवारी',
  },
  status: {
    en: 'Status',
    hi: 'स्थिति',
    mr: 'स्थिती',
  },
  totalPregnanciesRegistered: {
    en: 'Total Pregnancies Registered',
    hi: 'कुल गर्भधारण पंजीकृत',
    mr: 'एकूण गर्भधारणा नोंदणीकृत',
  },
  lowRiskCases: {
    en: 'Low Risk Cases',
    hi: 'कम जोखिम मामले',
    mr: 'कमी धोका प्रकरणे',
  },
  active: {
    en: 'Active',
    hi: 'सक्रिय',
    mr: 'सक्रिय',
  },
  good: {
    en: 'Good',
    hi: 'अच्छा',
    mr: 'चांगले',
  },
  monitor: {
    en: 'Monitor',
    hi: 'निगरानी',
    mr: 'निरीक���षण',
  },
  critical: {
    en: 'Critical',
    hi: 'गंभीर',
    mr: 'गंभीर',
  },
  followUpRequired: {
    en: 'Follow-up Required',
    hi: 'अनुवर्ती आवश्यक',
    mr: 'पाठपुरावा आवश्यक',
  },
  
  // Today's Tasks
  todaysTasks: {
    en: 'Today\'s Tasks',
    hi: 'आज के कार्य',
    mr: 'आजचे कार्य',
  },
  addTask: {
    en: 'Add Task',
    hi: 'कार्य जोड़ें',
    mr: 'कार्य जोडा',
  },
  addNewTask: {
    en: 'Add New Task',
    hi: 'नया कार्य जोड़ें',
    mr: 'नवीन कार्य जोडा',
  },
  taskPlaceholder: {
    en: 'e.g., Yoga, Meditation, Take vitamins...',
    hi: 'उदाहरण: योग, ध्यान, विटामिन लें...',
    mr: 'उदाहरण: योग, ध्यान, जीवनसत्त्वे घ्या...',
  },
  noTasksYet: {
    en: 'No tasks added yet',
    hi: 'अभी तक कोई कार्य नहीं जोड़ा गया',
    mr: 'अद्याप कोणतेही कार्य जोडलेले नाही',
  },
  addFirstTask: {
    en: 'Add your first task for today!',
    hi: 'आज के लिए अपना पहला कार्य जोड़ें!',
    mr: 'आजसाठी तुमचे पहिले कार्य जोडा!',
  },
  tasksCompleted: {
    en: 'tasks completed',
    hi: 'कार्य पूर्ण',
    mr: 'कार्ये पूर्ण',
  },
  deleteTask: {
    en: 'Delete',
    hi: 'हटाएं',
    mr: 'हटवा',
  },
  
  // Postnatal Care
  postnatalRecoveryStatus: {
    en: 'Postnatal Recovery Status',
    hi: 'प्रसवोत्तर रिकवरी स्थिति',
    mr: 'प्रसूतिनंतर पुनर्प्राप्ती स्थिती',
  },
  recoveryWeek: {
    en: 'Recovery Week',
    hi: 'रिकवरी सप्ताह',
    mr: 'पुनर्प्राप्ती आठवडा',
  },
  normalRecovery: {
    en: 'Normal Recovery',
    hi: 'सामान्य रिकवरी',
    mr: 'सामान्य पुनर्प्राप्ती',
  },
  slowRecovery: {
    en: 'Slow Recovery',
    hi: 'धीमी रिकवरी',
    mr: 'मंद पुनर्प्राप्ती',
  },
  criticalRecovery: {
    en: 'Critical - Needs Attention',
    hi: 'गंभीर - ध्यान की जरूरत',
    mr: 'गंभीर - लक्ष आवश्यक',
  },
  deliveryDate: {
    en: 'Delivery Date',
    hi: 'प्रसव तिथि',
    mr: 'प्रसूती तारीख',
  },
  motherHealthRecords: {
    en: 'Mother Health Records',
    hi: 'माँ स्वास्थ्य रिकॉर्ड',
    mr: 'आई आरोग्य रेकॉर्ड',
  },
  bleedingLevel: {
    en: 'Bleeding Level',
    hi: 'रक्तस्राव स्तर',
    mr: 'रक्तस्त्राव पातळी',
  },
  bodyTemperature: {
    en: 'Body Temperature',
    hi: 'शरीर का तापमान',
    mr: 'शरीराचे तापमान',
  },
  energyLevel: {
    en: 'Energy Level',
    hi: 'ऊर्जा स्तर',
    mr: 'ऊर्जा पातळी',
  },
  normalBleeding: {
    en: 'Normal',
    hi: 'सामान्य',
    mr: 'सामान्य',
  },
  moderateBleeding: {
    en: 'Moderate',
    hi: 'मध्यम',
    mr: 'मध्यम',
  },
  heavyBleeding: {
    en: 'Heavy',
    hi: 'भारी',
    mr: 'जास्त',
  },
  goodEnergy: {
    en: 'Good',
    hi: 'अच्छा',
    mr: 'चांगले',
  },
  moderateEnergy: {
    en: 'Moderate',
    hi: 'मध्यम',
    mr: 'मध्यम',
  },
  lowEnergy: {
    en: 'Low',
    hi: 'कम',
    mr: 'कमी',
  },
  postnatalRiskAssessment: {
    en: 'Postnatal Risk Assessment',
    hi: 'प्रसवोत्तर जोखिम मूल्यांकन',
    mr: 'प्रसूतिनंतर जोखीम मूल्यांकन',
  },
  postpartumComplications: {
    en: 'Postpartum Complications',
    hi: 'प्रसवोत्तर जटिलताएं',
    mr: 'प्रसूतिनंतर गुंतागुंत',
  },
  infectionAlert: {
    en: 'Infection Alert',
    hi: 'संक्रमण चेतावनी',
    mr: 'संसर्ग इशारा',
  },
  noComplicationsDetected: {
    en: 'No complications detected. Recovery progressing well.',
    hi: 'कोई जटिलता नहीं मिली। रिकवरी अच्छी तरह से हो रही है।',
    mr: 'कोणतीही गुंतागुंत आढळली नाही. पुनर्प्राप्ती व्यवस्थित होत आहे.',
  },
  monitorRecovery: {
    en: 'Continue monitoring. Some parameters need attention.',
    hi: 'निगरानी जारी रखें। कुछ मापदंडों पर ध्यान देने की आवश्यकता है।',
    mr: 'देखरेख सुरू ठेवा. काही घटकांवर लक्ष देे आवश्यक.',
  },
  urgentCareNeeded: {
    en: 'Urgent care needed! Contact healthcare provider immediately.',
    hi: 'तत्काल देखभाल की जरूरत! तुरंत स्वास्थ्य सेवा प्रदाता से संपर्क करें।',
    mr: 'तातडीने काळजी घ्या! आरोग्य सेवा प्रदात्याशी तात्काळ संपर्क साधा.',
  },
  newbornCareTracker: {
    en: 'Newborn Care Tracker',
    hi: 'नवजात शिशु देखभाल ट्रैकर',
    mr: 'नवजात काळजी ट्रॅकर',
  },
  babyName: {
    en: 'Baby Name',
    hi: 'बच्चे का नाम',
    mr: 'बाळाचे नाव',
  },
  babyWeight: {
    en: 'Current Weight',
    hi: 'वर्तमान वजन',
    mr: 'सध्याचे वजन',
  },
  feedingStatus: {
    en: 'Feeding Status',
    hi: 'फीडिंग स्थिति',
    mr: 'आहार स्थिती',
  },
  breastfeeding: {
    en: 'Breastfeeding',
    hi: 'स्तनपान',
    mr: 'स्तनपान',
  },
  formulaFeeding: {
    en: 'Formula Feeding',
    hi: 'फार्मूला फीडिंग',
    mr: 'फॉर्म्युला फीडिंग',
  },
  mixedFeeding: {
    en: 'Mixed Feeding',
    hi: 'मिश्रित फीडिंग',
    mr: 'मिश्र आहार',
  },
  lastFeeding: {
    en: 'Last Feeding',
    hi: 'आखिरी फीडिंग',
    mr: 'शेवटचे आहार',
  },
  sleepHours: {
    en: 'Sleep (24 hrs)',
    hi: 'नींद (24 घंटे)',
    mr: 'झोप (24 तास)',
  },
  hoursAgo: {
    en: 'hours ago',
    hi: 'घंटे पहले',
    mr: 'तासांपूर्वी',
  },
  vaccinationTracker: {
    en: 'Vaccination Tracker',
    hi: 'टीकाकरण ट्रैकर',
    mr: 'लसीकरण ट्रॅकर',
  },
  nextVaccination: {
    en: 'Next Vaccination',
    hi: 'अगला टीकाकरण',
    mr: 'पुढील लसीकरण',
  },
  completedVaccinations: {
    en: 'Completed Vaccinations',
    hi: 'पूर्ण टीकाकर���',
    mr: 'पूर्ण लसीकरण',
  },
  dueOn: {
    en: 'Due on',
    hi: 'नियत तारीख',
    mr: 'देय तारीख',
  },
  criticalAlerts: {
    en: 'Critical Alerts & Reminders',
    hi: 'महत्वपूर्ण अलर्ट और रिमाइंडर',
    mr: 'गंभीर इशारे आणि स्मरणपत्रे',
  },
  monitoringAlert: {
    en: '48-Hour Monitoring Alert',
    hi: '48-घंटे निगरानी चेतावनी',
    mr: '48-तास देखरेख इशारा',
  },
  emergencyWarning: {
    en: 'Emergency Warning Signs',
    hi: 'आपातकालीन चेतावनी संकेत',
    mr: 'आणीबाणी इशारा चिन्हे',
  },
  noAlertsActive: {
    en: 'No active alerts. Everything looks good!',
    hi: 'कोई सक्रिय अलर्ट नहीं। सब कुछ ठीक है!',
    mr: 'सक्रिय इशारे नाहीत. सर्व काही ठीक दिसतंय!',
  },
  ashaFollowUp: {
    en: 'ASHA Follow-up Schedule',
    hi: 'आशा फॉलो-अप शेड्यूल',
    mr: 'आशा फॉलोअप वेळापत्रक',
  },
  visitReminders: {
    en: 'Visit Reminders',
    hi: 'विज़िट रिमाइंडर',
    mr: 'भेट स्मरणपत्रे',
  },
  visitCompleted: {
    en: 'Completed',
    hi: 'पूर्ण',
    mr: 'पूर्ण',
  },
  visitPending: {
    en: 'Pending',
    hi: 'लंबित',
    mr: 'प्रलंबित',
  },
  visitMissed: {
    en: 'Missed',
    hi: 'छूट गया',
    mr: 'चुकले',
  },
  voiceGuidance: {
    en: 'Voice Guidance',
    hi: 'आवाज मर्गदर्शन',
    mr: 'आवाज मार्गदर्शन',
  },
  listenToCareTips: {
    en: 'Listen to personalized care tips',
    hi: 'व्यक्तिगत देखभाल युक्तियाँ सुनें',
    mr: 'वैयक्तिकृत काळजी टिपा ऐका',
  },
  playAudio: {
    en: 'Play Audio Guidance',
    hi: 'ऑडियो मार्गदर्शन सुनें',
    mr: 'ऑडिओ मार्गदर्शन चालवा',
  },
  // Enhanced Postnatal Features
  deliveryType: {
    en: 'Delivery Type',
    hi: 'प्रसव प्रकार',
    mr: 'प्रसूती प्रकार',
  },
  normalDelivery: {
    en: 'Normal Delivery',
    hi: 'सामान्य प्रसव',
    mr: 'सामान्य प्रसूती',
  },
  cSectionDelivery: {
    en: 'C-Section',
    hi: 'सी-सेक्शन',
    mr: 'सी-सेक्शन',
  },
  painLevel: {
    en: 'Pain Level',
    hi: 'दर्द स्तर',
    mr: 'वेदना पातळी',
  },
  painScale: {
    en: 'Pain Scale (0-10)',
    hi: 'दर्द स्केल (0-10)',
    mr: 'वेदना स्केल (0-10)',
  },
  noPain: {
    en: 'No Pain',
    hi: 'कोई दर्द नहीं',
    mr: 'वेदना नाही',
  },
  mildPain: {
    en: 'Mild',
    hi: 'हल्का',
    mr: 'हलका',
  },
  moderatePain: {
    en: 'Moderate',
    hi: 'मध्यम',
    mr: 'मध्यम',
  },
  severePain: {
    en: 'Severe',
    hi: 'गंभीर',
    mr: 'तीव्र',
  },
  mentalHealthCheck: {
    en: 'Mental Health Check',
    hi: 'मानसिक स्वास्थ्य जांच',
    mr: 'मानसिक आरोग्य तपासणी',
  },
  postpartumDepressionScreening: {
    en: 'Postpartum Depression Screening',
    hi: 'प्रसवोत्तर अवसाद जांच',
    mr: 'प्रसूतिनं��र नैराश्य तपासणी',
  },
  mentalHealthScore: {
    en: 'Mental Health Score',
    hi: 'मानसिक स्वास्थ्य स्कोर',
    mr: 'मानसिक आरोग्य स्कोअर',
  },
  excellent: {
    en: 'Excellent',
    hi: 'उत्कृष्ट',
    mr: 'उत्कृष्ट',
  },
  good: {
    en: 'Good',
    hi: 'अच्छा',
    mr: 'चांगले',
  },
  fair: {
    en: 'Fair',
    hi: 'ठीक',
    mr: 'साधारण',
  },
  needsSupport: {
    en: 'Needs Support',
    hi: 'सहायता की जरूरत',
    mr: 'मदत आवश्यक',
  },
  urgent: {
    en: 'Urgent',
    hi: 'तत्काल',
    mr: 'तातडीचे',
  },
  lastCheck: {
    en: 'Last Check',
    hi: 'अंतिम जांच',
    mr: 'शेवटची तपासणी',
  },
  babyWeightTracking: {
    en: 'Baby Weight Tracking',
    hi: 'शिशु वजन ट्रैकिंग',
    mr: 'बाळाचे वजन ट्रॅकिंग',
  },
  weeklyProgress: {
    en: 'Weekly Progress',
    hi: 'साप्ताहिक प्रगति',
    mr: 'साप्ताहिक प्रगती',
  },
  currentWeight: {
    en: 'Current Weight',
    hi: 'वर्तमान वजन',
    mr: 'सध्याचे वजन',
  },
  birthWeight: {
    en: 'Birth Weight',
    hi: 'जन्म वजन',
    mr: 'जन्माचे वजन',
  },
  weightGain: {
    en: 'Weight Gain',
    hi: 'वजन बढ़ना',
    mr: 'वजन वाढ',
  },
  feedingTracker: {
    en: 'Feeding Tracker',
    hi: 'फीडिंग ट्रैकर',
    mr: 'आहार ट्रॅकर',
  },
  todayFeedings: {
    en: "Today's Feedings",
    hi: 'आज की फीडिंग',
    mr: 'आजचे आहार',
  },
  feedingDuration: {
    en: 'Duration',
    hi: 'अवधि',
    mr: 'कालावधी',
  },
  minutes: {
    en: 'minutes',
    hi: 'मिनट',
    mr: 'मिनिटे',
  },
  sleepPattern: {
    en: 'Sleep Pattern',
    hi: 'नींद पैटर्न',
    mr: 'झोप पॅटर्न',
  },
  hoursPerDay: {
    en: 'hours per day',
    hi: 'घंटे प्रति दिन',
    mr: 'तास प्रतिदिन',
  },
  vaccinationSchedule: {
    en: 'Vaccination Schedule',
    hi: 'टीकाकरण अनुसूची',
    mr: 'लसीकरण वेळापत्रक',
  },
  upcomingVaccines: {
    en: 'Upcoming Vaccines',
    hi: 'आगामी टीके',
    mr: 'आगामी लसी',
  },
  dueIn: {
    en: 'Due in',
    hi: 'इतने में',
    mr: 'आत येणार',
  },
  days: {
    en: 'days',
    hi: 'दिन',
    mr: 'दिवस',
  },
  daysAgo: {
    en: 'days ago',
    hi: 'दिन पहले',
    mr: 'दिवसांपूर्वी',
  },
  overdue: {
    en: 'OVERDUE',
    hi: 'बाकी',
    mr: 'थकित',
  },
  scheduleAppointment: {
    en: 'Schedule Appointment',
    hi: 'अपॉइंटमेंट शेड्यूल करें',
    mr: 'भेट नियोजित करा',
  },
  contactAsha: {
    en: 'Contact ASHA Worker',
    hi: 'आशा कार्यकर्ता से संपर्क करें',
    mr: 'आशा कार्यकर्त्याशी संपर्क करा',
  },
  ageWeeks: {
    en: 'Age (Weeks)',
    hi: 'आयु (सप्ताह)',
    mr: 'वय (आठवडे)',
  },
};

export function t(key: keyof typeof translations, language: Language): string {
  return translations[key][language] || translations[key].en;
}