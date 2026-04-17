const axios = require('axios');

function setupSocket(io) {
  io.on('connection', (socket) => {
    console.log('New client connected');

    socket.on('chatMessage', async (data) => {
      try {
        // Forward to AI service
        const aiResponse = await axios.post(`${process.env.AI_SERVICE_URL}/chat`, {
          message: data.message,
          context: data.context
        });
        
        socket.emit('aiResponse', {
          message: aiResponse.data.response
        });
      } catch (err) {
        socket.emit('error', { message: 'AI service unavailable' });
      }
    });

    socket.on('disconnect', () => {
      console.log('Client disconnected');
    });
  });
}

module.exports = { setupSocket };
