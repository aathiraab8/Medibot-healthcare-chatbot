// Dashboard JavaScript with Groq API Integration

// Session Management Functions
const SessionManager = {
    getSession() {
        const userData = sessionStorage.getItem('currentUser');
        return userData ? JSON.parse(userData) : null;
    },

    clearSession() {
        sessionStorage.removeItem('currentUser');
        sessionStorage.removeItem('isLoggedIn');
        sessionStorage.removeItem('prescriptions');
    },

    isLoggedIn() {
        return sessionStorage.getItem('isLoggedIn') === 'true';
    }
};

// Redirect to login if not authenticated
if (!SessionManager.isLoggedIn()) {
    window.location.href = 'login.html';
}

// Get current user data
const currentUser = SessionManager.getSession();

// Groq API Configuration
const GROQ_API_KEY = import.meta.env.GROQ_API_KEY;
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', function() {
    loadUserData();
    loadPrescriptions();
    generateHealthTips();
    setupEventListeners();
});

// Load User Data
function loadUserData() {
    if (!currentUser) return;

    // Set welcome message
    document.getElementById('welcomeMessage').textContent = `Welcome, ${currentUser.fullName}!`;
    document.getElementById('userEmail').textContent = currentUser.email;

    // Set profile details
    document.getElementById('profileName').textContent = currentUser.fullName;
    document.getElementById('profileEmail').textContent = currentUser.email;
    document.getElementById('profileAge').textContent = currentUser.age;
    document.getElementById('profileGender').textContent = currentUser.gender.charAt(0).toUpperCase() + currentUser.gender.slice(1);
    document.getElementById('profileBloodGroup').textContent = currentUser.bloodGroup;
    document.getElementById('profileConditions').textContent = currentUser.medicalConditions || 'None';
    
    // Set blood group in overview
    document.getElementById('bloodGroupDisplay').textContent = currentUser.bloodGroup;
}

// Prescription Management
function loadPrescriptions() {
    const prescriptions = JSON.parse(sessionStorage.getItem('prescriptions')) || [];
    const prescriptionsList = document.getElementById('prescriptionsList');
    const prescriptionCount = document.getElementById('prescriptionCount');
    
    prescriptionCount.textContent = prescriptions.length;

    if (prescriptions.length === 0) {
        prescriptionsList.innerHTML = `
            <div class="empty-state">
                <span class="material-symbols-outlined">medication</span>
                <p>No prescriptions added yet</p>
            </div>
        `;
        return;
    }

    prescriptionsList.innerHTML = prescriptions.map((prescription, index) => `
        <div class="prescription-item">
            <div class="prescription-header">
                <h3>${prescription.medicationName}</h3>
                <div class="prescription-actions">
                    <button class="btn-icon delete" onclick="deletePrescription(${index})">
                        <span class="material-symbols-outlined">delete</span>
                    </button>
                </div>
            </div>
            <div class="prescription-details">
                <div class="detail-item">
                    <span class="detail-label">Dosage</span>
                    <span class="detail-value">${prescription.dosage}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Frequency</span>
                    <span class="detail-value">${prescription.frequency}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Prescribed By</span>
                    <span class="detail-value">${prescription.prescribedBy}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Date Prescribed</span>
                    <span class="detail-value">${new Date(prescription.prescribedDate).toLocaleDateString()}</span>
                </div>
            </div>
            ${prescription.notes ? `<p style="margin-top: 15px; color: #666;"><strong>Notes:</strong> ${prescription.notes}</p>` : ''}
        </div>
    `).join('');
}

function deletePrescription(index) {
    if (confirm('Are you sure you want to delete this prescription?')) {
        const prescriptions = JSON.parse(sessionStorage.getItem('prescriptions')) || [];
        prescriptions.splice(index, 1);
        sessionStorage.setItem('prescriptions', JSON.stringify(prescriptions));
        loadPrescriptions();
    }
}

// Groq API Call for Health Tips
async function generateHealthTips() {
    const quickTipsContainer = document.getElementById('quickTipsContainer');
    const healthTipsContainer = document.getElementById('healthTipsContainer');
    
    try {
        // Create personalized prompt based on user data
        const prompt = `Generate 5 personalized health tips for a ${currentUser.age}-year-old ${currentUser.gender} with blood group ${currentUser.bloodGroup}${currentUser.medicalConditions ? ` who has the following medical conditions: ${currentUser.medicalConditions}` : ''}. 
        
        Format each tip as follows:
        TIP_TITLE: [Short catchy title]
        TIP_CONTENT: [Detailed explanation in 2-3 sentences]
        
        Separate each tip with "---"
        
        Make the tips specific, actionable, and evidence-based. Focus on preventive health, nutrition, exercise, and lifestyle.`;

        const response = await fetch(GROQ_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${GROQ_API_KEY}`
            },
            body: JSON.stringify({
                model: 'llama-3.3-70b-versatile',
                messages: [
                    {
                        role: 'system',
                        content: 'You are a helpful medical assistant providing personalized health tips. Always be professional and evidence-based.'
                    },
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                temperature: 0.7,
                max_tokens: 1500
            })
        });

        if (!response.ok) {
            throw new Error('Failed to generate health tips');
        }

        const data = await response.json();
        const tipsText = data.choices[0].message.content;
        
        // Parse the tips
        const tips = parseTips(tipsText);
        
        // Display tips in quick tips section (first 3)
        quickTipsContainer.innerHTML = tips.slice(0, 3).map(tip => `
            <div class="health-tip">
                <h4>${tip.title}</h4>
                <p>${tip.content}</p>
            </div>
        `).join('');

        // Display all tips in health tips section
        healthTipsContainer.innerHTML = tips.map(tip => `
            <div class="health-tip">
                <h4>${tip.title}</h4>
                <p>${tip.content}</p>
            </div>
        `).join('');

    } catch (error) {
        console.error('Error generating health tips:', error);
        
        // Fallback tips
        const fallbackTips = [
            {
                title: 'Stay Hydrated',
                content: 'Drink at least 8 glasses of water daily. Proper hydration helps maintain body temperature, supports digestion, and keeps your skin healthy.'
            },
            {
                title: 'Regular Exercise',
                content: 'Aim for at least 30 minutes of moderate exercise daily. Physical activity strengthens your heart, improves mood, and helps maintain a healthy weight.'
            },
            {
                title: 'Balanced Diet',
                content: 'Include a variety of fruits, vegetables, whole grains, and lean proteins in your diet. A balanced diet provides essential nutrients your body needs to function optimally.'
            },
            {
                title: 'Quality Sleep',
                content: 'Get 7-9 hours of sleep each night. Good sleep is crucial for physical recovery, mental health, and immune system function.'
            },
            {
                title: 'Regular Check-ups',
                content: 'Schedule regular health check-ups with your doctor. Early detection and prevention are key to maintaining long-term health.'
            }
        ];

        quickTipsContainer.innerHTML = fallbackTips.slice(0, 3).map(tip => `
            <div class="health-tip">
                <h4>${tip.title}</h4>
                <p>${tip.content}</p>
            </div>
        `).join('');

        healthTipsContainer.innerHTML = fallbackTips.map(tip => `
            <div class="health-tip">
                <h4>${tip.title}</h4>
                <p>${tip.content}</p>
            </div>
        `).join('');
    }
}

function parseTips(text) {
    const tips = [];
    const tipBlocks = text.split('---').filter(block => block.trim());
    
    tipBlocks.forEach(block => {
        const titleMatch = block.match(/TIP_TITLE:\s*(.+?)(?:\n|$)/);
        const contentMatch = block.match(/TIP_CONTENT:\s*(.+?)(?:\n---|\n*$)/s);
        
        if (titleMatch && contentMatch) {
            tips.push({
                title: titleMatch[1].trim(),
                content: contentMatch[1].trim()
            });
        }
    });
    
    // If parsing failed, try alternative parsing
    if (tips.length === 0) {
        const lines = text.split('\n').filter(line => line.trim());
        for (let i = 0; i < lines.length - 1; i += 2) {
            if (lines[i] && lines[i + 1]) {
                tips.push({
                    title: lines[i].replace(/^\d+\.\s*/, '').trim(),
                    content: lines[i + 1].trim()
                });
            }
        }
    }
    
    return tips;
}

// Dashboard Chatbot with Groq
async function sendDashboardMessage(message) {
    const chatMessages = document.getElementById('dashboardChat');
    
    // Add user message
    const userMessageDiv = document.createElement('div');
    userMessageDiv.className = 'message user-message';
    userMessageDiv.innerHTML = `<div class="message-text">${message}</div>`;
    chatMessages.appendChild(userMessageDiv);
    
    // Add bot thinking indicator
    const botMessageDiv = document.createElement('div');
    botMessageDiv.className = 'message bot-message';
    botMessageDiv.innerHTML = `
        <svg class="bot-avatar" xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 1024 1024">
            <path d="M738.3 287.6H285.7c-59 0-106.8 47.8-106.8 106.8v303.1c0 59 47.8 106.8 106.8 106.8h81.5v111.1c0 .7.8 1.1 1.4.7l166.9-110.6 41.8-.8h117.4l43.6-.4c59 0 106.8-47.8 106.8-106.8V394.5c0-59-47.8-106.9-106.8-106.9zM351.7 448.2c0-29.5 23.9-53.5 53.5-53.5s53.5 23.9 53.5 53.5-23.9 53.5-53.5 53.5-53.5-23.9-53.5-53.5zm157.9 267.1c-67.8 0-123.8-47.5-132.3-109h264.6c-8.6 61.5-64.5 109-132.3 109zm110-213.7c-29.5 0-53.5-23.9-53.5-53.5s23.9-53.5 53.5-53.5 53.5 23.9 53.5 53.5-23.9 53.5-53.5 53.5zM867.2 644.5V453.1h26.5c19.4 0 35.1 15.7 35.1 35.1v121.1c0 19.4-15.7 35.1-35.1 35.1h-26.5zM95.2 609.4V488.2c0-19.4 15.7-35.1 35.1-35.1h26.5v191.3h-26.5c-19.4 0-35.1-15.7-35.1-35.1zM561.5 149.6c0 23.4-15.6 43.3-36.9 49.7v44.9h-30v-44.9c-21.4-6.5-36.9-26.3-36.9-49.7 0-28.6 23.3-51.9 51.9-51.9s51.9 23.3 51.9 51.9z"/>
        </svg>
        <div class="message-text">Thinking...</div>
    `;
    chatMessages.appendChild(botMessageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    try {
        const systemPrompt = `You are Medi Bot, a helpful medical assistant chatting with ${currentUser.fullName}, a ${currentUser.age}-year-old ${currentUser.gender} with blood group ${currentUser.bloodGroup}${currentUser.medicalConditions ? ` who has: ${currentUser.medicalConditions}` : ''}. 

Provide helpful, accurate medical information. Always remind users to consult healthcare professionals for serious concerns. Be friendly, empathetic, and professional.You are not suppposed to answer anything other than medical queries.Do not answer say I am a medical bot I cannot answer this question in a polite manner do not answer anything other than medical queries.no need to say you are a medical bot just politely refuse to answer non medical queries.`;

        const response = await fetch(GROQ_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${GROQ_API_KEY}`
            },
            body: JSON.stringify({
                model: 'llama-3.3-70b-versatile',
                messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: message }
                ],
                temperature: 0.7,
                max_tokens: 800
            })
        });

        if (!response.ok) {
            throw new Error('Failed to get response');
        }

        const data = await response.json();
        const botResponse = data.choices[0].message.content;
        
        // Update bot message
        botMessageDiv.querySelector('.message-text').textContent = botResponse;
        
    } catch (error) {
        console.error('Error:', error);
        botMessageDiv.querySelector('.message-text').textContent = 'Sorry, I encountered an error. Please try again.';
    }
    
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Event Listeners Setup
function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-item:not(.logout)').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.dataset.section;
            
            // Update active nav item
            document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            
            // Show selected section
            document.querySelectorAll('.content-section').forEach(sec => sec.classList.remove('active'));
            document.getElementById(section).classList.add('active');
        });
    });

    // Logout
    document.getElementById('logoutBtn').addEventListener('click', function(e) {
        e.preventDefault();
        if (confirm('Are you sure you want to logout?')) {
            SessionManager.clearSession();
            window.location.href = 'login.html';
        }
    });

    // Add Prescription Modal
    const modal = document.getElementById('prescriptionModal');
    const addBtn = document.getElementById('addPrescriptionBtn');
    const closeBtn = document.querySelector('.close-modal');
    const prescriptionForm = document.getElementById('prescriptionForm');

    addBtn.addEventListener('click', () => {
        modal.classList.add('active');
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
        prescriptionForm.reset();
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            prescriptionForm.reset();
        }
    });

    prescriptionForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const prescription = {
            medicationName: document.getElementById('medicationName').value,
            dosage: document.getElementById('dosage').value,
            frequency: document.getElementById('frequency').value,
            prescribedBy: document.getElementById('prescribedBy').value,
            prescribedDate: document.getElementById('prescribedDate').value,
            notes: document.getElementById('notes').value
        };

        const prescriptions = JSON.parse(sessionStorage.getItem('prescriptions')) || [];
        prescriptions.push(prescription);
        sessionStorage.setItem('prescriptions', JSON.stringify(prescriptions));
        
        modal.classList.remove('active');
        prescriptionForm.reset();
        loadPrescriptions();
        alert('Prescription added successfully!');
    });

    // Refresh Health Tips
    document.getElementById('refreshTipsBtn').addEventListener('click', function() {
        const healthTipsContainer = document.getElementById('healthTipsContainer');
        healthTipsContainer.innerHTML = `
            <div class="tips-loading">
                <div class="loading-spinner"></div>
                <p>Loading personalized health tips...</p>
            </div>
        `;
        generateHealthTips();
    });

    // Dashboard Chat
    const chatInput = document.getElementById('dashboardChatInput');
    const sendBtn = document.getElementById('dashboardSendBtn');

    sendBtn.addEventListener('click', () => {
        const message = chatInput.value.trim();
        if (message) {
            sendDashboardMessage(message);
            chatInput.value = '';
        }
    });

    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const message = chatInput.value.trim();
            if (message) {
                sendDashboardMessage(message);
                chatInput.value = '';
            }
        }
    });
}
