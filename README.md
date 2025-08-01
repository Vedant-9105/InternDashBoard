# InternDashBoard
Overview
A simple intern dashboard application that demonstrates full-stack development with Firebase as the backend. The application includes:

Dummy login/signup functionality

Dashboard displaying intern information

Referral code generation

Donation tracking system

Reward unlocking based on donations

All data stored in Firebase Firestore

Features
Core Features
User Authentication: Simple username-based login (no password required for demo)

Dashboard: Displays user information and achievements

Referral System: Unique referral code for each user

Donation Tracking: Track and display total donations raised

Rewards System: Badges unlock at different donation thresholds

Technical Features
Frontend: Pure HTML, CSS, and JavaScript

Backend: Firebase Firestore (NoSQL database)

Hosting: Ready for Firebase Hosting or static hosting

Responsive Design: Works on mobile and desktop

Setup Instructions
Prerequisites
Firebase account (free tier available)

Modern web browser

Installation
Clone the repository

bash
git clone https://github.com/yourusername/intern-portal.git
cd intern-portal
Set up Firebase

Go to Firebase Console

Create a new project

Enable Firestore database (start in test mode)

Register a web app and get your Firebase config

Configure the App

Open script.js

Replace the Firebase config with your own:

javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
Run the Application

Option 1: Open index.html directly in a browser

Option 2: Use a local server (recommended):

bash
# If you have Python installed
python -m http.server 8000
Then visit http://localhost:8000

Deployment
Firebase Hosting (Recommended)
Install Firebase CLI:

bash
npm install -g firebase-tools
Login and initialize:

bash
firebase login
firebase init hosting
Deploy:

bash
firebase deploy
Alternative Hosting
Netlify

Vercel

GitHub Pages

Any static hosting service

Usage
Login/Signup

Enter any username to login

First-time users will be automatically created

Dashboard

View your referral code

See total donations raised

Track your unlocked rewards

Add Donations

Click the "Add $100" button to simulate donations

Watch rewards unlock as you reach thresholds

File Structure
text
intern-portal/
├── index.html          # Main HTML file
├── styles.css          # All CSS styles
├── script.js           # Main JavaScript with Firebase integration
├── README.md           # This file
└── screenshot.png      # Application screenshot (optional)
Customization
You can easily customize:

Reward Thresholds: Modify the REWARD_TIERS array in script.js

Referral Code Format: Change the format in the createNewUser function

Styling: Edit styles.css to match your brand

Troubleshooting
Firebase Connection Issues

Verify your Firebase config values

Check that Firestore is enabled in your Firebase console

Ensure your security rules allow read/write access (for demo purposes)

Data Not Loading

Check browser console for errors

Verify internet connection

Try clearing browser cache

License
This project is open source and available under the MIT License.

