// Dashboard and Analytics API calls
async function getDashboardStats() {
    return apiCall('/analytics/stats');
}

async function getRecommendations() {
    return apiCall('/analytics/recommendations');
}

async function getProgressByDomain() {
    return apiCall('/analytics/progress');
}

// Admin API calls
async function getPlatformStats() {
    return apiCall('/admin/platform-stats');
}

async function getAllQuizzes() {
    return apiCall('/admin/quizzes/all');
}

async function publishQuiz(quizId) {
    return apiCall(`/admin/quizzes/${quizId}/publish`, 'PUT');
}

async function getQuizStats(quizId) {
    return apiCall(`/admin/quizzes/${quizId}/stats`);
}

async function deleteQuiz(quizId) {
    return apiCall(`/admin/quizzes/${quizId}`, 'DELETE');
}

// Notifications API calls
async function getNotifications() {
    return apiCall('/notifications');
}

async function markNotificationAsRead(notificationId) {
    return apiCall(`/notifications/${notificationId}/read`, 'PUT');
}

async function markAllNotificationsRead() {
    return apiCall('/notifications/read-all', 'PUT');
}

async function deleteNotification(notificationId) {
    return apiCall(`/notifications/${notificationId}`, 'DELETE');
}

// Badges API calls
async function getAllBadges() {
    return apiCall('/badges');
}

async function getUserBadges() {
    return apiCall('/badges/user/earned');
}

async function awardBadge(badgeId, userId) {
    return apiCall('/badges/award', 'POST', { badgeId, userId });
}

// Public user search
async function searchUsers(query, limit = 10) {
    return apiCall(`/public/search?q=${query}&limit=${limit}`);
}

async function getPublicUserProfile(username) {
    return apiCall(`/public/${username}`);
}
