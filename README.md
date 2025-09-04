# Habtracker

A habit tracking application built with React Native and Expo.

🔗 **Repository**: [https://github.com/silvermindmapper/Habtracker](https://github.com/silvermindmapper/Habtracker)

## Scope

- Be able to add a daily habit I want to track
- Be able to track the habit for a day
- Be able to view the history of the habit
- See the streak for that habit
- Be able to edit/delete habits

## Tech Stack

- React Native
- Expo
- Typescript
- Firebase

## Environment Setup

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Fill in your Firebase configuration in `.env`:
   - Get your Firebase config from the Firebase Console
   - Replace all placeholder values with your actual Firebase project details

3. Start the development server:
   ```bash
   npm start
   ```

## Environment Variables

The app uses the following environment variables (all prefixed with `EXPO_PUBLIC_`):

- `FIREBASE_API_KEY` - Your Firebase API key
- `FIREBASE_AUTH_DOMAIN` - Your Firebase auth domain
- `FIREBASE_PROJECT_ID` - Your Firebase project ID
- `FIREBASE_STORAGE_BUCKET` - Your Firebase storage bucket
- `FIREBASE_MESSAGING_SENDER_ID` - Your Firebase messaging sender ID
- `FIREBASE_APP_ID` - Your Firebase app ID
- `FIREBASE_MEASUREMENT_ID` - Your Firebase analytics measurement ID

##Advanced Features
- Notifications
- Add habits to different categories
- Support different habit formations (daily, weekly, specific days)