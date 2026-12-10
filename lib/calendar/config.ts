export const calendarAdminEmail = process.env.NEXT_PUBLIC_CALENDAR_ADMIN_EMAIL || 'gpplebaniak@gmail.com';

export const firebaseConfig = Object.freeze({
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || '',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'psychologplebaniak-e4480',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '',
});

export const calendarConfigured = Object.values(firebaseConfig).every(Boolean);
