// API Configuration
const API_BASE_URL = 'http://localhost:5000/api';
let authToken = localStorage.getItem('authToken');

// Helper function to make API calls
async function apiCall(endpoint, method = 'GET', data = null) {
    const headers = {
        'Content-Type': 'application/json',
    };

    if (authToken) {
        headers['Authorization'] = `Bearer ${authToken}`;
    }

    const config = {
        method,
        headers,
    };

    if (data) {
        config.body = JSON.stringify(data);
    }

    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || 'API Error');
        }

        return result;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// Auth API calls
async function registerUser(username, email, password, firstName, lastName) {
    return apiCall('/auth/register', 'POST', {
        username,
        email,
        password,
        firstName,
        lastName
    });
}

async function loginUser(email, password) {
    return apiCall('/auth/login', 'POST', {
        email,
        password
    });
}

// Quiz API calls
async function getQuizzes(domain, difficulty, search) {
    let endpoint = '/quizzes';
    const params = new URLSearchParams();
    
    if (domain) params.append('domain', domain);
    if (difficulty) params.append('difficulty', difficulty);
    if (search) params.append('search', search);

    if (params.toString()) {
        endpoint += '?' + params.toString();
    }

    return apiCall(endpoint);
}

async function getQuizById(quizId) {
    return apiCall(`/quizzes/${quizId}`);
}

// Results API calls
async function submitQuizResult(quizId, answers, timeTaken) {
    return apiCall('/results', 'POST', {
        quizId,
        answers,
        timeTaken
    });
}

async function getUserResults() {
    return apiCall('/results/user/history');
}

async function getResultDetails(resultId) {
    return apiCall(`/results/${resultId}`);
}

// User API calls
async function getUserProfile() {
    return apiCall('/users/profile');
}

async function updateUserProfile(userData) {
    return apiCall('/users/profile', 'PUT', userData);
}

async function getLeaderboard(limit = 50) {
    return apiCall(`/users/leaderboard?limit=${limit}`);
}
