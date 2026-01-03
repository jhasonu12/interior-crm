// Very small mock API used by the CRM during development.
// Usage: import api from '../utils/mockApi'; await api.post('/admin/adminLogin', { email, password })

const dummyUsers = [
  { email: 'sonu@talkndheal.com', password: '12345', username: 'Sonu' },
  { email: 'user2@example.com', password: 'password456', username: 'User Two' },
];

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

export default {
  post: async (url, payload) => {
    await delay(500);
    if (url === '/admin/adminLogin') {
      const found = dummyUsers.find(
        (u) => u.email === payload.email && u.password === payload.password
      );
      if (found) {
        return {
          data: {
            Result: {
              accessToken: 'fake-jwt-token',
              crmUser: { username: found.username },
              email: found.email,
            },
          },
        };
      }
      const err = new Error('Invalid credentials');
      err.status = 401;
      throw err;
    }

    // default: echo
    return { data: { Result: payload } };
  },
};
