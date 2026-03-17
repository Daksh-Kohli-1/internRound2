# Auth App – React Native + Firebase

## Overview

This project is an Android authentication application built using React Native (Expo) and Firebase Authentication.
The app demonstrates authentication workflows, backend integration, session handling, and persistent login.

This project was developed for the App Development Assignment.

---

## Setup Instructions

1. Install Node.js
2. Install dependencies

npm install

3. Start the project

npm start

4. Run on Android

Press **a** in terminal
or scan QR using Expo Go

---

## Implemented Features (Mandatory)

* User Sign Up using Firebase Authentication
* User Login
* Persistent Login (user remains logged in after restart)
* Logout functionality
* Password reset via email
* OTP login UI (basic implementation)
* Backend integration using Firebase
* Session handling using Firebase Auth listener
* Navigation using Expo Router
* State management using React hooks

---

## Optional / Bonus Features

* Password reset email (implemented)
* OTP login UI (implemented, basic)
* Firebase backend integration
* Improved UI styling

---

## Pending Features

* Full OTP verification with Recaptcha
* Google Sign-In
* Prevent multiple active sessions
* Token based custom backend

(Not required for core assignment)

---

## Tech Stack Used

Frontend:

* React Native (Expo)
* Expo Router
* JavaScript

Backend:

* Firebase Authentication

State Management:

* React useState
* Firebase onAuthStateChanged

Navigation:

* File based routing using Expo Router

Platform:

* Android Emulator / Expo Go

---

## Architecture Explanation

The application follows a frontend–backend architecture.

Frontend:
React Native app built using Expo handles UI and navigation.

Backend:
Firebase Authentication is used as backend service.
User credentials are stored securely in Firebase servers.

Database:
Firebase Authentication database stores user email and password.

Session Handling:
Firebase automatically maintains session.
onAuthStateChanged() is used to detect login state.

Persistent Login:
When the app starts, Firebase checks if user is already logged in.
If logged in → Home screen
Else → Login screen

Navigation:
Expo Router is used for navigation.
Each file inside /app folder represents a screen.

State Management:
React hooks (useState) are used to manage form data and authentication state.

Security:
Firebase handles password encryption and authentication securely.

---

## Project Structure

app/
index.tsx
login.tsx
signup.tsx
home.tsx
reset.tsx
otp.tsx
_layout.tsx

firebaseConfig.js
README.md
package.json

---

## Notes

* Firebase is used instead of custom backend as allowed in assignment.
* UI kept simple because functionality is priority.
* All mandatory requirements are implemented.
