import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

const FloatingChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleChatbot = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={toggleChatbot}
        className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 z-50"
        title={isOpen ? 'Close Chatbot' : 'Open Chatbot'}
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {/* Chatbot Window */}
      {isOpen && (
        <div
          className="
            fixed bottom-20 right-4
            w-[calc(100vw-2rem)]
            max-w-[360px]
            h-[500px]
            bg-white
            border
            shadow-2xl
            rounded-2xl
            overflow-hidden
            z-50
          ">
          <iframe
            src="https://chat-bot-one-chi.vercel.app/"
            title="Chatbot"
            width="100%"
            height="100%"
            className="border-none"
            allow="microphone;"
          />
        
          
        </div>
      )}
    </>
  );
};

export default FloatingChatbot;
