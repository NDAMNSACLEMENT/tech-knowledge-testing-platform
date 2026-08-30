// Advanced App Features

// Admin Dashboard Functions
function switchAdminTab(tab) {
    document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    
    document.getElementById('admin' + tab.charAt(0).toUpperCase() + tab.slice(1)).classList.add('active');
    event.target.classList.add('active');
    
    if (tab === 'overview') loadAdminOverview();
    if (tab === 'quizzes') loadAdminQuizzes();
    if (tab === 'users') loadAdminUsers();
    if (tab === 'analytics') loadAdminAnalytics();
}

async function loadAdminOverview() {
    try {
        const stats = await getPlatformStats();
        document.getElementById('adminTotalUsers').textContent = stats.totalUsers;
        document.getElementById('adminTotalQuizzes').textContent = stats.totalQuizzes;
        document.getElementById('adminPublishedQuizzes').textContent = stats.publishedQuizzes;
        document.getElementById('adminTotalAttempts').textContent = stats.totalResults;
    } catch (error) {
        console.error('Error loading admin overview:', error);
    }
}

async function loadAdminQuizzes() {
    try {
        const quizzes = await getAllQuizzes();
        const tbody = document.getElementById('adminQuizzesTable');
        tbody.innerHTML = '';
        
        quizzes.forEach(quiz => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${quiz.title}</td>
                <td>${quiz.domain}</td>
                <td>${quiz.difficulty}</td>
                <td>${quiz.totalQuestions}</td>
                <td>${quiz.isPublished ? 'Published' : 'Draft'}</td>
                <td>
                    <button class="btn" onclick="togglePublish('${quiz._id}')">Toggle</button>
                    <button class="btn" onclick="deleteQuizAdmin('${quiz._id}')">Delete</button>
                </td>
            `;
            tbody.appendChild(row);
        });
    } catch (error) {
        console.error('Error loading admin quizzes:', error);
    }
}

async function loadAdminUsers() {
    try {
        const users = await fetch(`${API_BASE_URL}/admin/platform-stats`).then(r => r.json());
        // Load user list implementation
    } catch (error) {
        console.error('Error loading admin users:', error);
    }
}

async function loadAdminAnalytics() {
    // Chart implementation would go here
    console.log('Analytics dashboard loading...');
}

async function togglePublish(quizId) {
    try {
        await publishQuiz(quizId);
        alert('Quiz publish status updated!');
        loadAdminQuizzes();
    } catch (error) {
        alert('Error updating quiz: ' + error.message);
    }
}

async function deleteQuizAdmin(quizId) {
    if (confirm('Are you sure you want to delete this quiz?')) {
        try {
            await deleteQuiz(quizId);
            alert('Quiz deleted successfully!');
            loadAdminQuizzes();
        } catch (error) {
            alert('Error deleting quiz: ' + error.message);
        }
    }
}

// Analytics Dashboard Functions
async function loadAnalytics() {
    try {
        const stats = await getDashboardStats();
        const progress = await getProgressByDomain();
        const recommendations = await getRecommendations();
        
        document.getElementById('analyticsRank').textContent = '#' + stats.userRank;
        document.getElementById('analyticsCompleted').textContent = stats.totalQuizzesCompleted;
        document.getElementById('analyticsAverage').textContent = stats.averageScore + '%';
        document.getElementById('analyticsTotalScore').textContent = stats.totalScore;
        
        displayProgressByDomain(progress);
        displayRecommendations(recommendations);
    } catch (error) {
        console.error('Error loading analytics:', error);
    }
}

function displayProgressByDomain(progress) {
    const container = document.getElementById('progressByDomain');
    container.innerHTML = '';
    
    Object.entries(progress).forEach(([domain, data]) => {
        const item = document.createElement('div');
        item.className = 'progress-item';
        item.innerHTML = `
            <h4>${domain}</h4>
            <div class="progress-stats">
                <span>Attempts: ${data.totalAttempts}</span>
                <span>Passed: ${data.passed}</span>
                <span>Average: ${data.averageScore}%</span>
            </div>
            <div class="progress-bar-container">
                <div class="progress-bar-fill" style="width: ${data.averageScore}%"></div>
            </div>
        `;
        container.appendChild(item);
    });
}

function displayRecommendations(quizzes) {
    const container = document.getElementById('recommendationsGrid');
    container.innerHTML = '';
    
    if (quizzes.length === 0) {
        container.innerHTML = '<p>No recommendations at this time. Keep practicing!</p>';
        return;
    }
    
    quizzes.forEach(quiz => {
        const card = document.createElement('div');
        card.className = 'recommendation-card';
        card.innerHTML = `
            <h4>${quiz.title}</h4>
            <p><strong>Domain:</strong> ${quiz.domain}</p>
            <p><strong>Difficulty:</strong> ${quiz.difficulty}</p>
            <p>${quiz.description || ''}</p>
            <button class="btn btn-primary" onclick="startQuiz('${quiz._id}')">Start Quiz</button>
        `;
        container.appendChild(card);
    });
}

// Badges Functions
async function loadBadges() {
    try {
        const earned = await getUserBadges();
        const all = await getAllBadges();
        
        displayEarnedBadges(earned);
        displayAllBadges(all, earned.map(b => b.badgeId._id));
    } catch (error) {
        console.error('Error loading badges:', error);
    }
}

function displayEarnedBadges(badges) {
    const container = document.getElementById('badgesGrid');
    container.innerHTML = '';
    
    if (badges.length === 0) {
        container.innerHTML = '<p>No badges earned yet. Keep taking quizzes to earn badges!</p>';
        return;
    }
    
    badges.forEach(item => {
        const badge = item.badgeId;
        const card = document.createElement('div');
        card.className = 'badge-card badge-earned';
        card.innerHTML = `
            <div class="badge-icon">${badge.icon || '🏅'}</div>
            <h4>${badge.name}</h4>
            <p>${badge.description}</p>
            <small>Earned: ${new Date(item.earnedAt).toLocaleDateString()}</small>
        `;
        container.appendChild(card);
    });
}

function displayAllBadges(badges, earnedIds) {
    const container = document.getElementById('allBadgesGrid');
    container.innerHTML = '';
    
    badges.forEach(badge => {
        const isEarned = earnedIds.includes(badge._id);
        const card = document.createElement('div');
        card.className = `badge-card ${isEarned ? 'badge-earned' : 'badge-locked'}`;
        card.innerHTML = `
            <div class="badge-icon">${badge.icon || '🏅'}</div>
            <h4>${badge.name}</h4>
            <p>${badge.description}</p>
            <small>${isEarned ? 'Earned ✓' : 'Locked'}</small>
        `;
        container.appendChild(card);
    });
}

// Notifications Functions
async function loadNotifications() {
    try {
        const notifications = await getNotifications();
        displayNotifications(notifications);
    } catch (error) {
        console.error('Error loading notifications:', error);
    }
}

function displayNotifications(notifications) {
    const container = document.getElementById('notificationsList');
    container.innerHTML = '';
    
    if (notifications.length === 0) {
        container.innerHTML = '<p>No notifications</p>';
        return;
    }
    
    notifications.forEach(notif => {
        const item = document.createElement('div');
        item.className = `notification-item ${notif.isRead ? '' : 'unread'}`;
        item.innerHTML = `
            <div class="notification-header">
                <span class="notification-title">${notif.title}</span>
                <span class="notification-time">${new Date(notif.createdAt).toLocaleDateString()}</span>
            </div>
            <div class="notification-message">${notif.message}</div>
            <div class="notification-actions">
                <button onclick="markNotificationRead('${notif._id}')">Mark as Read</button>
                <button onclick="deleteNotif('${notif._id}')">Delete</button>
            </div>
        `;
        container.appendChild(item);
    });
}

async function markNotificationRead(notifId) {
    try {
        await markNotificationAsRead(notifId);
        loadNotifications();
    } catch (error) {
        console.error('Error marking notification as read:', error);
    }
}

async function deleteNotif(notifId) {
    try {
        await deleteNotification(notifId);
        loadNotifications();
    } catch (error) {
        console.error('Error deleting notification:', error);
    }
}

async function markAllNotificationsRead() {
    try {
        await markAllNotificationsRead();
        loadNotifications();
    } catch (error) {
        console.error('Error marking all as read:', error);
    }
}

// Create Quiz Functions
let questionCount = 0;

function addQuestion() {
    questionCount++;
    const container = document.getElementById('questionsContainer');
    const questionDiv = document.createElement('div');
    questionDiv.className = 'question-item';
    questionDiv.id = 'question-' + questionCount;
    questionDiv.innerHTML = `
        <h4>Question ${questionCount}</h4>
        <div class="form-group">
            <label>Question Text *</label>
            <textarea class="question-text" required></textarea>
        </div>
        <div class="form-group">
            <label>Question Type</label>
            <select class="question-type" onchange="updateQuestionOptions(${questionCount})">
                <option value="multiple-choice">Multiple Choice</option>
                <option value="true-false">True/False</option>
                <option value="fill-blank">Fill in Blank</option>
            </select>
        </div>
        <div class="form-group">
            <label>Difficulty</label>
            <select class="question-difficulty">
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
            </select>
        </div>
        <div class="form-group">
            <label>Points</label>
            <input type="number" class="question-points" value="1" min="1">
        </div>
        <div id="question-options-${questionCount}" class="question-options"></div>
        <div class="form-group">
            <label>Explanation</label>
            <textarea class="question-explanation"></textarea>
        </div>
        <button type="button" class="btn" onclick="removeQuestion(${questionCount})">Remove Question</button>
    `;
    container.appendChild(questionDiv);
    updateQuestionOptions(questionCount);
}

function updateQuestionOptions(questionNum) {
    const type = document.querySelector(`#question-${questionNum} .question-type`).value;
    const optionsDiv = document.getElementById(`question-options-${questionNum}`);
    optionsDiv.innerHTML = '';
    
    if (type === 'multiple-choice') {
        for (let i = 0; i < 4; i++) {
            const optionGroup = document.createElement('div');
            optionGroup.className = 'option-input-group';
            optionGroup.innerHTML = `
                <input type="text" placeholder="Option ${i + 1}" class="option-text" value="">
                <label style="margin-top: 0.5rem;">
                    <input type="radio" name="correct-${questionNum}" value="${i}" class="correct-answer">
                    Correct
                </label>
            `;
            optionsDiv.appendChild(optionGroup);
        }
    } else if (type === 'true-false') {
        const optionGroup = document.createElement('div');
        optionGroup.className = 'option-input-group';
        optionGroup.innerHTML = `
            <label style="margin-right: 2rem;">
                <input type="radio" name="correct-${questionNum}" value="true" class="correct-answer">
                True
            </label>
            <label>
                <input type="radio" name="correct-${questionNum}" value="false" class="correct-answer">
                False
            </label>
        `;
        optionsDiv.appendChild(optionGroup);
    }
}

function removeQuestion(questionNum) {
    document.getElementById('question-' + questionNum).remove();
}

async function handleCreateQuiz(event) {
    event.preventDefault();
    
    try {
        const title = document.getElementById('quizTitle').value;
        const description = document.getElementById('quizDescription').value;
        const domain = document.getElementById('quizDomain').value;
        const difficulty = document.getElementById('quizDifficulty').value;
        const timeLimit = parseInt(document.getElementById('quizTimeLimit').value);
        const passingScore = parseInt(document.getElementById('quizPassingScore').value);
        const tags = document.getElementById('quizTags').value.split(',').map(t => t.trim());
        
        // Collect questions
        const questions = [];
        document.querySelectorAll('.question-item').forEach((item, index) => {
            const questionText = item.querySelector('.question-text').value;
            const questionType = item.querySelector('.question-type').value;
            const difficulty = item.querySelector('.question-difficulty').value;
            const points = parseInt(item.querySelector('.question-points').value);
            const explanation = item.querySelector('.question-explanation').value;
            
            let question = {
                question: questionText,
                questionType,
                difficulty,
                points,
                explanation,
                options: [],
                correctAnswer: null
            };
            
            if (questionType === 'multiple-choice') {
                const options = item.querySelectorAll('.option-text');
                const correctRadios = item.querySelectorAll('.correct-answer');
                options.forEach((opt, i) => {
                    question.options.push(opt.value);
                    if (correctRadios[i].checked) {
                        question.correctAnswer = i;
                    }
                });
            } else if (questionType === 'true-false') {
                question.options = ['True', 'False'];
                const correctRadios = item.querySelectorAll('.correct-answer');
                correctRadios.forEach((radio, i) => {
                    if (radio.checked) {
                        question.correctAnswer = radio.value === 'true';
                    }
                });
            }
            
            questions.push(question);
        });
        
        const quizData = {
            title,
            description,
            domain,
            difficulty,
            timeLimit,
            passingScore,
            questions,
            tags
        };
        
        await fetch(`${API_BASE_URL}/quizzes`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify(quizData)
        });
        
        alert('Quiz created successfully!');
        navigateTo('quizzes');
    } catch (error) {
        alert('Error creating quiz: ' + error.message);
    }
}

// Update app.js to include new navigation
const originalNavigateTo = navigateTo;
navigateTo = function(page) {
    originalNavigateTo(page);
    
    if (page === 'analytics') loadAnalytics();
    if (page === 'badges') loadBadges();
    if (page === 'notifications') loadNotifications();
    if (page === 'admin') loadAdminOverview();
};
