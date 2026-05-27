// frontend/src/services/websocketService.js
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

class WebSocketService {
  constructor() {
    this.client = null;
    this.connected = false;
    this.subscriptions = new Map();
  }
  
  connect(userId, onMessageReceived) {
    const token = localStorage.getItem('accessToken');
    const wsUrl = process.env.REACT_APP_WS_URL || 'http://localhost:8080/ws';
    
    this.client = new Client({
      webSocketFactory: () => new SockJS(wsUrl),
      connectHeaders: {
        'Authorization': `Bearer ${token}`
      },
      debug: (str) => {
        console.log('WebSocket:', str);
      },
      reconnectDelay: 5000,
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,
    });
    
    this.client.onConnect = () => {
      console.log('WebSocket connected');
      this.connected = true;
      
      // Subscribe to user-specific notifications
      const subscription = this.client.subscribe(`/user/queue/notifications`, (message) => {
        if (onMessageReceived) {
          const notification = JSON.parse(message.body);
          onMessageReceived(notification);
        }
      });
      
      this.subscriptions.set('notifications', subscription);
      
      // Subscribe to general announcements
      const announcementSub = this.client.subscribe(`/topic/announcements`, (message) => {
        if (onMessageReceived) {
          const announcement = JSON.parse(message.body);
          onMessageReceived(announcement);
        }
      });
      
      this.subscriptions.set('announcements', announcementSub);
    };
    
    this.client.onStompError = (frame) => {
      console.error('WebSocket error:', frame);
    };
    
    this.client.activate();
  }
  
  disconnect() {
    if (this.client && this.connected) {
      this.subscriptions.forEach((subscription) => {
        subscription.unsubscribe();
      });
      this.subscriptions.clear();
      this.client.deactivate();
      this.connected = false;
      console.log('WebSocket disconnected');
    }
  }
  
  sendNotification(userId, notification) {
    if (this.client && this.connected) {
      this.client.publish({
        destination: '/app/notification',
        body: JSON.stringify({
          userId,
          ...notification
        })
      });
    }
  }
  
  sendMessage(destination, message) {
    if (this.client && this.connected) {
      this.client.publish({
        destination,
        body: JSON.stringify(message)
      });
    }
  }
}

export default new WebSocketService();