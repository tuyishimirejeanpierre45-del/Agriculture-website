// ===== LANGUAGE SWITCHER =====
let currentLanguage = 'en';

function setLanguage(lang) {
    currentLanguage = lang;
    
    // Update all language buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Find which button was clicked and make it active
    if (lang === 'en') {
        document.querySelectorAll('.lang-btn')[0].classList.add('active');
    } else {
        document.querySelectorAll('.lang-btn')[1].classList.add('active');
    }
    
    // Show/hide language elements
    document.querySelectorAll('.en').forEach(el => {
        el.style.display = lang === 'en' ? 'inline' : 'none';
    });
    
    document.querySelectorAll('.kin').forEach(el => {
        el.style.display = lang === 'kin' ? 'inline' : 'none';
    });
    
    // Update welcome message if on assistant page
    const welcomeMsg = document.getElementById('welcomeMessage');
    if (welcomeMsg) {
        if (lang === 'en') {
            welcomeMsg.textContent = 'Welcome! I am your assistant. Ask me any farming question.';
        } else {
            welcomeMsg.textContent = 'Murakaza neza! Ndi umufasha wawe. Mbaza ikibazo icyo ari cyo cyose cy\'ubuhinzi.';
        }
    }
}

// ===== AUTHENTICATION FUNCTIONS (FIXED) =====
function switchAuthTab(tab) {
    // Update tabs
    document.querySelectorAll('.auth-tab').forEach(t => {
        t.classList.remove('active');
    });
    
    if (tab === 'login') {
        document.querySelectorAll('.auth-tab')[0].classList.add('active');
        document.getElementById('loginForm').classList.add('active');
        document.getElementById('signupForm').classList.remove('active');
    } else {
        document.querySelectorAll('.auth-tab')[1].classList.add('active');
        document.getElementById('signupForm').classList.add('active');
        document.getElementById('loginForm').classList.remove('active');
    }
}

function login() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    if (email === '' || password === '') {
        alert('Please fill in all fields!');
        return;
    }
    
    // Simple validation
    if (email.includes('@') && password.length >= 6) {
        alert('✅ Login successful! Welcome back, ' + email);
        // Redirect to dashboard after successful login
        window.location.href = 'dashboard.html';
    } else {
        alert('❌ Invalid email or password. Email must contain @ and password at least 6 characters.');
    }
}

function signup() {
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirm = document.getElementById('signupConfirm').value;
    const location = document.getElementById('signupLocation').value;
    
    if (name === '' || email === '' || password === '' || confirm === '' || location === '') {
        alert('Please fill in all fields!');
        return;
    }
    
    if (password !== confirm) {
        alert('❌ Passwords do not match!');
        return;
    }
    
    if (password.length < 6) {
        alert('❌ Password must be at least 6 characters long!');
        return;
    }
    
    if (!email.includes('@')) {
        alert('❌ Please enter a valid email address!');
        return;
    }
    
    alert('✅ Account created successfully for ' + name + '! You can now login.');
    
    // Switch to login tab after successful signup
    switchAuthTab('login');
    
    // Clear signup form
    document.getElementById('signupName').value = '';
    document.getElementById('signupEmail').value = '';
    document.getElementById('signupPassword').value = '';
    document.getElementById('signupConfirm').value = '';
    document.getElementById('signupLocation').value = '';
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        alert('You have been logged out.');
        window.location.href = 'index.html';
    }
}

// ===== DASHBOARD FUNCTIONS =====
function waterNow() {
    alert('💧 Watering started! (Demo mode)');
    addActivity('Watered manually');
}

function checkWeather() {
    window.location.href = 'weather.html';
}

function talkToAI() {
    window.location.href = 'assistant.html';
}

function viewReport() {
    alert('📊 Loading weekly report... (Demo mode)');
}

function addActivity(action) {
    const activityList = document.getElementById('activity-list');
    if (!activityList) return;
    
    const time = new Date().toLocaleTimeString();
    const newActivity = document.createElement('div');
    newActivity.className = 'activity-item';
    newActivity.innerHTML = `
        <i class="fas fa-check-circle" style="color: #2ecc71;"></i>
        <span>${time} - ${action}</span>
    `;
    activityList.insertBefore(newActivity, activityList.firstChild);
}

// ===== ANALYTICS FUNCTIONS =====
function updateChart() {
    console.log('Chart updated');
}

// ===== ASSISTANT FUNCTIONS =====
function sendMessage() {
    const input = document.getElementById('userInput');
    if (!input) return;
    
    const message = input.value.trim();
    
    if (message === '') return;
    
    // Add user message
    addMessage(message, 'user');
    
    // Clear input
    input.value = '';
    
    // Simulate AI response
    setTimeout(() => {
        let response = '';
        if (currentLanguage === 'en') {
            response = 'I understand your question. Based on your farm data, I recommend watering tomorrow morning.';
        } else {
            response = 'Ndasobanukiwe ikibazo cyawe. Ukurikije amakuru y\'umurima wawe, nkugira inama yo kuhira ejo mu gitondo.';
        }
        addMessage(response, 'ai');
    }, 1000);
}

function addMessage(text, sender) {
    const chatMessages = document.getElementById('chatMessages');
    if (!chatMessages) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    
    if (sender === 'ai') {
        messageDiv.innerHTML = `
            <i class="fas fa-robot"></i>
            <div class="message-content">${text}</div>
        `;
    } else {
        messageDiv.innerHTML = `
            <i class="fas fa-user"></i>
            <div class="message-content">${text}</div>
        `;
    }
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function askQuestion(questionType) {
    const input = document.getElementById('userInput');
    if (!input) return;
    
    let question = '';
    if (currentLanguage === 'en') {
        switch(questionType) {
            case 'soil':
                question = 'What is the current soil moisture?';
                break;
            case 'weather':
                question = 'What\'s the weather forecast?';
                break;
            case 'water':
                question = 'When should I water my crops?';
                break;
            case 'crops':
                question = 'How are my crops doing?';
                break;
        }
    } else {
        switch(questionType) {
            case 'soil':
                question = 'Ubuhehere bw\'ubutaka ni bwiki?';
                break;
            case 'weather':
                question = 'Ikirere kimeze kite?';
                break;
            case 'water':
                question = 'Nyiragihe nkwiye kuhira?';
                break;
            case 'crops':
                question = 'Ibihingwa byanjye bimeze bite?';
                break;
        }
    }
    
    input.value = question;
    sendMessage();
}

function startListening() {
    alert('🎤 Voice feature coming soon! (Demo mode)');
}

// ===== WEATHER FUNCTIONS =====
function refreshWeather() {
    alert('🔄 Updating weather data... (Demo mode)');
    
    // Simulate weather update
    document.getElementById('currentTemp').textContent = '27°C';
    document.getElementById('weatherDesc').textContent = 'Partly Cloudy';
    document.getElementById('humidity').textContent = '70%';
    document.getElementById('wind').textContent = '10 km/h';
    document.getElementById('rainChance').textContent = '30%';
    document.getElementById('irrigationAdvice').textContent = 'Light rain expected. Consider delaying irrigation.';
}

// ===== SETTINGS FUNCTIONS =====
function saveSettings() {
    // Get values
    const name = document.getElementById('fullName')?.value || 'John Farmer';
    const email = document.getElementById('email')?.value || 'john@example.com';
    const autoWatering = document.getElementById('autoWatering')?.value || 'on';
    const language = document.getElementById('language')?.value || 'en';
    
    alert('✅ Settings saved successfully!');
    
    // If language was changed, update it
    if (language === 'kin') {
        currentLanguage = 'kin';
    } else {
        currentLanguage = 'en';
    }
}

function resetSettings() {
    if (confirm('Reset all settings to default?')) {
        // Reset form fields to default values
        if (document.getElementById('fullName')) 
            document.getElementById('fullName').value = 'John Farmer';
        if (document.getElementById('email')) 
            document.getElementById('email').value = 'john@example.com';
        if (document.getElementById('phone')) 
            document.getElementById('phone').value = '+250 788 123 456';
        if (document.getElementById('location')) 
            document.getElementById('location').value = 'Kigali, Rwanda';
        if (document.getElementById('autoWatering')) 
            document.getElementById('autoWatering').value = 'on';
        if (document.getElementById('moistureThreshold')) 
            document.getElementById('moistureThreshold').value = '60';
        if (document.getElementById('thresholdValue')) 
            document.getElementById('thresholdValue').textContent = '60%';
        if (document.getElementById('wateringSchedule')) 
            document.getElementById('wateringSchedule').value = 'auto';
        if (document.getElementById('language')) 
            document.getElementById('language').value = 'en';
        
        // Reset checkboxes
        if (document.getElementById('notifySoil')) 
            document.getElementById('notifySoil').checked = true;
        if (document.getElementById('notifyWeather')) 
            document.getElementById('notifyWeather').checked = true;
        if (document.getElementById('notifySystem')) 
            document.getElementById('notifySystem').checked = true;
        
        alert('Settings reset to default');
    }
}

// Update threshold value display
document.addEventListener('DOMContentLoaded', function() {
    const threshold = document.getElementById('moistureThreshold');
    const thresholdValue = document.getElementById('thresholdValue');
    
    if (threshold && thresholdValue) {
        threshold.addEventListener('input', function() {
            thresholdValue.textContent = this.value + '%';
        });
    }
});

// ===== PAGE NAVIGATION =====
// Make sure all links work
document.addEventListener('DOMContentLoaded', function() {
    // Add click handlers to all nav links to ensure they work
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && !href.startsWith('#')) {
                // It's a page link, let it navigate normally
                return true;
            }
        });
    });
});