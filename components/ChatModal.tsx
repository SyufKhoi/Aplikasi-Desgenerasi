
import React, { useState, useRef, useEffect } from 'react';
import { conversations, designers } from '../data/mockData';
import type { Conversation, ChatMessage, Designer } from '../types';

interface ChatModalProps {
    onClose: () => void;
}

const ChatModal: React.FC<ChatModalProps> = ({ onClose }) => {
    const [activeConversationId, setActiveConversationId] = useState<string>(conversations[0]?.designerId || '');
    const [currentMessages, setCurrentMessages] = useState<ChatMessage[]>([]);
    const [newMessage, setNewMessage] = useState('');
    const chatEndRef = useRef<HTMLDivElement>(null);
    
    const activeConversation = conversations.find(c => c.designerId === activeConversationId);
    const activeDesigner = designers.find(d => d.id === activeConversationId);

    useEffect(() => {
        if (activeConversation) {
            setCurrentMessages(activeConversation.messages);
        }
    }, [activeConversationId]);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [currentMessages]);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (newMessage.trim() === '') return;

        const userMessage: ChatMessage = {
            id: Date.now(),
            sender: 'user',
            text: newMessage,
            time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        };

        setCurrentMessages(prev => [...prev, userMessage]);
        setNewMessage('');
    };

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl h-[75vh] flex flex-col">
                <div className="p-4 border-b flex justify-between items-center flex-shrink-0">
                    <h2 className="text-xl font-bold">Pesan</h2>
                    <button onClick={onClose} className="text-brand-muted hover:text-brand-dark text-2xl font-bold">&times;</button>
                </div>
                <div className="flex-grow flex min-h-0">
                    {/* Conversation List */}
                    <div className="w-1/3 border-r border-brand-light overflow-y-auto">
                        {conversations.map(convo => {
                            const designer = designers.find(d => d.id === convo.designerId);
                            const lastMessage = convo.messages[convo.messages.length - 1];
                            if (!designer) return null;
                            
                            return (
                                <button 
                                    key={designer.id} 
                                    onClick={() => setActiveConversationId(designer.id)}
                                    className={`w-full text-left p-4 flex items-center gap-3 transition-colors ${activeConversationId === designer.id ? 'bg-brand-extralight' : 'hover:bg-brand-extralight/50'}`}
                                >
                                    <img src={designer.avatarUrl} alt={designer.name} className="w-12 h-12 rounded-full" />
                                    <div className="flex-grow overflow-hidden">
                                        <div className="flex justify-between items-center">
                                            <h3 className="font-bold text-brand-dark truncate">{designer.name}</h3>
                                            <p className="text-xs text-brand-muted flex-shrink-0">{lastMessage.time}</p>
                                        </div>
                                        <p className="text-sm text-brand-muted truncate">{lastMessage.text}</p>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                    {/* Active Chat */}
                    <div className="w-2/3 flex flex-col">
                        {activeDesigner ? (
                            <>
                                <div className="p-4 border-b flex items-center gap-3 flex-shrink-0 bg-brand-extralight/50">
                                    <img src={activeDesigner.avatarUrl} alt={activeDesigner.name} className="w-10 h-10 rounded-full" />
                                    <div>
                                        <h3 className="font-bold">{activeDesigner.name}</h3>
                                        <p className="text-xs text-brand-muted">{activeDesigner.specialty}</p>
                                    </div>
                                </div>
                                <div className="flex-grow p-4 space-y-4 overflow-y-auto bg-gray-50">
                                    {currentMessages.map(msg => {
                                        const isUser = msg.sender === 'user';
                                        return (
                                            <div key={msg.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                                                <div className={`p-3 rounded-lg max-w-sm ${isUser ? 'bg-brand-dark text-white' : 'bg-brand-light'}`}>
                                                    <p className="whitespace-pre-wrap text-sm">{msg.text}</p>
                                                    <div className="text-xs mt-1 text-right opacity-70">{msg.time}</div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                    <div ref={chatEndRef} />
                                </div>
                                <form onSubmit={handleSendMessage} className="p-2 md:p-4 border-t bg-white flex-shrink-0">
                                    <div className="flex items-center gap-2 bg-brand-extralight rounded-xl p-2">
                                        <textarea 
                                            rows={1}
                                            placeholder="Ketik pesan Anda..." 
                                            value={newMessage} 
                                            onChange={e => setNewMessage(e.target.value)}
                                            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { handleSendMessage(e); e.preventDefault(); } }}
                                            className="w-full py-2 bg-transparent focus:outline-none resize-none max-h-24 text-sm" 
                                        />
                                        <button 
                                            type="submit" 
                                            disabled={!newMessage.trim()}
                                            className={`p-2 rounded-full flex-shrink-0 transition-colors ${newMessage.trim() ? 'bg-brand-dark text-white' : 'bg-brand-light text-brand-muted cursor-not-allowed'}`}
                                        >
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
                                        </button>
                                    </div>
                                </form>
                            </>
                        ) : (
                            <div className="flex-grow flex items-center justify-center text-brand-muted">
                                <p>Pilih percakapan untuk ditampilkan.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChatModal;
