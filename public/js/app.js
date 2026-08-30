// Global State
let currentUser = null;
let currentPage = 'auth';
let currentQuiz = null;
let currentQuestionIndex = 0;
let userAnswers = [];
let quizStartTime = null;
let quizzes = [];

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    authToken = localStorage.getItem('authToken');
    currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (authToken && currentUser) {
        navigateTo('home');
    } else {
        navigateTo('auth');
    }
});

// Navigation
function navigateTo(page) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    
    // Show selected page
    const pageElement = document.getElementById(page + 'Page');
    if (pageElement) {
        pageElement.classList.add('active');
        currentPage = page;
        
        // Load page data
        if (page === 'quizzes') loadQuizzes();
        if (page === 'leaderboard') loadLeaderboard();
        if (page === 'profile') loadProfile();
    }
}

// Auth Functions
function toggleAuthForm() {
    document.getElementById('loginBox').style.display = 
        document.getElementById('loginBox').style.display === 'none' ? 'block' : 'none';
    document.getElementById('registerBox').style.display = 
        document.getElementById('registerBox').style.display === 'none' ? 'block' : 'none';
}

async function handleRegister(event) {
    event.preventDefault();
    
    try {
        const username = document.getElementById('regUsername').value;
        const email = document.getElementById('regEmail').value;
        const password = document.getElementById('regPassword').value;
        const firstName = document.getElementById('regFirstName').value;
        const lastName = document.getElementById('regLastName').value;

        const result = await registerUser(username, email, password, firstName, lastName);
        
        authToken = result.token;
        currentUser = result.user;
        localStorage.setItem('authToken', authToken);
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        navigateTo('home');
    } catch (error) {
        alert('Registration failed: ' + error.message);
    }
}

async function handleLogin(event) {
    event.preventDefault();
    
    try {
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        const result = await loginUser(email, password);
        
        authToken = result.token;
        currentUser = result.user;
        localStorage.setItem('authToken', authToken);
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        navigateTo('home');
    } catch (error) {
        alert('Login failed: ' + error.message);
    }
}

function logout() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('currentUser');
    authToken = null;
    currentUser = null;
    navigateTo('auth');
}

// Quiz Functions
async function loadQuizzes() {
    try {
        const domain = document.getElementById('domainFilter').value;
        const difficulty = document.getElementById('difficultyFilter').value;
        const search = document.getElementById('searchInput').value;

        quizzes = await getQuizzes(domain, difficulty, search);
        displayQuizzes(quizzes);
    } catch (error) {
        console.error('Error loading quizzes:', error);
    }
}

function filterQuizzes() {
    loadQuizzes();
}

function displayQuizzes(quizzesList) {
    const container = document.getElementById('quizzesList');
    container.innerHTML = '';

    quizzesList.forEach(quiz => {
        const card = document.createElement('div');
        card.className = 'quiz-card';
        card.innerHTML = `
            <h3>${quiz.title}</h3>
            <p>${quiz.description}</p>
            <span class="quiz-badge badge-${quiz.domain}">${quiz.domain}</span>
            <span class="quiz-badge badge-${quiz.difficulty}">${quiz.difficulty}</span>
            <p><strong>Questions:</strong> ${quiz.totalQuestions}</p>
            <p><strong>Time Limit:</strong> ${quiz.timeLimit} minutes</p>
            <p><strong>Passing Score:</strong> ${quiz.passingScore}%</p>
            <button class="btn btn-primary" onclick="startQuiz('${quiz._id}')">Start Quiz</button>
        `;
        container.appendChild(card);
    });
}

async function startQuiz(quizId) {
    try {
        currentQuiz = await getQuizById(quizId);
        currentQuestionIndex = 0;
        userAnswers = new Array(currentQuiz.questions.length).fill(null);
        quizStartTime = Date.now();
        
        document.getElementById('quizTitle').textContent = currentQuiz.title;
        displayQuestion();
        navigateTo('quiz');
        startTimer();
    } catch (error) {
        alert('Error loading quiz: ' + error.message);
    }
}

function displayQuestion() {
    const question = currentQuiz.questions[currentQuestionIndex];
    
    document.getElementById('questionCounter').textContent = 
        `Question ${currentQuestionIndex + 1}/${currentQuiz.questions.length}`;
    document.getElementById('questionText').textContent = question.question;
    
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    
    if (question.questionType === 'multiple-choice') {
        question.options.forEach((option, index) => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'option';
            if (userAnswers[currentQuestionIndex] === index) {
                optionDiv.classList.add('selected');
            }
            optionDiv.textContent = option;
            optionDiv.onclick = () => selectAnswer(index);
            optionsContainer.appendChild(optionDiv);
        });
    } else if (question.questionType === 'true-false') {
        ['True', 'False'].forEach((option, index) => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'option';
            if (userAnswers[currentQuestionIndex] === option) {
                optionDiv.classList.add('selected');
            }
            optionDiv.textContent = option;
            optionDiv.onclick = () => selectAnswer(option);
            optionsContainer.appendChild(optionDiv);
        });
    }
    
    updateProgressBar();
}

function selectAnswer(answer) {
    userAnswers[currentQuestionIndex] = answer;
    displayQuestion();
}

function nextQuestion() {
    if (currentQuestionIndex < currentQuiz.questions.length - 1) {
        currentQuestionIndex++;
        displayQuestion();
    }
}

function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        displayQuestion();
    }
}

function updateProgressBar() {
    const progress = ((currentQuestionIndex + 1) / currentQuiz.questions.length) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
}

let timeRemaining = 0;
function startTimer() {
    timeRemaining = currentQuiz.timeLimit * 60;
    const timerInterval = setInterval(() => {
        timeRemaining--;
        
        const minutes = Math.floor(timeRemaining / 60);
        const seconds = timeRemaining % 60;
        document.getElementById('timeCounter').textContent = 
            `Time: ${minutes}:${seconds.toString().padStart(2, '0')}`;
        
        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            submitQuiz();
        }
    }, 1000);
}

async function submitQuiz() {
    try {
        const timeTaken = Math.floor((Date.now() - quizStartTime) / 1000);
        const result = await submitQuizResult(currentQuiz._id, userAnswers, timeTaken);
        
        displayResults(result.result, timeTaken);
        navigateTo('results');
    } catch (error) {
        alert('Error submitting quiz: ' + error.message);
    }
}

function displayResults(result, timeTaken) {
    document.getElementById('finalScore').textContent = result.percentage + '%';
    document.getElementById('pointsEarned').textContent = result.score + '/' + result.maxScore;
    document.getElementById('passStatus').textContent = result.passed ? 'Passed ✓' : 'Failed';
    
    const minutes = Math.floor(timeTaken / 60);
    const seconds = timeTaken % 60;
    document.getElementById('timeTaken').textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    
    const feedbackElement = document.getElementById('resultFeedback');
    if (result.passed) {
        feedbackElement.textContent = result.feedback || 'Excellent work! Keep practicing to improve further!';
        feedbackElement.style.color = '#28a745';
    } else {
        feedbackElement.textContent = result.feedback || 'Don\'t worry! Review the material and try again!';
        feedbackElement.style.color = '#e74c3c';
    }
}

// Leaderboard Functions
async function loadLeaderboard() {
    try {
        const leaderboard = await getLeaderboard();
        const tbody = document.getElementById('leaderboardBody');
        tbody.innerHTML = '';
        
        leaderboard.forEach((user, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${user.username}</td>
                <td>${user.totalScore}</td>
                <td>${user.skillLevel}</td>
            `;
            tbody.appendChild(row);
        });
    } catch (error) {
        console.error('Error loading leaderboard:', error);
    }
}

// Profile Functions
async function loadProfile() {
    try {
        const user = await getUserProfile();
        document.getElementById('profileUsername').value = user.username;
        document.getElementById('profileEmail').value = user.email;
        document.getElementById('profileFirstName').value = user.firstName || '';
        document.getElementById('profileLastName').value = user.lastName || '';
        document.getElementById('profileSkillLevel').value = user.skillLevel || 'beginner';
        document.getElementById('profileBio').value = user.bio || '';
        document.getElementById('quizzesCompleted').textContent = user.completedQuizzes.length;
        document.getElementById('totalScore').textContent = user.totalScore;
    } catch (error) {
        console.error('Error loading profile:', error);
    }
}

async function updateProfile() {
    try {
        const userData = {
            firstName: document.getElementById('profileFirstName').value,
            lastName: document.getElementById('profileLastName').value,
            skillLevel: document.getElementById('profileSkillLevel').value,
            bio: document.getElementById('profileBio').value
        };
        
        await updateUserProfile(userData);
        alert('Profile updated successfully!');
        loadProfile();
    } catch (error) {
        alert('Error updating profile: ' + error.message);
    }
}

function viewDetailedResults() {
    alert('Detailed results view coming soon!');
}
