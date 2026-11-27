import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Building2, User, Lock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../translations/translations';
import { LanguageSelector } from '../components/LanguageSelector';

export function GovernmentLogin() {
  const navigate = useNavigate();
  const { language } = useApp();
  const [employeeId, setEmployeeId] = useState('');
  const [password, setPassword] = useState('');

  // Mock credentials for demo
  const validCredentials = {
    employeeId: 'GOV2026',
    password: 'health123',
  };

  const handleLogin = () => {
    if (employeeId === validCredentials.employeeId && password === validCredentials.password) {
      navigate('/government');
    } else {
      alert('Invalid credentials. Please try:\nEmployee ID: GOV2026\nPassword: health123');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 mb-6 text-gray-600 hover:text-gray-800 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>{t('backToLogin', language)}</span>
        </button>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Language Selector */}
          <div className="flex justify-center">
            <LanguageSelector variant="login" />
          </div>

          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Building2 className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="text-3xl mb-2" style={{ fontWeight: 700 }}>{t('appName', language)}</h1>
            <p className="text-gray-600">{t('governmentLogin', language)}</p>
            <p className="text-sm text-gray-500 mt-2">{t('monitoringSystem', language)}</p>
          </div>

          {/* Form */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm mb-2" style={{ fontWeight: 600 }}>
                Employee ID
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Enter your employee ID"
                  value={employeeId}
                  onChange={(e) => setEmployeeId(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm mb-2" style={{ fontWeight: 600 }}>
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <button
              onClick={handleLogin}
              className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 rounded-lg hover:shadow-lg transition-all"
              style={{ fontWeight: 600 }}
            >
              Login to Dashboard
            </button>
          </div>

          {/* Help Text */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-700">
              <strong>Demo Credentials:</strong>
            </p>
            <p className="text-xs text-gray-600 mt-1">
              Employee ID: <strong>GOV2026</strong><br />
              Password: <strong>health123</strong>
            </p>
          </div>

          {/* Security Notice */}
          <div className="mt-4 p-3 bg-yellow-50 border-l-4 border-yellow-400 rounded">
            <p className="text-xs text-gray-700">
              🔒 Secure access for authorized government health officials only
            </p>
          </div>
        </div>

        {/* Info Cards */}
        <div className="mt-6 grid grid-cols-3 gap-3">
          <div className="bg-white rounded-lg p-3 shadow-md text-center">
            <p className="text-2xl mb-1" style={{ fontWeight: 700 }}>245</p>
            <p className="text-xs text-gray-600">Total Cases</p>
          </div>
          <div className="bg-white rounded-lg p-3 shadow-md text-center">
            <p className="text-2xl text-red-600 mb-1" style={{ fontWeight: 700 }}>18</p>
            <p className="text-xs text-gray-600">High Risk</p>
          </div>
          <div className="bg-white rounded-lg p-3 shadow-md text-center">
            <p className="text-2xl text-green-600 mb-1" style={{ fontWeight: 700 }}>92%</p>
            <p className="text-xs text-gray-600">Safe</p>
          </div>
        </div>
      </div>
    </div>
  );
}
