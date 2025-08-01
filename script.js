// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDJKhL_R8qyFTT8JBGWFlRolKrKOPmQ0BI",
  authDomain: "newintern-9f023.firebaseapp.com",
  projectId: "newintern-9f023",
  storageBucket: "newintern-9f023.firebasestorage.app",
  messagingSenderId: "795507870366",
  appId: "1:795507870366:web:ff7cd8495d53bc971fc98f",
  measurementId: "G-8EQJQYWD41"
};


// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// DOM Elements
const loginPage = document.getElementById('login-page');
const dashboardPage = document.getElementById('dashboard-page');
const signupPage = document.getElementById('signup-page');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const logoutBtn = document.getElementById('logout-btn');
const signupLink = document.getElementById('signup-link');
const loginLink = document.getElementById('login-link');
const welcomeMessage = document.getElementById('welcome-message');
const referralCode = document.getElementById('referral-code');
const donationAmount = document.getElementById('donation-amount');
const addDonationBtn = document.getElementById('add-donation');
const rewardsGrid = document.getElementById('rewards-grid');

// Reward tiers
const REWARD_TIERS = [
  { name: "Bronze Badge", threshold: 500 },
  { name: "Silver Badge", threshold: 1000 },
  { name: "Gold Badge", threshold: 2000 },
  { name: "Platinum Badge", threshold: 5000 }
];

// Current user data
let currentUser = null;

// Navigation functions
function showPage(page) {
  loginPage.style.display = 'none';
  dashboardPage.style.display = 'none';
  signupPage.style.display = 'none';
  
  if (page === 'login') loginPage.style.display = 'block';
  else if (page === 'dashboard') dashboardPage.style.display = 'block';
  else if (page === 'signup') signupPage.style.display = 'block';
}

// Initialize the app
function initApp() {
  // Check if user is already logged in (from localStorage)
  const savedUser = localStorage.getItem('internPortalUser');
  if (savedUser) {
    currentUser = JSON.parse(savedUser);
    loadUserData(currentUser.username);
    showPage('dashboard');
  } else {
    showPage('login');
  }
}

// Load user data from Firestore
function loadUserData(username) {
  db.collection('interns').doc(username).get()
    .then(doc => {
      if (doc.exists) {
        const userData = doc.data();
        updateUI(userData);
      } else {
        // Create new user if doesn't exist
        createNewUser(username);
      }
    })
    .catch(error => {
      console.error("Error loading user data:", error);
    });
}

// Create new user in Firestore
function createNewUser(username) {
  const newUser = {
    username: username,
    referralCode: `${username.toLowerCase()}2025`,
    donationsRaised: 0,
    rewards: []
  };

  db.collection('interns').doc(username).set(newUser)
    .then(() => {
      updateUI(newUser);
    })
    .catch(error => {
      console.error("Error creating new user:", error);
    });
}

// Update the UI with user data
function updateUI(userData) {
  currentUser = userData;
  localStorage.setItem('internPortalUser', JSON.stringify(userData));
  
  welcomeMessage.textContent = `Welcome, ${userData.username}!`;
  referralCode.textContent = userData.referralCode;
  donationAmount.textContent = `$${userData.donationsRaised.toLocaleString()}`;
  
  // Update rewards
  rewardsGrid.innerHTML = '';
  REWARD_TIERS.forEach(reward => {
    const isUnlocked = userData.donationsRaised >= reward.threshold;
    const rewardItem = document.createElement('div');
    rewardItem.className = `reward-item ${isUnlocked ? 'unlocked' : ''}`;
    rewardItem.innerHTML = `
      <h4>${reward.name}</h4>
      <p>${isUnlocked ? 'Unlocked!' : `Unlock at $${reward.threshold.toLocaleString()}`}</p>
    `;
    rewardsGrid.appendChild(rewardItem);
  });
}

// Add donation to user's total
function addDonation() {
  const newAmount = currentUser.donationsRaised + 100;
  
  db.collection('interns').doc(currentUser.username).update({
    donationsRaised: newAmount
  })
  .then(() => {
    currentUser.donationsRaised = newAmount;
    updateUI(currentUser);
    
    // Check for new rewards
    checkForNewRewards();
  })
  .catch(error => {
    console.error("Error updating donations:", error);
  });
}

// Check if user unlocked new rewards
function checkForNewRewards() {
  const newRewards = REWARD_TIERS
    .filter(reward => 
      currentUser.donationsRaised >= reward.threshold && 
      !currentUser.rewards.includes(reward.name)
    )
    .map(reward => reward.name);
  
  if (newRewards.length > 0) {
    const updatedRewards = [...currentUser.rewards, ...newRewards];
    
    db.collection('interns').doc(currentUser.username).update({
      rewards: updatedRewards
    })
    .then(() => {
      currentUser.rewards = updatedRewards;
      updateUI(currentUser);
    });
  }
}

// Event Listeners
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const username = document.getElementById('username').value.trim();
  if (username) {
    loadUserData(username);
    showPage('dashboard');
  }
});

signupForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const username = document.getElementById('new-username').value.trim();
  const password = document.getElementById('new-password').value;
  
  if (username) {
    createNewUser(username);
    showPage('dashboard');
  }
});

logoutBtn.addEventListener('click', () => {
  localStorage.removeItem('internPortalUser');
  currentUser = null;
  showPage('login');
});

signupLink.addEventListener('click', (e) => {
  e.preventDefault();
  showPage('signup');
});

loginLink.addEventListener('click', (e) => {
  e.preventDefault();
  showPage('login');
});

addDonationBtn.addEventListener('click', addDonation);

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', initApp);