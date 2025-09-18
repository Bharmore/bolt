export const CONFIG = {
  API_BASE_URL: 'https://goku-7pfk.onrender.com',
  WEBSOCKET_URL: 'wss://myapi.example.com',
  CLERK_PUBLISHABLE_KEY: 'pk_test_b3V0Z29pbmctY293YmlyZC0xNy5jbGVyay5hY2NvdW50cy5kZXYk', // Replace with actual key
};

export const API_ENDPOINTS = {
  MATCHES: '/api/matches',
  PLAYERS: '/api/players',
  TEAMS: '/api/teams',
  COMPETITIONS: '/api/competitions',
  EVENTS: '/api/events',
  DASHBOARD_STATS: '/api/dashboard/stats',
};

export const SOCKET_EVENTS = {
  MATCH_UPDATE: 'match_update',
  EVENT_UPDATE: 'event_update',
  SCORE_UPDATE: 'score_update',
  JOIN_ROOM: 'join_room',
  LEAVE_ROOM: 'leave_room',
};