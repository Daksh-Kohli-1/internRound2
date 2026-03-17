# Auth App (React Native + Firebase)

## Setup Instructions

1. Install Node.js
2. Install Expo CLI
3. Run npm install
4. Run npm start
5. Press 'a' to open Android emulator

## Implemented Features

- User Signup using Firebase Authentication
- User Login
- Persistent Login using Firebase session
- Logout functionality
- Navigation using Expo Router
- Backend integration using Firebase
- Authentication state listener
- Session handling using onAuthStateChanged

## Pending Features

- Google Sign-In (optional)
- OTP login (optional)
- Password reset (optional)

## Tech Stack Used

- React Native (Expo)
- Firebase Authentication
- Expo Router
- JavaScript
- Android Emulator

## Architecture Explanation

Frontend:
React Native app built using Expo Router.

Backend:
Firebase Authentication used as backend service.

Session Handling:
Firebase onAuthStateChanged used to maintain login state.

Navigation:
File based routing using Expo Router.

State Management:
React useState hooks used for form and auth state.