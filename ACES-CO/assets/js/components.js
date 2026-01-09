/* ===================================
   REUSABLE UI COMPONENTS 
   Include this file in any page to add:
   - Toast Notifications
   - Dark Mode Toggle
   - Live Chat Widget
   - Quick Actions Button
   =================================== */

// ============ TOAST NOTIFICATIONS ============
class ToastNotification {
    constructor() {
        this.container = this.createContainer();
    }

    createContainer() {
        const container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'fixed top-4 right-4 z-[9999] space-y-3';
        container.style.maxWidth = '420px';
        document.body.appendChild(container);
        return container;
    }

    show(message, type = 'info', duration = 4000) {
        const icons = {
            success: '<i class="fas fa-check-circle text-green-500"></i>',
            error: '<i class="fas fa-exclamation-circle text-red-500"></i>',
            warning: '<i class="fas fa-exclamation-triangle text-yellow-500"></i>',
            info: '<i class="fas fa-info-circle text-blue-500"></i>'
        };

        const colors = {
            success: 'border-green-500 bg-green-50',
            error: 'border-red-500 bg-red-50',
            warning: 'border-yellow-500 bg-yellow-50',
            info: 'border-blue-500 bg-blue-50'
        };

        const toast = document.createElement('div');
        toast.className = `flex items-start gap-3 p-4 rounded-xl border-l-4 ${colors[type]} shadow-lg backdrop-blur-sm transform translate-x-full transition-transform duration-300 animate-slide-in`;
        toast.style.animation = 'slideInRight 0.3s ease-out forwards';
        toast.innerHTML = `
            ${icons[type]}
            <div class="flex-1">
                <p class="text-sm font-semibold text-gray-800">${message}</p>
            </div>
            <button class="toast-close text-gray-400 hover:text-gray-600 transition-colors">
                <i class="fas fa-times"></i>
            </button>
        `;

        this.container.appendChild(toast);

        // Close button
        toast.querySelector('.toast-close').addEventListener('click', () => {
            this.remove(toast);
        });

        // Auto remove
        if (duration > 0) {
            setTimeout(() => this.remove(toast), duration);
        }

        return toast;
    }

    remove(toast) {
        toast.style.animation = 'slideOutRight 0.3s ease-in forwards';
        setTimeout(() => toast.remove(), 300);
    }
}

// Initialize toast system
const toast = new ToastNotification();

// ============ DARK MODE TOGGLE ============
class DarkMode {
    constructor() {
        this.isDark = localStorage.getItem('darkMode') === 'true';
        this.init();
    }

    init() {
        // Create toggle button
        const toggle = document.createElement('button');
        toggle.id = 'dark-mode-toggle';
        toggle.className = 'fixed bottom-24 right-6 z-[9998] w-14 h-14 rounded-full bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center';
        toggle.innerHTML = this.isDark 
            ? '<i class="fas fa-sun text-xl"></i>'
            : '<i class="fas fa-moon text-xl"></i>';
        toggle.title = 'Toggle Dark Mode';
        document.body.appendChild(toggle);

        // Apply saved theme
        if (this.isDark) {
            this.enable();
        }

        // Toggle on click
        toggle.addEventListener('click', () => this.toggle());
    }

    toggle() {
        this.isDark = !this.isDark;
        this.isDark ? this.enable() : this.disable();
        localStorage.setItem('darkMode', this.isDark);
        
        const toggle = document.getElementById('dark-mode-toggle');
        toggle.innerHTML = this.isDark 
            ? '<i class="fas fa-sun text-xl"></i>'
            : '<i class="fas fa-moon text-xl"></i>';
        
        toast.show(this.isDark ? 'Dark mode enabled' : 'Light mode enabled', 'info', 2000);
    }

    enable() {
        document.documentElement.classList.add('dark');
        document.body.style.backgroundColor = '#1a1a1a';
        document.body.style.color = '#ffffff';
    }

    disable() {
        document.documentElement.classList.remove('dark');
        document.body.style.backgroundColor = '';
        document.body.style.color = '';
    }
}

// Initialize dark mode
const darkMode = new DarkMode();

// ============ LIVE CHAT WIDGET ============
class ChatWidget {
    constructor() {
        this.isOpen = false;
        this.messages = [];
        this.init();
    }

    init() {
        // Create chat button
        const chatBtn = document.createElement('button');
        chatBtn.id = 'chat-widget-btn';
        chatBtn.className = 'fixed bottom-6 right-6 z-[9998] w-16 h-16 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center pulse-glow';
        chatBtn.innerHTML = '<i class="fas fa-comments text-2xl"></i>';
        chatBtn.title = 'Chat with us';
        
        // Notification badge
        const badge = document.createElement('span');
        badge.id = 'chat-badge';
        badge.className = 'absolute -top-1 -right-1 w-6 h-6 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold hidden';
        badge.textContent = '1';
        chatBtn.appendChild(badge);
        
        document.body.appendChild(chatBtn);

        // Create chat window
        this.createChatWindow();

        // Toggle chat
        chatBtn.addEventListener('click', () => this.toggle());
    }

    createChatWindow() {
        const chatWindow = document.createElement('div');
        chatWindow.id = 'chat-window';
        chatWindow.className = 'fixed bottom-24 right-6 z-[9997] w-96 h-[500px] bg-white rounded-2xl shadow-2xl border border-gray-200 hidden flex flex-col overflow-hidden';
        chatWindow.style.animation = 'scaleIn 0.3s ease-out';
        
        chatWindow.innerHTML = `
            <!-- Header -->
            <div class="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-4 flex items-center justify-between">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                        <i class="fas fa-headset"></i>
                    </div>
                    <div>
                        <h3 class="font-bold">Customer Support</h3>
                        <p class="text-xs text-green-100">
                            <span class="inline-block w-2 h-2 bg-green-300 rounded-full mr-1"></span>
                            Online
                        </p>
                    </div>
                </div>
                <button id="close-chat" class="text-white hover:bg-white/20 rounded-full p-2 transition-all">
                    <i class="fas fa-times"></i>
                </button>
            </div>

            <!-- Messages -->
            <div id="chat-messages" class="flex-1 p-4 overflow-y-auto bg-gray-50 space-y-3">
                <!-- Welcome message -->
                <div class="flex gap-2">
                    <div class="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white flex-shrink-0">
                        <i class="fas fa-robot text-xs"></i>
                    </div>
                    <div class="bg-white p-3 rounded-lg rounded-tl-none shadow-sm max-w-[80%]">
                        <p class="text-sm text-gray-800">Hi! 👋 How can we help you with e-waste recycling today?</p>
                        <p class="text-xs text-gray-500 mt-1">Just now</p>
                    </div>
                </div>
            </div>

            <!-- Quick Replies -->
            <div id="quick-replies" class="p-3 bg-white border-t border-gray-200 space-y-2">
                <p class="text-xs font-semibold text-gray-600 mb-2">Quick replies:</p>
                <div class="flex flex-wrap gap-2">
                    <button class="quick-reply-btn px-3 py-1.5 bg-green-50 text-green-700 rounded-full text-xs hover:bg-green-100 transition-all border border-green-200" data-message="How does pricing work?">
                        💰 Pricing
                    </button>
                    <button class="quick-reply-btn px-3 py-1.5 bg-green-50 text-green-700 rounded-full text-xs hover:bg-green-100 transition-all border border-green-200" data-message="Schedule a pickup">
                        🚚 Pickup
                    </button>
                    <button class="quick-reply-btn px-3 py-1.5 bg-green-50 text-green-700 rounded-full text-xs hover:bg-green-100 transition-all border border-green-200" data-message="What items do you accept?">
                        📦 Items
                    </button>
                </div>
            </div>

            <!-- Input -->
            <div class="p-4 bg-white border-t border-gray-200">
                <div class="flex gap-2">
                    <input type="text" id="chat-input" placeholder="Type your message..." class="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500 text-sm">
                    <button id="send-message" class="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-5 py-2 rounded-full hover:from-green-600 hover:to-emerald-700 transition-all">
                        <i class="fas fa-paper-plane"></i>
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(chatWindow);

        // Event listeners
        document.getElementById('close-chat').addEventListener('click', () => this.toggle());
        document.getElementById('send-message').addEventListener('click', () => this.sendMessage());
        document.getElementById('chat-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });

        // Quick replies
        document.querySelectorAll('.quick-reply-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const message = btn.dataset.message;
                document.getElementById('chat-input').value = message;
                this.sendMessage();
            });
        });

        // Show welcome notification after 5 seconds
        setTimeout(() => {
            if (!this.isOpen) {
                document.getElementById('chat-badge').classList.remove('hidden');
            }
        }, 5000);
    }

    toggle() {
        this.isOpen = !this.isOpen;
        const chatWindow = document.getElementById('chat-window');
        const chatBtn = document.getElementById('chat-widget-btn');
        
        if (this.isOpen) {
            chatWindow.classList.remove('hidden');
            chatWindow.classList.add('flex');
            chatBtn.innerHTML = '<i class="fas fa-times text-2xl"></i>';
            document.getElementById('chat-badge').classList.add('hidden');
        } else {
            chatWindow.classList.add('hidden');
            chatWindow.classList.remove('flex');
            chatBtn.innerHTML = '<i class="fas fa-comments text-2xl"></i>';
        }
    }

    sendMessage() {
        const input = document.getElementById('chat-input');
        const message = input.value.trim();
        
        if (!message) return;

        // Add user message
        this.addMessage(message, 'user');
        input.value = '';

        // Simulate bot response
        setTimeout(() => {
            const responses = {
                'pricing': 'Our pricing is based on device type and condition. Use our calculator to get an instant estimate!',
                'pickup': 'We offer free pickup for bulk e-waste. Schedule one through your dashboard after signing up.',
                'items': 'We accept all electronics: phones, laptops, tablets, monitors, cables, batteries, and more!',
                'default': 'Thanks for your message! Our team will respond shortly. For immediate help, please call +91-1234567890.'
            };

            const key = Object.keys(responses).find(k => message.toLowerCase().includes(k)) || 'default';
            this.addMessage(responses[key], 'bot');
        }, 1000);
    }

    addMessage(text, sender) {
        const messagesContainer = document.getElementById('chat-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = sender === 'user' ? 'flex gap-2 justify-end' : 'flex gap-2';
        
        const time = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

        if (sender === 'user') {
            messageDiv.innerHTML = `
                <div class="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-3 rounded-lg rounded-tr-none shadow-sm max-w-[80%]">
                    <p class="text-sm">${text}</p>
                    <p class="text-xs text-green-100 mt-1">${time}</p>
                </div>
            `;
        } else {
            messageDiv.innerHTML = `
                <div class="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white flex-shrink-0">
                    <i class="fas fa-robot text-xs"></i>
                </div>
                <div class="bg-white p-3 rounded-lg rounded-tl-none shadow-sm max-w-[80%]">
                    <p class="text-sm text-gray-800">${text}</p>
                    <p class="text-xs text-gray-500 mt-1">${time}</p>
                </div>
            `;
        }

        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
}

// Initialize chat widget
const chatWidget = new ChatWidget();

// ============ QUICK ACTIONS FLOATING BUTTON ============
class QuickActions {
    constructor() {
        this.isOpen = false;
        this.init();
    }

    init() {
        const container = document.createElement('div');
        container.className = 'fixed bottom-40 left-6 z-[9998]';
        container.innerHTML = `
            <!-- Main Button -->
            <button id="quick-actions-btn" class="w-14 h-14 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center">
                <i class="fas fa-bolt text-xl"></i>
            </button>

            <!-- Actions Menu -->
            <div id="quick-actions-menu" class="absolute bottom-16 left-0 hidden space-y-2">
                <a href="calculator.html" class="quick-action-item flex items-center gap-3 bg-white rounded-full shadow-lg px-4 py-3 hover:shadow-xl transition-all transform hover:scale-105 group">
                    <div class="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
                        <i class="fas fa-calculator text-white"></i>
                    </div>
                    <span class="text-sm font-semibold text-gray-800 pr-2">Calculator</span>
                </a>
                <a href="signup.html" class="quick-action-item flex items-center gap-3 bg-white rounded-full shadow-lg px-4 py-3 hover:shadow-xl transition-all transform hover:scale-105 group">
                    <div class="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center">
                        <i class="fas fa-user-plus text-white"></i>
                    </div>
                    <span class="text-sm font-semibold text-gray-800 pr-2">Sign Up</span>
                </a>
                <button onclick="window.scrollTo({top: 0, behavior: 'smooth'})" class="quick-action-item flex items-center gap-3 bg-white rounded-full shadow-lg px-4 py-3 hover:shadow-xl transition-all transform hover:scale-105 group w-full">
                    <div class="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center">
                        <i class="fas fa-arrow-up text-white"></i>
                    </div>
                    <span class="text-sm font-semibold text-gray-800 pr-2">Scroll Top</span>
                </button>
            </div>
        `;
        document.body.appendChild(container);

        // Toggle menu
        document.getElementById('quick-actions-btn').addEventListener('click', () => {
            this.isOpen = !this.isOpen;
            const menu = document.getElementById('quick-actions-menu');
            const btn = document.getElementById('quick-actions-btn');
            
            if (this.isOpen) {
                menu.classList.remove('hidden');
                btn.innerHTML = '<i class="fas fa-times text-xl"></i>';
            } else {
                menu.classList.add('hidden');
                btn.innerHTML = '<i class="fas fa-bolt text-xl"></i>';
            }
        });
    }
}

// Initialize quick actions
const quickActions = new QuickActions();

// ============ CSS ANIMATIONS ============
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(120%); opacity: 0; }
    }
    @keyframes scaleIn {
        from { transform: scale(0.9); opacity: 0; }
        to { transform: scale(1); opacity: 1; }
    }
    
    .quick-action-item {
        animation: slideInLeft 0.3s ease-out backwards;
    }
    .quick-action-item:nth-child(1) { animation-delay: 0s; }
    .quick-action-item:nth-child(2) { animation-delay: 0.1s; }
    .quick-action-item:nth-child(3) { animation-delay: 0.2s; }
    
    @keyframes slideInLeft {
        from { transform: translateX(-20px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }

    /* Dark mode styles */
    .dark .glass {
        background: rgba(30, 30, 30, 0.7) !important;
        border-color: rgba(255, 255, 255, 0.1) !important;
    }
    .dark input, .dark select, .dark textarea {
        background: rgba(50, 50, 50, 0.8) !important;
        color: #ffffff !important;
        border-color: rgba(255, 255, 255, 0.2) !important;
    }
    .dark #chat-window {
        background: #2a2a2a !important;
    }
    .dark #chat-messages {
        background: #1a1a1a !important;
    }
`;
document.head.appendChild(style);

// ============ GLOBAL HELPER FUNCTIONS ============
window.showToast = (message, type, duration) => toast.show(message, type, duration);

console.log('✅ UI Components loaded: Toast, Dark Mode, Chat Widget, Quick Actions');
