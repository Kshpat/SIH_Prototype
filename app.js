// EduSmart Application JavaScript - Fixed Version
class EduSmartApp {
    constructor() {
        this.currentUser = null;
        this.currentView = null;
        this.charts = {};
        this.notifications = [];
        this.isInitialized = false;
        this.sampleData = {
            students: [
                { id: 1, name: "Rahul Sharma", class: "CSE-3A", attendance: 92, activities_completed: 15, avatar: "RS" },
                { id: 2, name: "Priya Patel", class: "CSE-3A", attendance: 88, activities_completed: 12, avatar: "PP" },
                { id: 3, name: "Arjun Singh", class: "ECE-2B", attendance: 95, activities_completed: 18, avatar: "AS" }
            ],
            activities: [
                { title: "Python Programming Practice", category: "Technical Skills", duration: "30 mins", difficulty: "Intermediate" },
                { title: "Communication Skills Workshop", category: "Soft Skills", duration: "45 mins", difficulty: "Beginner" },
                { title: "Data Structures Quiz", category: "Academic Skills", duration: "20 mins", difficulty: "Advanced" }
            ],
            attendanceStats: { today_present: 142, today_absent: 18, overall_rate: 89.2, proxy_prevented: 12 },
            systemMetrics: { total_students: 1250, total_teachers: 85, active_sessions: 12, daily_activities: 340 }
        };
        
        this.init();
    }

    init() {
        console.log('Initializing EduSmart App...');
        this.showLoadingScreen();
        
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.completeInit();
            });
        } else {
            this.completeInit();
        }
    }

    completeInit() {
        setTimeout(() => {
            this.hideLoadingScreen();
            this.showAuthScreen();
            this.setupEventListeners();
            this.isInitialized = true;
            console.log('EduSmart App initialized successfully');
        }, 1500);
    }

    showLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.style.display = 'flex';
            loadingScreen.classList.remove('hidden');
        }
    }

    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.style.display = 'none';
                loadingScreen.classList.add('hidden');
            }, 300);
        }
    }

    showAuthScreen() {
        const authScreen = document.getElementById('auth-screen');
        if (authScreen) {
            authScreen.classList.remove('hidden');
            authScreen.style.display = 'flex';
        }
    }

    hideAuthScreen() {
        const authScreen = document.getElementById('auth-screen');
        if (authScreen) {
            authScreen.classList.add('hidden');
            authScreen.style.display = 'none';
        }
    }

    showApp() {
        const appContainer = document.getElementById('app-container');
        if (appContainer) {
            appContainer.classList.remove('hidden');
            appContainer.style.display = 'grid';
        }
    }

    setupEventListeners() {
        console.log('Setting up event listeners...');

        // Auth tab switching
        this.attachEventListeners('.auth-tab', 'click', (e) => {
            e.preventDefault();
            const tab = e.target.dataset.tab;
            console.log('Auth tab clicked:', tab);
            this.switchAuthTab(tab);
        });

        // Demo account buttons - Critical fix
        this.attachEventListeners('.demo-btn', 'click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const role = e.target.dataset.role;
            console.log('Demo button clicked:', role);
            if (role) {
                this.loginAsDemo(role);
            }
        });

        // Auth form submissions
        const loginForm = document.getElementById('login-form');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                console.log('Login form submitted');
                this.handleLogin();
            });
        }

        const registerForm = document.getElementById('register-form');
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => {
                e.preventDefault();
                console.log('Register form submitted');
                this.handleRegister();
            });
        }

        // Navigation links
        this.attachEventListeners('.nav-link', 'click', (e) => {
            e.preventDefault();
            const viewName = e.target.closest('.nav-link')?.dataset.view;
            if (viewName) {
                console.log('Navigation clicked:', viewName);
                this.switchView(viewName);
            }
        });

        // Logout
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Logout clicked');
                this.logout();
            });
        }

        // Notifications
        const notificationsBtn = document.getElementById('notifications-btn');
        if (notificationsBtn) {
            notificationsBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Notifications clicked');
                this.toggleNotifications();
            });
        }

        // Close notifications panel
        const panelClose = document.querySelector('.notifications-panel .panel-close');
        if (panelClose) {
            panelClose.addEventListener('click', () => {
                this.hideNotifications();
            });
        }

        // Attendance methods
        this.attachEventListeners('.method-card', 'click', (e) => {
            const method = e.currentTarget.dataset.method;
            if (method) {
                console.log('Attendance method clicked:', method);
                this.showAttendanceModal(method);
            }
        });

        // Modal close
        this.attachEventListeners('.modal-close', 'click', () => {
            this.hideModal();
        });

        // Click outside modal to close
        this.attachEventListeners('.modal', 'click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.hideModal();
            }
        });

        // Global search
        const globalSearch = document.getElementById('global-search');
        if (globalSearch) {
            globalSearch.addEventListener('input', (e) => {
                this.handleSearch(e.target.value);
            });
        }

        console.log('Event listeners setup complete');
    }

    // Helper method to attach event listeners with error handling
    attachEventListeners(selector, event, handler) {
        const elements = document.querySelectorAll(selector);
        elements.forEach((element, index) => {
            try {
                element.addEventListener(event, handler);
                console.log(`Attached ${event} listener to ${selector}[${index}]`);
            } catch (error) {
                console.error(`Failed to attach listener to ${selector}[${index}]:`, error);
            }
        });
    }

    switchAuthTab(tab) {
        if (!tab) return;
        
        console.log('Switching to auth tab:', tab);
        
        // Update tab buttons
        document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
        const activeTab = document.querySelector(`[data-tab="${tab}"]`);
        if (activeTab) {
            activeTab.classList.add('active');
        }

        // Update forms
        document.querySelectorAll('.auth-form').forEach(form => form.classList.remove('active'));
        const activeForm = document.getElementById(`${tab}-form`);
        if (activeForm) {
            activeForm.classList.add('active');
        }
    }

    handleLogin() {
        const emailField = document.getElementById('login-email');
        const passwordField = document.getElementById('login-password');
        const roleField = document.getElementById('login-role');

        if (!emailField || !passwordField || !roleField) {
            console.error('Login form fields not found');
            this.showNotification('Form fields not found', 'error');
            return;
        }

        const email = emailField.value.trim();
        const password = passwordField.value.trim();
        const role = roleField.value;

        console.log('Login attempt:', { email, role });

        // Basic validation
        if (!email || !password) {
            this.showNotification('Please enter both email and password', 'error');
            return;
        }

        // Simulate login process
        this.showNotification('Logging in...', 'info');
        
        setTimeout(() => {
            const userName = email.split('@')[0] || email;
            this.loginUser({ 
                name: userName.charAt(0).toUpperCase() + userName.slice(1), 
                role, 
                email 
            });
        }, 1000);
    }

    handleRegister() {
        const nameField = document.getElementById('register-name');
        const emailField = document.getElementById('register-email');
        const roleField = document.getElementById('register-role');
        const idField = document.getElementById('register-id');
        const passwordField = document.getElementById('register-password');

        if (!nameField || !emailField || !roleField || !idField || !passwordField) {
            console.error('Register form fields not found');
            this.showNotification('Form fields not found', 'error');
            return;
        }

        const name = nameField.value.trim();
        const email = emailField.value.trim();
        const role = roleField.value;
        const userId = idField.value.trim();
        const password = passwordField.value.trim();

        console.log('Register attempt:', { name, email, role });

        // Basic validation
        if (!name || !email || !userId || !password) {
            this.showNotification('Please fill in all required fields', 'error');
            return;
        }

        // Simulate registration process
        this.showNotification('Creating account...', 'info');
        
        setTimeout(() => {
            this.loginUser({ name, role, email, userId });
        }, 1500);
    }

    loginAsDemo(role) {
        console.log('Demo login for role:', role);
        
        const demoUsers = {
            student: { name: "Demo Student", email: "student@demo.com", role: "student" },
            teacher: { name: "Demo Teacher", email: "teacher@demo.com", role: "teacher" },
            admin: { name: "Demo Admin", email: "admin@demo.com", role: "admin" }
        };

        const user = demoUsers[role];
        if (!user) {
            console.error('Invalid demo role:', role);
            this.showNotification('Invalid demo role', 'error');
            return;
        }

        this.showNotification(`Logging in as ${role}...`, 'info');
        
        setTimeout(() => {
            this.loginUser(user);
        }, 800);
    }

    loginUser(user) {
        console.log('Login successful for user:', user);
        
        this.currentUser = user;
        this.hideAuthScreen();
        this.showApp();
        
        // Setup user interface
        setTimeout(() => {
            this.setupUserInterface();
            this.setupDashboard();
            this.generateNotifications();
            
            // Update user profile
            const userDisplayName = document.getElementById('user-display-name');
            if (userDisplayName) {
                userDisplayName.textContent = user.name;
            }

            this.showNotification(`Welcome, ${user.name}!`, 'success');
        }, 100);
    }

    setupUserInterface() {
        const role = this.currentUser.role;
        console.log('Setting up UI for role:', role);
        
        // Hide all sidebars first
        document.querySelectorAll('.sidebar-nav').forEach(nav => {
            nav.classList.add('hidden');
            nav.style.display = 'none';
        });
        
        // Show appropriate sidebar
        const targetNav = document.getElementById(`${role}-nav`);
        if (targetNav) {
            targetNav.classList.remove('hidden');
            targetNav.style.display = 'block';
            console.log('Sidebar shown for role:', role);
        }

        // Set initial view
        const initialView = `${role}-dashboard`;
        this.switchView(initialView);
    }

    setupDashboard() {
        const role = this.currentUser.role;
        console.log('Setting up dashboard for role:', role);
        
        setTimeout(() => {
            switch(role) {
                case 'student':
                    this.setupStudentDashboard();
                    break;
                case 'teacher':
                    this.setupTeacherDashboard();
                    break;
                case 'admin':
                    this.setupAdminDashboard();
                    break;
            }
        }, 300);
    }

    setupStudentDashboard() {
        console.log('Setting up student dashboard');
        // Create attendance chart
        const ctx = document.getElementById('student-attendance-chart');
        if (ctx && !this.charts.studentAttendance) {
            try {
                this.charts.studentAttendance = new Chart(ctx, {
                    type: 'line',
                    data: {
                        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
                        datasets: [{
                            label: 'Attendance Rate',
                            data: [95, 88, 92, 90, 94, 89],
                            borderColor: '#1FB8CD',
                            backgroundColor: 'rgba(31, 184, 205, 0.1)',
                            borderWidth: 3,
                            fill: true,
                            tension: 0.4
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: {
                                display: false
                            }
                        },
                        scales: {
                            y: {
                                beginAtZero: true,
                                max: 100,
                                ticks: {
                                    callback: function(value) {
                                        return value + '%';
                                    }
                                }
                            }
                        }
                    }
                });
                console.log('Student chart created successfully');
            } catch (error) {
                console.error('Failed to create student chart:', error);
            }
        }
    }

    setupTeacherDashboard() {
        console.log('Setting up teacher dashboard');
        // Create teacher analytics chart
        const ctx = document.getElementById('teacher-analytics-chart');
        if (ctx && !this.charts.teacherAnalytics) {
            try {
                this.charts.teacherAnalytics = new Chart(ctx, {
                    type: 'doughnut',
                    data: {
                        labels: ['Present', 'Absent', 'Late'],
                        datasets: [{
                            data: [85, 10, 5],
                            backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C'],
                            borderWidth: 0
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: {
                                position: 'bottom'
                            }
                        }
                    }
                });
                console.log('Teacher chart created successfully');
            } catch (error) {
                console.error('Failed to create teacher chart:', error);
            }
        }
    }

    setupAdminDashboard() {
        console.log('Setting up admin dashboard');
        // Create admin metrics chart
        const ctx = document.getElementById('admin-metrics-chart');
        if (ctx && !this.charts.adminMetrics) {
            try {
                this.charts.adminMetrics = new Chart(ctx, {
                    type: 'bar',
                    data: {
                        labels: ['Students', 'Teachers', 'Sessions', 'Activities'],
                        datasets: [{
                            label: 'Count',
                            data: [1250, 85, 12, 340],
                            backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5'],
                            borderRadius: 8,
                            borderSkipped: false
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: {
                                display: false
                            }
                        },
                        scales: {
                            y: {
                                beginAtZero: true
                            }
                        }
                    }
                });
                console.log('Admin chart created successfully');
            } catch (error) {
                console.error('Failed to create admin chart:', error);
            }
        }
    }

    switchView(viewId) {
        if (!viewId) {
            console.error('No viewId provided to switchView');
            return;
        }

        console.log('Switching to view:', viewId);

        // Update active nav link
        const role = this.currentUser?.role || 'student';
        const sidebar = document.getElementById(`${role}-nav`);
        if (sidebar) {
            sidebar.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.dataset.view === viewId) {
                    link.classList.add('active');
                }
            });
        }

        // Update active view
        document.querySelectorAll('.view').forEach(view => {
            view.classList.remove('active');
            view.style.display = 'none';
        });

        const targetView = document.getElementById(viewId);
        if (targetView) {
            targetView.classList.add('active');
            targetView.style.display = 'block';
            targetView.classList.add('fade-in');
            console.log('View switched to:', viewId);
        } else {
            console.error('Target view not found:', viewId);
        }

        this.currentView = viewId;
        this.handleViewSpecificLogic(viewId);
    }

    handleViewSpecificLogic(viewId) {
        switch(viewId) {
            case 'attendance':
                this.setupAttendancePage();
                break;
            case 'activities':
                this.setupActivitiesPage();
                break;
            case 'progress':
                this.setupProgressPage();
                break;
            default:
                console.log('No specific logic for view:', viewId);
                break;
        }
    }

    setupAttendancePage() {
        console.log('Setting up attendance page');
        
        // Re-attach event listeners for attendance methods
        setTimeout(() => {
            const methodCards = document.querySelectorAll('.method-card');
            methodCards.forEach((card, index) => {
                if (!card.hasAttribute('data-listener-attached')) {
                    card.addEventListener('click', (e) => {
                        const method = e.currentTarget.dataset.method;
                        console.log('Attendance method clicked:', method);
                        this.showAttendanceModal(method);
                    });
                    card.setAttribute('data-listener-attached', 'true');
                    console.log(`Attached listener to method card ${index}`);
                }
            });
        }, 100);
    }

    setupActivitiesPage() {
        // Create activities view if it doesn't exist
        let activitiesView = document.getElementById('activities');
        if (!activitiesView) {
            activitiesView = this.createActivitiesView();
            document.getElementById('main-content').appendChild(activitiesView);
        }
    }

    createActivitiesView() {
        const view = document.createElement('div');
        view.id = 'activities';
        view.className = 'view';
        view.innerHTML = `
            <div class="view-header">
                <h1>My Activities</h1>
                <p>Personalized learning activities based on your interests and goals</p>
            </div>
            <div class="activity-categories">
                <div class="category-filters">
                    <button class="filter-btn active" data-category="all">All Categories</button>
                    <button class="filter-btn" data-category="technical">Technical Skills</button>
                    <button class="filter-btn" data-category="soft">Soft Skills</button>
                    <button class="filter-btn" data-category="academic">Academic Skills</button>
                </div>
            </div>
            <div class="activities-grid">
                ${this.renderActivities()}
            </div>
        `;

        // Add event listeners for category filters
        view.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                view.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.filterActivities(e.target.dataset.category);
            });
        });

        return view;
    }

    renderActivities() {
        return this.sampleData.activities.map(activity => `
            <div class="activity-card" data-category="${activity.category.toLowerCase().replace(' ', '')}">
                <div class="activity-header">
                    <h3>${activity.title}</h3>
                    <span class="activity-difficulty ${activity.difficulty.toLowerCase()}">${activity.difficulty}</span>
                </div>
                <div class="activity-meta">
                    <span class="activity-category">${activity.category}</span>
                    <span class="activity-duration">${activity.duration}</span>
                </div>
                <div class="activity-actions">
                    <button class="btn btn--primary btn--sm">Start Activity</button>
                    <button class="btn btn--outline btn--sm">Save for Later</button>
                </div>
            </div>
        `).join('');
    }

    filterActivities(category) {
        const cards = document.querySelectorAll('.activity-card');
        cards.forEach(card => {
            if (category === 'all' || card.dataset.category.includes(category)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    setupProgressPage() {
        // Create progress view if it doesn't exist
        let progressView = document.getElementById('progress');
        if (!progressView) {
            progressView = this.createProgressView();
            document.getElementById('main-content').appendChild(progressView);
        }
    }

    createProgressView() {
        const view = document.createElement('div');
        view.id = 'progress';
        view.className = 'view';
        view.innerHTML = `
            <div class="view-header">
                <h1>Progress Tracking</h1>
                <p>Monitor your learning journey and achievements</p>
            </div>
            <div class="progress-dashboard">
                <div class="progress-overview">
                    <div class="progress-card">
                        <h3>Overall Progress</h3>
                        <div class="circular-progress">
                            <svg viewBox="0 0 100 100">
                                <circle cx="50" cy="50" r="45" stroke="#e5e7eb" stroke-width="8" fill="none"/>
                                <circle cx="50" cy="50" r="45" stroke="#1FB8CD" stroke-width="8" fill="none"
                                        stroke-dasharray="283" stroke-dashoffset="85" transform="rotate(-90 50 50)"/>
                            </svg>
                            <div class="progress-text">70%</div>
                        </div>
                    </div>
                    <div class="achievement-list">
                        <h3>Recent Achievements</h3>
                        <div class="achievement-item">
                            <div class="achievement-icon">🏆</div>
                            <div class="achievement-info">
                                <h4>Python Master</h4>
                                <p>Completed 10 Python exercises</p>
                            </div>
                        </div>
                        <div class="achievement-item">
                            <div class="achievement-icon">⭐</div>
                            <div class="achievement-info">
                                <h4>Attendance Star</h4>
                                <p>95% attendance this month</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="skills-breakdown">
                    <h3>Skills Breakdown</h3>
                    <div class="skill-progress">
                        <div class="skill-item">
                            <span>Python Programming</span>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 85%"></div>
                            </div>
                            <span>85%</span>
                        </div>
                        <div class="skill-item">
                            <span>Communication</span>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 70%"></div>
                            </div>
                            <span>70%</span>
                        </div>
                        <div class="skill-item">
                            <span>Data Structures</span>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 75%"></div>
                            </div>
                            <span>75%</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
        return view;
    }

    showAttendanceModal(method) {
        console.log('Showing attendance modal for method:', method);
        
        const modal = document.getElementById('attendance-modal');
        const modalTitle = document.getElementById('modal-title');
        const modalBody = document.getElementById('modal-body');

        if (!modal || !modalTitle || !modalBody) {
            console.error('Modal elements not found');
            this.showNotification('Modal elements not found', 'error');
            return;
        }

        modalTitle.textContent = this.getMethodTitle(method);
        modalBody.innerHTML = this.getMethodContent(method);

        modal.classList.remove('hidden');
        modal.style.display = 'flex';

        // Add method-specific event listeners
        setTimeout(() => {
            this.setupMethodInteractions(method);
        }, 100);
    }

    getMethodTitle(method) {
        const titles = {
            qr: 'QR Code Scanner',
            bluetooth: 'Bluetooth Proximity',
            face: 'Face Recognition',
            manual: 'Manual Check-in'
        };
        return titles[method] || 'Mark Attendance';
    }

    getMethodContent(method) {
        const contents = {
            qr: `
                <div class="qr-scanner">
                    <div class="camera-preview">
                        <div class="scanner-overlay">
                            <div class="scan-area"></div>
                        </div>
                        <div class="camera-placeholder">
                            <i class="fas fa-camera fa-3x"></i>
                            <p>Position QR code within the frame</p>
                        </div>
                    </div>
                    <div class="scanner-controls">
                        <button class="btn btn--primary" id="start-scanner">Start Scanner</button>
                        <button class="btn btn--outline" id="switch-camera">Switch Camera</button>
                    </div>
                </div>
            `,
            bluetooth: `
                <div class="bluetooth-connection">
                    <div class="connection-status">
                        <div class="status-icon scanning">
                            <i class="fas fa-bluetooth-b"></i>
                        </div>
                        <p>Scanning for classroom beacons...</p>
                    </div>
                    <div class="beacon-list" id="beacon-list">
                        <div class="beacon-item">
                            <div class="beacon-info">
                                <h4>Room 201 - CSE Building</h4>
                                <p>Signal: Strong • Distance: 2m</p>
                            </div>
                            <button class="btn btn--primary btn--sm">Connect</button>
                        </div>
                    </div>
                    <button class="btn btn--outline btn--full-width mt-16" id="refresh-beacons">Refresh</button>
                </div>
            `,
            face: `
                <div class="face-recognition">
                    <div class="camera-feed">
                        <div class="face-overlay">
                            <div class="face-detection-area"></div>
                        </div>
                        <div class="camera-placeholder">
                            <i class="fas fa-user-circle fa-3x"></i>
                            <p>Position your face in the center</p>
                        </div>
                    </div>
                    <div class="recognition-status">
                        <div class="status-indicator" id="face-status">
                            <i class="fas fa-eye"></i>
                            <span>Ready for recognition</span>
                        </div>
                    </div>
                    <div class="face-controls">
                        <button class="btn btn--primary" id="start-recognition">Start Recognition</button>
                    </div>
                </div>
            `,
            manual: `
                <div class="manual-checkin">
                    <div class="session-code-input">
                        <label class="form-label">Session Code</label>
                        <input type="text" class="form-control" id="session-code" placeholder="Enter 6-digit session code" maxlength="6">
                        <small>Get the session code from your instructor</small>
                    </div>
                    <div class="location-verification">
                        <div class="location-status">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>Location: Main Campus</span>
                        </div>
                    </div>
                    <button class="btn btn--primary btn--full-width mt-16" id="submit-manual">Submit Attendance</button>
                </div>
            `
        };
        return contents[method] || '<p>Method not available</p>';
    }

    setupMethodInteractions(method) {
        console.log('Setting up interactions for method:', method);
        
        switch(method) {
            case 'qr':
                this.setupQRScanner();
                break;
            case 'bluetooth':
                this.setupBluetoothConnection();
                break;
            case 'face':
                this.setupFaceRecognition();
                break;
            case 'manual':
                this.setupManualCheckin();
                break;
        }
    }

    setupQRScanner() {
        const startBtn = document.getElementById('start-scanner');
        const switchBtn = document.getElementById('switch-camera');
        
        if (startBtn) {
            startBtn.addEventListener('click', () => {
                console.log('QR scanner started');
                this.simulateQRScan();
            });
        }

        if (switchBtn) {
            switchBtn.addEventListener('click', () => {
                this.showNotification('Camera switched', 'info');
            });
        }
    }

    simulateQRScan() {
        const placeholder = document.querySelector('.camera-placeholder');
        if (placeholder) {
            placeholder.innerHTML = `
                <div class="scanning-animation">
                    <i class="fas fa-spinner fa-spin fa-3x"></i>
                    <p>Scanning...</p>
                </div>
            `;

            setTimeout(() => {
                this.showSuccessfulAttendance('QR Code recognized successfully!');
            }, 3000);
        }
    }

    setupBluetoothConnection() {
        const refreshBtn = document.getElementById('refresh-beacons');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => {
                this.refreshBeacons();
            });
        }

        // Simulate beacon detection
        setTimeout(() => {
            const connectBtns = document.querySelectorAll('#beacon-list .btn');
            connectBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    this.simulateBluetoothConnection();
                });
            });
        }, 100);
    }

    simulateBluetoothConnection() {
        const statusIcon = document.querySelector('.status-icon');
        if (statusIcon) {
            statusIcon.innerHTML = '<i class="fas fa-check-circle"></i>';
            statusIcon.className = 'status-icon connected';
        }
        
        setTimeout(() => {
            this.showSuccessfulAttendance('Connected to classroom beacon!');
        }, 2000);
    }

    setupFaceRecognition() {
        const startBtn = document.getElementById('start-recognition');
        if (startBtn) {
            startBtn.addEventListener('click', () => {
                console.log('Face recognition started');
                this.simulateFaceRecognition();
            });
        }
    }

    simulateFaceRecognition() {
        const statusIndicator = document.getElementById('face-status');
        const placeholder = document.querySelector('.camera-placeholder');
        
        if (statusIndicator && placeholder) {
            statusIndicator.innerHTML = '<i class="fas fa-eye"></i><span>Analyzing...</span>';
            placeholder.innerHTML = `
                <div class="recognition-progress">
                    <i class="fas fa-user-check fa-3x"></i>
                    <p>Recognizing face...</p>
                    <div class="progress-bar">
                        <div class="progress-fill recognition-fill"></div>
                    </div>
                </div>
            `;

            setTimeout(() => {
                this.showSuccessfulAttendance('Face recognized successfully!');
            }, 4000);
        }
    }

    setupManualCheckin() {
        const submitBtn = document.getElementById('submit-manual');
        const codeInput = document.getElementById('session-code');

        if (codeInput) {
            codeInput.addEventListener('input', (e) => {
                e.target.value = e.target.value.replace(/\D/g, '').substring(0, 6);
            });
        }

        if (submitBtn) {
            submitBtn.addEventListener('click', () => {
                const code = codeInput?.value;
                if (code && code.length === 6) {
                    this.simulateManualCheckin(code);
                } else {
                    this.showNotification('Please enter a valid 6-digit session code', 'error');
                }
            });
        }
    }

    simulateManualCheckin(code) {
        // Simulate code verification
        setTimeout(() => {
            this.showSuccessfulAttendance(`Attendance marked with code: ${code}`);
        }, 1500);
    }

    showSuccessfulAttendance(message) {
        const modalBody = document.getElementById('modal-body');
        if (modalBody) {
            modalBody.innerHTML = `
                <div class="success-message">
                    <div class="success-icon">
                        <i class="fas fa-check-circle"></i>
                    </div>
                    <h3>Attendance Marked Successfully!</h3>
                    <p>${message}</p>
                    <div class="attendance-details">
                        <div class="detail-item">
                            <span class="label">Time:</span>
                            <span class="value">${new Date().toLocaleTimeString()}</span>
                        </div>
                        <div class="detail-item">
                            <span class="label">Date:</span>
                            <span class="value">${new Date().toLocaleDateString()}</span>
                        </div>
                        <div class="detail-item">
                            <span class="label">Status:</span>
                            <span class="value status-present">Present</span>
                        </div>
                    </div>
                    <button class="btn btn--primary btn--full-width mt-16" onclick="window.eduSmartApp.hideModal()">Close</button>
                </div>
            `;
        }
    }

    refreshBeacons() {
        const beaconList = document.getElementById('beacon-list');
        if (beaconList) {
            beaconList.innerHTML = '<div class="loading">Scanning for beacons...</div>';
            
            setTimeout(() => {
                beaconList.innerHTML = `
                    <div class="beacon-item">
                        <div class="beacon-info">
                            <h4>Room 201 - CSE Building</h4>
                            <p>Signal: Strong • Distance: 2m</p>
                        </div>
                        <button class="btn btn--primary btn--sm">Connect</button>
                    </div>
                    <div class="beacon-item">
                        <div class="beacon-info">
                            <h4>Room 105 - IT Building</h4>
                            <p>Signal: Weak • Distance: 15m</p>
                        </div>
                        <button class="btn btn--outline btn--sm">Connect</button>
                    </div>
                `;
                
                // Re-attach event listeners to new buttons
                setTimeout(() => {
                    const connectBtns = document.querySelectorAll('#beacon-list .btn');
                    connectBtns.forEach(btn => {
                        btn.addEventListener('click', () => {
                            this.simulateBluetoothConnection();
                        });
                    });
                }, 100);
            }, 2000);
        }
    }

    hideModal() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.add('hidden');
            modal.style.display = 'none';
        });
    }

    toggleNotifications() {
        const panel = document.querySelector('.notifications-panel');
        if (panel) {
            panel.classList.toggle('hidden');
            
            if (panel.classList.contains('hidden')) {
                panel.style.display = 'none';
            } else {
                panel.style.display = 'block';
            }
        }
    }

    hideNotifications() {
        const panel = document.querySelector('.notifications-panel');
        if (panel) {
            panel.classList.add('hidden');
            panel.style.display = 'none';
        }
    }

    generateNotifications() {
        this.notifications = [
            { id: 1, type: 'class', title: 'New Class Session', content: 'Database Management class starts in 15 minutes', time: '5 min ago', unread: true },
            { id: 2, type: 'achievement', title: 'Achievement Unlocked!', content: "You've completed 15 activities this week", time: '2 hours ago', unread: false },
            { id: 3, type: 'reminder', title: 'Attendance Reminder', content: "Don't forget to mark attendance for today's classes", time: '1 day ago', unread: false }
        ];

        this.updateNotificationBadge();
    }

    updateNotificationBadge() {
        const badge = document.querySelector('.notification-badge');
        const unreadCount = this.notifications.filter(n => n.unread).length;
        if (badge) {
            badge.textContent = unreadCount;
            badge.style.display = unreadCount > 0 ? 'flex' : 'none';
        }
    }

    showNotification(message, type = 'info') {
        console.log('Showing notification:', message, type);
        
        // Remove existing toasts
        document.querySelectorAll('.notification-toast').forEach(toast => {
            toast.remove();
        });
        
        const notification = document.createElement('div');
        notification.className = `notification-toast ${type}`;
        notification.innerHTML = `
            <div class="toast-content">
                <i class="fas fa-${this.getNotificationIcon(type)}"></i>
                <span>${message}</span>
            </div>
            <button class="toast-close">&times;</button>
        `;

        document.body.appendChild(notification);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);

        // Manual close
        const closeBtn = notification.querySelector('.toast-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                notification.remove();
            });
        }
    }

    getNotificationIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }

    handleSearch(query) {
        console.log('Searching for:', query);
        if (query.length > 2) {
            this.showSearchResults(query);
        }
    }

    showSearchResults(query) {
        console.log('Showing search results for:', query);
    }

    logout() {
        console.log('Logging out user');
        
        this.currentUser = null;
        this.hideNotifications();
        this.hideModal();
        
        // Clear charts
        Object.values(this.charts).forEach(chart => {
            if (chart && typeof chart.destroy === 'function') {
                try {
                    chart.destroy();
                } catch (error) {
                    console.error('Error destroying chart:', error);
                }
            }
        });
        this.charts = {};
        
        // Hide app and show auth
        const appContainer = document.getElementById('app-container');
        if (appContainer) {
            appContainer.classList.add('hidden');
            appContainer.style.display = 'none';
        }
        this.showAuthScreen();
        
        // Reset auth forms
        document.querySelectorAll('.auth-form').forEach(form => {
            if (form.reset) {
                form.reset();
            }
        });
        this.switchAuthTab('login');

        this.showNotification('Logged out successfully', 'info');
    }
}

// Initialize the application
let eduSmartApp;

// Immediate initialization attempt
function initializeApp() {
    if (!eduSmartApp) {
        try {
            eduSmartApp = new EduSmartApp();
            window.eduSmartApp = eduSmartApp;
            console.log('EduSmart App initialized and made globally available');
        } catch (error) {
            console.error('Failed to initialize EduSmart App:', error);
        }
    }
}

// Multiple initialization strategies
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}

// Fallback initialization
setTimeout(() => {
    if (!eduSmartApp) {
        console.log('Fallback initialization triggered');
        initializeApp();
    }
}, 1000);

// Add comprehensive CSS for dynamic elements
const style = document.createElement('style');
style.textContent = `
    .activity-card {
        background: var(--color-surface);
        border: 1px solid var(--color-card-border);
        border-radius: var(--radius-lg);
        padding: var(--space-20);
        margin-bottom: var(--space-16);
        transition: all var(--duration-fast) var(--ease-standard);
    }

    .activity-card:hover {
        transform: translateY(-2px);
        box-shadow: var(--shadow-md);
    }

    .activity-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: var(--space-12);
    }

    .activity-header h3 {
        margin: 0;
        color: var(--color-text);
    }

    .activity-difficulty {
        padding: var(--space-2) var(--space-8);
        border-radius: var(--radius-full);
        font-size: var(--font-size-xs);
        font-weight: var(--font-weight-bold);
        text-transform: uppercase;
    }

    .activity-difficulty.beginner {
        background: var(--color-bg-3);
        color: var(--color-success);
    }

    .activity-difficulty.intermediate {
        background: var(--color-bg-2);
        color: var(--color-warning);
    }

    .activity-difficulty.advanced {
        background: var(--color-bg-4);
        color: var(--color-error);
    }

    .activity-meta {
        display: flex;
        gap: var(--space-16);
        margin-bottom: var(--space-16);
        font-size: var(--font-size-sm);
        color: var(--color-text-secondary);
    }

    .activity-actions {
        display: flex;
        gap: var(--space-8);
    }

    .category-filters {
        display: flex;
        gap: var(--space-8);
        margin-bottom: var(--space-24);
        flex-wrap: wrap;
    }

    .filter-btn {
        padding: var(--space-8) var(--space-16);
        border: 1px solid var(--color-border);
        background: var(--color-surface);
        color: var(--color-text);
        border-radius: var(--radius-full);
        cursor: pointer;
        transition: all var(--duration-fast) var(--ease-standard);
    }

    .filter-btn:hover, .filter-btn.active {
        background: var(--color-primary);
        color: var(--color-btn-primary-text);
        border-color: var(--color-primary);
    }

    .activities-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
        gap: var(--space-20);
    }

    .progress-dashboard {
        display: grid;
        grid-template-columns: 1fr 2fr;
        gap: var(--space-32);
    }

    .progress-card {
        background: var(--color-surface);
        padding: var(--space-24);
        border-radius: var(--radius-lg);
        text-align: center;
        border: 1px solid var(--color-card-border);
    }

    .circular-progress {
        position: relative;
        width: 120px;
        height: 120px;
        margin: var(--space-16) auto;
    }

    .circular-progress svg {
        width: 100%;
        height: 100%;
    }

    .progress-text {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: var(--font-size-2xl);
        font-weight: var(--font-weight-bold);
        color: var(--color-primary);
    }

    .achievement-list {
        background: var(--color-surface);
        padding: var(--space-24);
        border-radius: var(--radius-lg);
        border: 1px solid var(--color-card-border);
    }

    .achievement-item {
        display: flex;
        align-items: center;
        gap: var(--space-12);
        padding: var(--space-12) 0;
        border-bottom: 1px solid var(--color-card-border-inner);
    }

    .achievement-item:last-child {
        border-bottom: none;
    }

    .achievement-icon {
        font-size: var(--font-size-2xl);
    }

    .achievement-info h4 {
        margin: 0 0 var(--space-4) 0;
        color: var(--color-text);
    }

    .achievement-info p {
        margin: 0;
        color: var(--color-text-secondary);
        font-size: var(--font-size-sm);
    }

    .skills-breakdown {
        background: var(--color-surface);
        padding: var(--space-24);
        border-radius: var(--radius-lg);
        border: 1px solid var(--color-card-border);
    }

    .skill-item {
        display: flex;
        align-items: center;
        gap: var(--space-12);
        margin-bottom: var(--space-16);
    }

    .skill-item span:first-child {
        min-width: 150px;
        font-weight: var(--font-weight-medium);
    }

    .qr-scanner, .bluetooth-connection, .face-recognition, .manual-checkin {
        text-align: center;
    }

    .camera-preview, .camera-feed {
        width: 100%;
        height: 200px;
        background: var(--color-background);
        border: 2px dashed var(--color-border);
        border-radius: var(--radius-base);
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: var(--space-16);
        position: relative;
    }

    .scanner-overlay, .face-overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .scan-area, .face-detection-area {
        width: 150px;
        height: 150px;
        border: 2px solid var(--color-primary);
        border-radius: var(--radius-base);
        background: rgba(31, 184, 205, 0.1);
    }

    .camera-placeholder {
        color: var(--color-text-secondary);
    }

    .camera-placeholder i {
        color: var(--color-primary);
        margin-bottom: var(--space-8);
    }

    .success-message {
        text-align: center;
    }

    .success-icon {
        font-size: 4rem;
        color: var(--color-success);
        margin-bottom: var(--space-16);
    }

    .attendance-details {
        background: var(--color-bg-3);
        padding: var(--space-16);
        border-radius: var(--radius-base);
        margin: var(--space-16) 0;
    }

    .detail-item {
        display: flex;
        justify-content: space-between;
        margin-bottom: var(--space-8);
    }

    .detail-item:last-child {
        margin-bottom: 0;
    }

    .label {
        font-weight: var(--font-weight-medium);
        color: var(--color-text-secondary);
    }

    .value {
        font-weight: var(--font-weight-medium);
        color: var(--color-text);
    }

    .status-present {
        color: var(--color-success) !important;
    }

    .beacon-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: var(--space-16);
        background: var(--color-bg-5);
        border-radius: var(--radius-base);
        margin-bottom: var(--space-12);
    }

    .beacon-info h4 {
        margin: 0 0 var(--space-4) 0;
        color: var(--color-text);
    }

    .beacon-info p {
        margin: 0;
        color: var(--color-text-secondary);
        font-size: var(--font-size-sm);
    }

    .notification-toast {
        position: fixed;
        top: 90px;
        right: var(--space-24);
        background: var(--color-surface);
        border: 1px solid var(--color-border);
        border-radius: var(--radius-base);
        padding: var(--space-16);
        box-shadow: var(--shadow-lg);
        z-index: 1001;
        display: flex;
        align-items: center;
        gap: var(--space-12);
        min-width: 300px;
        animation: slideInRight 0.3s var(--ease-standard);
    }

    .notification-toast.success {
        border-left: 4px solid var(--color-success);
    }

    .notification-toast.error {
        border-left: 4px solid var(--color-error);
    }

    .notification-toast.warning {
        border-left: 4px solid var(--color-warning);
    }

    .notification-toast.info {
        border-left: 4px solid var(--color-info);
    }

    .toast-content {
        display: flex;
        align-items: center;
        gap: var(--space-8);
        flex: 1;
    }

    .toast-close {
        background: none;
        border: none;
        font-size: var(--font-size-lg);
        color: var(--color-text-secondary);
        cursor: pointer;
        padding: var(--space-4);
    }

    .recognition-fill {
        animation: fillProgress 3s ease-out forwards;
    }

    @keyframes fillProgress {
        from { width: 0%; }
        to { width: 100%; }
    }

    @media (max-width: 768px) {
        .progress-dashboard {
            grid-template-columns: 1fr;
        }
        
        .activities-grid {
            grid-template-columns: 1fr;
        }
        
        .category-filters {
            justify-content: center;
        }
    }
`;

document.head.appendChild(style);