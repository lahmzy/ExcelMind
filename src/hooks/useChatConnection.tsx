import client from '@/lib/apollo-client';
import { useEffect, useRef } from 'react';

export function useChatConnection() {
  const reconnectTimeoutRef = useRef<NodeJS.Timeout>(null);
  const reconnectAttemptsRef = useRef(0);

  useEffect(() => {
    const wsClient = (client.link as any).right?.client;
    
    if (wsClient) {
      wsClient.on('closed', (event: CloseEvent) => {
        console.log('WebSocket closed:', event);
        
        // Implement exponential backoff for reconnection
        const attempt = reconnectAttemptsRef.current;
        const delay = Math.min(1000 * Math.pow(2, attempt), 30000);
        
        reconnectTimeoutRef.current = setTimeout(() => {
          console.log(`Reconnecting... (attempt ${attempt + 1})`);
          wsClient.restart();
          reconnectAttemptsRef.current += 1;
        }, delay);
      });

      wsClient.on('connected', () => {
        console.log('WebSocket reconnected');
        reconnectAttemptsRef.current = 0;
        
        if (reconnectTimeoutRef.current) {
          clearTimeout(reconnectTimeoutRef.current);
        }
      });
    }

    return () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
    };
  }, []);
}