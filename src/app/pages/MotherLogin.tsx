import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Heart, Phone, Lock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../translations/translations';
import { LanguageSelector } from '../components/LanguageSelector';
import { mockMothers } from '../data/mockData';

export function MotherLogin() {
  const navigate = useNavigate();
  const { language, setLoggedInMother } = useApp();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);

  // Mock phone numbers mapped to mother IDs for demo
  const motherPhones: { [key: string]: string } = {
    '9876543210': '1', // Priya Sharma
    '9876543211': '2', // Sunita Devi
    '9876543212': '3', // Anjali Verma
    '9876543213': '4', // Rekha Singh
    '9876543214': '5', // Meena Kumari
    '9876543215': '6', // Kavita Yadav
    '9876543216': '7', // Radha Patel (Postnatal)
    '9876543217': '8', // Geeta Sharma (Postnatal)
  };

  const handleSendOTP = () => {
    if (phoneNumber.length === 10) {
      setOtpSent(true);
      // In real app, send OTP via SMS
      alert(`OTP sent to ${phoneNumber}\nDemo OTP: 1234`);
    } else {
      alert('Please enter a valid 10-digit phone number');
    }
  };

  const handleLogin = () => {
    if (otp === '1234') {
      const motherId = motherPhones[phoneNumber];
      if (motherId) {
        setLoggedInMother(motherId);
        navigate('/mother');
      } else {
        alert('Phone number not registered');
      }
    } else {
      alert('Invalid OTP. Demo OTP is: 1234');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-blue-50 flex items-center justify-center p-4">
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
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg">
                <Heart className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="text-3xl mb-2" style={{ fontWeight: 700 }}>{t('appName', language)}</h1>
            <p className="text-gray-600">{t('motherLogin', language)}</p>
          </div>

          {/* Form */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm mb-2" style={{ fontWeight: 600 }}>
                {t('phoneNumber', language)}
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="tel"
                  placeholder={t('enterPhone', language)}
                  maxLength={10}
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-pink-500 focus:outline-none"
                  disabled={otpSent}
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">Demo: 9876543210 - 9876543215</p>
            </div>

            {otpSent && (
              <div>
                <label className="block text-sm mb-2" style={{ fontWeight: 600 }}>
                  {t('otp', language)}
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder={t('enterOTP', language)}
                    maxLength={4}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                    className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-pink-500 focus:outline-none"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">Demo OTP: 1234</p>
              </div>
            )}

            {!otpSent ? (
              <button
                onClick={handleSendOTP}
                className="w-full bg-gradient-to-r from-pink-500 to-blue-500 text-white py-3 rounded-lg hover:shadow-lg transition-all"
                style={{ fontWeight: 600 }}
              >
                {t('sendOTP', language)}
              </button>
            ) : (
              <button
                onClick={handleLogin}
                className="w-full bg-gradient-to-r from-pink-500 to-blue-500 text-white py-3 rounded-lg hover:shadow-lg transition-all"
                style={{ fontWeight: 600 }}
              >
                {t('verifyLogin', language)}
              </button>
            )}
          </div>

          {/* Help Text */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-700">
              <strong>Demo Credentials:</strong>
            </p>
            <p className="text-xs text-gray-600 mt-1">
              <strong>Pregnancy:</strong><br />
              Phone: 9876543210 (Priya Sharma)<br />
              Phone: 9876543211 (Sunita Devi)<br />
              <strong className="block mt-2">Postnatal Care:</strong><br />
              Phone: 9876543216 (Radha Patel)<br />
              Phone: 9876543217 (Geeta Sharma)<br />
              <strong className="block mt-2">OTP: 1234</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}