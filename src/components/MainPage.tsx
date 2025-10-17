import React, { useState, useEffect, useRef } from 'react';
import ChatForm from './Chatform';

const MainPage: React.FC = () => {
  const [username, setUsername] = useState<string>(''); // Nombre de usuario ingresado
  const [confirmedUsername, setConfirmedUsername] = useState<string>(''); // Nombre confirmado
  const [messages, setMessages] = useState<{ from: string; content: string }[]>([]);
  const [activeUsers, setActiveUsers] = useState<string[]>([]);
  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    socketRef.current = new WebSocket('https://localhost:7254/ws/connect');

    socketRef.current.onopen = () => {
      console.log("Conexión WebSocket establecida");
    };

    socketRef.current.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        
        // Verificar si el mensaje recibido tiene el formato correcto
        if (data.type === 'activeUsers') {
          setActiveUsers(data.users);
        } else if (data.from && data.content) {
          // Solo añadir el mensaje si contiene "from" y "content"
          setMessages((prevMessages) => [...prevMessages, { from: data.from, content: data.content }]);
        }
      } catch (error) {
        console.error('Error al procesar el mensaje:', error);
      }
    };

    socketRef.current.onerror = (error) => {
      console.error("WebSocket error:", error);
    };

    socketRef.current.onclose = (event) => {
      console.log("Conexión WebSocket cerrada", event);
    };

    return () => {
      socketRef.current?.close();
    };
  }, []);

  const sendMessage = (message: string) => {
    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN && confirmedUsername) {
      const messageData = { from: confirmedUsername, content: message };
      // Enviar mensaje al servidor
      socketRef.current.send(JSON.stringify(messageData));
    } else {
      console.error("WebSocket no está conectado o nombre de usuario no confirmado");
    }
  };

  const confirmUsername = () => {
    if (username.trim()) {
      setConfirmedUsername(username);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
      <ChatForm
        username={username}
        confirmedUsername={confirmedUsername}
        setUsername={setUsername}
        sendMessage={sendMessage}
        messages={messages}
        confirmUsername={confirmUsername}
      />
      <div style={{ width: '30%', border: '1px solid gray', padding: '10px' }}>
        <h3>Usuarios Activos:</h3>
        <ul>
          {activeUsers.map((user, index) => (
            <li key={index}>{user === confirmedUsername ? `${user} (tú)` : user}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default MainPage;
