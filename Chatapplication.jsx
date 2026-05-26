import React, { useState } from 'react';

export default function Chatapplication() {

     const [message, setMessage] = useState("");
     const [messages, setMessages] = useState([]);

     const handleSendMessage = () => {
        if (message.trim() === "")return;

        setMessages(prev => [...prev, message]);
        setMessage("");
     };

  return (
    <div>
         <div className='maindata'>

               <div className='head1'>
                 <h2> Chat Container </h2> 
               </div>

               <div className='head2'>
                  <span>&#128102;</span>
                  <h3>Thippesh R</h3>
                  <span>&#128222;</span>
                  <span>&#127909;</span>
                  <span>&#128247;</span>     
               </div>

                <div className='chatcont'>    
                    {messages.map((msg, index) => (
                        <div key={index} className='message'>
                            {msg}
                        </div>
                    ))}
                </div>
                <hr />

               <div className='input1'>
                 <input 
                 type="text"
                 placeholder='Enter your Message'
                 value={message}
                 onChange={(e) => setMessage(e.target.value)}
                  />
                  <button onClick={handleSendMessage}>SEND </button>
               </div>


         </div>
    </div>
  )
}
