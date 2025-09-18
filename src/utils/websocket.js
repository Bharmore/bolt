import io from 'socket.io-client';
import { CONFIG, SOCKET_EVENTS } from '../config';

class WebSocketService {
  constructor() {
    this.socket = null;
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 5;
    this.reconnectDelay = 1000;
  }

  connect(token) {
    if (this.socket?.connected) {
      return;
    }

    this.socket = io(CONFIG.WEBSOCKET_URL, {
      auth: { token },
      autoConnect: true,
      reconnection: true,
      reconnectionAttempts: this.maxReconnectAttempts,
      reconnectionDelay: this.reconnectDelay,
    });

    this.setupEventListeners();
  }

  setupEventListeners() {
    if (!this.socket) return;

    this.socket.on('connect', () => {
      console.log('Connected to WebSocket');
      this.reconnectAttempts = 0;
    });

    this.socket.on('disconnect', (reason) => {
      console.log('Disconnected from WebSocket:', reason);
    });

    this.socket.on('connect_error', (error) => {
      console.error('WebSocket connection error:', error);
      this.handleReconnect();
    });
  }

  handleReconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      setTimeout(() => {
        console.log(`Reconnection attempt ${this.reconnectAttempts}`);
        this.socket?.connect();
      }, this.reconnectDelay * this.reconnectAttempts);
    }
  }

  // Join match room for real-time updates
  joinMatchRoom(matchId) {
    if (this.socket?.connected) {
      this.socket.emit(SOCKET_EVENTS.JOIN_ROOM, { room: `match_${matchId}` });
    }
  }

  // Leave match room
  leaveMatchRoom(matchId) {
    if (this.socket?.connected) {
      this.socket.emit(SOCKET_EVENTS.LEAVE_ROOM, { room: `match_${matchId}` });
    }
  }

  // Send event update
  sendEventUpdate(eventData) {
    if (this.socket?.connected) {
      this.socket.emit(SOCKET_EVENTS.EVENT_UPDATE, eventData);
    }
  }

  // Send score update
  sendScoreUpdate(scoreData) {
    if (this.socket?.connected) {
      this.socket.emit(SOCKET_EVENTS.SCORE_UPDATE, scoreData);
    }
  }

  // Subscribe to events
  onMatchUpdate(callback) {
    if (this.socket) {
      this.socket.on(SOCKET_EVENTS.MATCH_UPDATE, callback);
    }
  }

  onEventUpdate(callback) {
    if (this.socket) {
      this.socket.on(SOCKET_EVENTS.EVENT_UPDATE, callback);
    }
  }

  onScoreUpdate(callback) {
    if (this.socket) {
      this.socket.on(SOCKET_EVENTS.SCORE_UPDATE, callback);
    }
  }

  // Unsubscribe from events
  off(event, callback) {
    if (this.socket) {
      this.socket.off(event, callback);
    }
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }
}

export const websocketService = new WebSocketService();