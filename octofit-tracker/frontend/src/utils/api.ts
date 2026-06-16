// API client for connecting to the backend
// Supports both Codespaces and localhost environments

export const getApiBaseUrl = (): string => {
  // Check if we're in a Codespaces environment
  const codespaceName = process.env.VITE_CODESPACE_NAME;
  
  if (codespaceName) {
    return `https://${codespaceName}-8000.app.github.dev`;
  }
  
  // Fall back to localhost for local development
  return 'http://localhost:8000';
};

export const apiClient = {
  async getUsers() {
    const baseUrl = getApiBaseUrl();
    const response = await fetch(`${baseUrl}/api/users/`);
    if (!response.ok) throw new Error('Failed to fetch users');
    return response.json();
  },

  async getActivities() {
    const baseUrl = getApiBaseUrl();
    const response = await fetch(`${baseUrl}/api/activities/`);
    if (!response.ok) throw new Error('Failed to fetch activities');
    return response.json();
  },

  async getTeams() {
    const baseUrl = getApiBaseUrl();
    const response = await fetch(`${baseUrl}/api/teams/`);
    if (!response.ok) throw new Error('Failed to fetch teams');
    return response.json();
  },

  async getLeaderboard() {
    const baseUrl = getApiBaseUrl();
    const response = await fetch(`${baseUrl}/api/leaderboard/`);
    if (!response.ok) throw new Error('Failed to fetch leaderboard');
    return response.json();
  },

  async getWorkouts() {
    const baseUrl = getApiBaseUrl();
    const response = await fetch(`${baseUrl}/api/workouts/`);
    if (!response.ok) throw new Error('Failed to fetch workouts');
    return response.json();
  },

  async getConfig() {
    const baseUrl = getApiBaseUrl();
    const response = await fetch(`${baseUrl}/api/config`);
    if (!response.ok) throw new Error('Failed to fetch config');
    return response.json();
  },
};
