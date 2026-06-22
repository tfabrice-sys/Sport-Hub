# ⚽ Sport Hub

Your Ultimate Sports Companion - Web Application Encapsulated for Android

## 📋 Project Overview

Sport Hub is a React-based web application that provides sports tracking, event management, and live updates. It's encapsulated using Capacitor to run as a native Android application.

**Backend URL:** `https://sport-complet.preview.emergentagent.com`

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Android Studio (for Android development)
- Java Development Kit (JDK 11+)
- Android SDK

### Installation

1. Clone the repository:
```bash
git clone https://github.com/tfabrice-sys/Sport-Hub.git
cd Sport-Hub
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
# Create .env file (already included)
cat .env
# REACT_APP_BACKEND_URL=https://sport-complet.preview.emergentagent.com
```

## 🔧 Development

### Run Development Server

```bash
npm start
```

The app will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## 📱 Android Build & Deployment

### Step 1: Add Android Platform

```bash
npm run cap:add:android
```

### Step 2: Sync Capacitor

```bash
npm run build
npm run cap:sync
```

### Step 3: Open in Android Studio

```bash
npm run cap:open:android
```

### Step 4: Build APK

In Android Studio:
1. Go to `Build` → `Build Bundle(s) / APK(s)` → `Build APK(s)`
2. Or use the command:
```bash
cd android
./gradlew assembleDebug      # For debug APK
./gradlew assembleRelease    # For release APK (requires keystore)
```

### Step 5: Generate Release APK (Production)

For production builds, you need a keystore file:

```bash
# Create keystore (one-time)
keytool -genkey -v -keystore sport-hub.keystore -keyalg RSA -keysize 2048 -validity 10000 -alias sport-hub

# Then build release APK in Android Studio with the keystore
```

## 📂 Project Structure

```
Sport-Hub/
├── src/
│   ├── App.tsx              # Main application component
│   ├── App.css              # Application styles
│   ├── index.tsx            # React entry point
│   └── index.css            # Global styles
├── public/
│   ├── index.html           # HTML template
│   └── manifest.json        # PWA manifest
├── android/                 # Android native code (auto-generated)
├── .env                     # Environment variables (production)
├── .env.local              # Environment variables (local)
├── capacitor.config.json   # Capacitor configuration
├── package.json            # Project dependencies
├── tsconfig.json           # TypeScript configuration
└── README.md               # This file
```

## 🔌 Backend Integration

The application connects to:

```
https://sport-complet.preview.emergentagent.com
```

### API Endpoints Used

- `GET /api/health` - Check backend health status

You can modify the backend URL in:
- `.env` file (production)
- `.env.local` file (development)

## 🎨 Features

✅ Live Sports Updates  
✅ Performance Tracking  
✅ Event Management  
✅ Mobile Optimized  
✅ Responsive Design  
✅ Native Android Integration  

## 🐛 Troubleshooting

### Backend Connection Issues

1. Verify the backend URL is correct:
```bash
echo $REACT_APP_BACKEND_URL
```

2. Check CORS settings if developing locally

3. Verify network connectivity

### APK Build Issues

1. **Gradle build fails:**
```bash
cd android
./gradlew clean build
```

2. **Android SDK not found:**
   - Set `ANDROID_SDK_ROOT` environment variable
   - Install missing SDK packages via Android Studio

3. **Java version issues:**
   - Ensure JDK 11+ is installed
   - Set `JAVA_HOME` environment variable

## 📦 Dependencies

- **React 18.2** - UI Framework
- **Capacitor 5.0** - Native Bridge
- **TypeScript** - Type Safety
- **React Scripts 5.0** - Build Tool

## 📝 Environment Variables

```bash
REACT_APP_BACKEND_URL=https://sport-complet.preview.emergentagent.com
REACT_APP_ENV=production
```

## 🔐 Security Notes

- Never commit `.env` with sensitive data
- Use `.env.local` for local development
- Store keystores securely
- Keep Android SDK updated

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Sport Hub Team

## 🤝 Support

For issues or questions, please create an issue in the repository.