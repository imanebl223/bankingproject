// Centralisation des appels API pour l'application bancaire
// src/app/api/api.ts

const API_BASE = '';

export const api = {
  // Authentification
  signup: (data: any) => fetch(`${API_BASE}/auth/signup`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }),
  login: (data: any) => fetch(`${API_BASE}/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }),

  // Comptes bancaires
  createAccount: (data: any) => fetch(`${API_BASE}/api/accounts/create`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }),
  getMyAccounts: () => fetch(`${API_BASE}/api/accounts/me`),
  getAccountById: (accountId: string) => fetch(`${API_BASE}/api/accounts/${accountId}`),

  // Cartes bancaires
  requestCard: (data: any) => fetch(`${API_BASE}/api/cards/request`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }),
  getCardsByClient: (clientId: string) => fetch(`${API_BASE}/api/cards/client/${clientId}`),
  declareCardLoss: (data: any) => fetch(`${API_BASE}/api/cards/loss`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }),

  // Transactions
  withdraw: (data: any) => fetch(`${API_BASE}/api/transactions/withdraw`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }),
  deposit: (data: any) => fetch(`${API_BASE}/api/transactions/deposit`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }),
  transfer: (data: any) => fetch(`${API_BASE}/api/transactions/transfer`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }),

  // Crédit & Scoring
  creditPredict: (data: any) => fetch(`${API_BASE}/api/credit/predict`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }),
  creditHealth: () => fetch(`${API_BASE}/api/credit/health`),

  // Utilisateurs
  updateUser: (data: any) => fetch(`${API_BASE}/api/users/update`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }),
  completeProfile: (data: any) => fetch(`${API_BASE}/api/users/complete-profile`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }),

  // Chatbot
  getChatbotQuestions: () => fetch(`${API_BASE}/api/chatbot/questions`),
  askChatbot: (question: string, lang: string) => fetch(`${API_BASE}/api/chatbot/ask?question=${encodeURIComponent(question)}&lang=${lang}`),
    // Administration
    // Comptes
    adminListAccounts: () => fetch(`${API_BASE}/admin/accounts`),
    adminGetAccount: (accountId: string) => fetch(`${API_BASE}/admin/accounts/${accountId}`),
    adminUpdateAccount: (accountId: string, data: any) => fetch(`${API_BASE}/admin/accounts/${accountId}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }),
    adminDeleteAccount: (accountId: string) => fetch(`${API_BASE}/admin/accounts/${accountId}`, { method: 'DELETE' }),

    // Utilisateurs
    adminListUsers: () => fetch(`${API_BASE}/admin/users`),
    adminGetUser: (id: string) => fetch(`${API_BASE}/admin/users/${id}`),
    adminPromoteUser: (id: string) => fetch(`${API_BASE}/admin/users/${id}/promote`, { method: 'PUT' }),
    adminDemoteUser: (id: string) => fetch(`${API_BASE}/admin/users/${id}/demote`, { method: 'PUT' }),
    adminDeleteUser: (id: string) => fetch(`${API_BASE}/admin/users/${id}`, { method: 'DELETE' }),
};

export default api;