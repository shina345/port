import { NextRequest } from 'next/server';
import { Server } from 'socket.io';
import type { ServerToClientEvents, ClientToServerEvents, Message } from '../../types';

let io: Server<ClientToServerEvents, ServerToClientEvents>;

const messages: Message[] = [];

export async function GET(req: NextRequest) {
  if (!io) {
    // Initialize Socket.io server
    const { createServer } = await import('http');
    const httpServer = createServer();
    
    io = new Server<ClientToServerEvents, ServerToClientEvents>(httpServer, {
      cors: {
        origin: process.env.NODE_ENV === 'production' ? false : '*',
        methods: ['GET', 'POST']
      }
    });

    io.on('connection', (socket) => {
      console.log('User connected:', socket.id);

  socket.on('join', ({ user }: { user: string }) => {
        socket.data.username = user;
        socket.broadcast.emit('userConnected', { user });
      });

  socket.on('message', (data: any) => {
        const message: Message = {
          id: Date.now().toString(),
          text: data.text,
          user: data.user,
          timestamp: new Date(),
          isOwner: data.isOwner
        };
        
        messages.push(message);
        io.emit('message', message);
      });

  socket.on('typing', (data: any) => {
        socket.broadcast.emit('userTyping', data);
      });

      socket.on('disconnect', () => {
        if (socket.data.username) {
          socket.broadcast.emit('userDisconnected', { user: socket.data.username });
        }
        console.log('User disconnected:', socket.id);
      });
    });
  }

  return new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  });
}