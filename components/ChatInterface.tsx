
import React, { useState, useRef, useEffect } from 'react';
import { PaperClipIcon, MicrophoneIcon, ArrowDownTrayIcon } from './icons';

interface Message {
    id: number;
    sender: 'user' | 'designer';
    text: string;
    time: string;
    status: 'sent' | 'read';
    type?: 'system' | 'download';
}

const initialMessages: Message[] = [
    { id: 1, sender: 'designer', text: 'Halo! Selamat datang di ruang kerja kita. Saya sudah menerima brief Anda dan siap untuk memulai. Silakan beritahu jika ada pertanyaan atau detail tambahan.', time: '10:30', status: 'read' },
];

const Checkmark: React.FC<{status: string}> = ({status}) => (
    <svg className={`w-4 h-4 inline-block ml-1 ${status === 'read' ? 'text-blue-500' : 'text-brand-muted/70'}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6L9 17l-5-5" />
        { status !== 'sent' && <path d="M15 6L4 17l-5-5" transform="translate(5,0)" /> }
    </svg>
)

const ChatInterface: React.FC<{ onProjectComplete: () => void }> = ({ onProjectComplete }) => {
    const [messages, setMessages] = useState<Message[]>(initialMessages);
    const [newMessage, setNewMessage] = useState('');
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const chatEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);
    
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
        }
    }, [newMessage]);

    const handleBotResponse = (userMessage: string) => {
        let botText = "Maaf, saya tidak mengerti. Bisa jelaskan lebih lanjut?";
        const lowerCaseMessage = userMessage.toLowerCase();

        if (lowerCaseMessage.includes('halo') || lowerCaseMessage.includes('hai')) {
            botText = "Halo juga! Ada yang bisa saya bantu terkait proyek ini?";
        } else if (lowerCaseMessage.includes('harga') || lowerCaseMessage.includes('biaya')) {
            botText = "Tentu, detail biaya sudah tertera di tab 'Detail & Pembayaran'. Jika ada pertanyaan spesifik, silakan ditanyakan.";
        } else if (lowerCaseMessage.includes('revisi')) {
            botText = "Untuk revisi, kita bisa diskusikan di sini atau Anda bisa memberikan anotasi langsung di 'Kanvas Revisi'.";
        } else if (lowerCaseMessage.includes('selesai') || lowerCaseMessage.includes('final') || lowerCaseMessage.includes('ok')) {
            botText = "Luar biasa! Senang mendengarnya. Berikut adalah file final untuk proyek Anda. Silakan diunduh.";
             setTimeout(() => {
                const botMessage: Message = {
                    id: Date.now(),
                    sender: 'designer',
                    text: botText,
                    time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
                    status: 'read',
                    type: 'download',
                };
                setMessages(prev => [...prev, botMessage]);
            }, 1000);
            return;
        }

        setTimeout(() => {
            const botMessage: Message = {
                id: Date.now(),
                sender: 'designer',
                text: botText,
                time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
                status: 'read',
            };
            setMessages(prev => [...prev, botMessage]);
        }, 1200);
    }

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (newMessage.trim() === '') return;

        const userMessage: Message = {
            id: Date.now(),
            sender: 'user',
            text: newMessage,
            time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
            status: 'sent'
        };

        setMessages(prev => [...prev, userMessage]);
        handleBotResponse(newMessage);
        setNewMessage('');
    }

    return (
        <div className="flex-grow flex flex-col bg-white min-h-0">
            <div className="flex-grow p-4 md:p-6 space-y-4 overflow-y-auto bg-gray-50">
                {messages.map(msg => {
                    const isUser = msg.sender === 'user';
                    return (
                        <div key={msg.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                            <div className={`p-3 rounded-lg max-w-sm ${isUser ? 'bg-brand-dark text-white' : 'bg-brand-light'}`}>
                                <p className="whitespace-pre-wrap">{msg.text}</p>
                                {msg.type === 'download' && (
                                    <button onClick={onProjectComplete} className="mt-3 w-full flex items-center justify-center gap-2 bg-brand-accent text-white font-semibold px-4 py-2 rounded-lg hover:bg-brand-accent/90">
                                        <ArrowDownTrayIcon className="w-5 h-5"/>
                                        Unduh File Final
                                    </button>
                                )}
                                <div className="text-xs mt-1 text-right opacity-70">
                                    {msg.time}
                                    {isUser && <Checkmark status={msg.status} />}
                                </div>
                            </div>
                        </div>
                    )
                })}
                <div ref={chatEndRef} />
            </div>
            <form onSubmit={handleSendMessage} className="p-2 md:p-4 border-t bg-white">
                <div className="flex items-end gap-2 bg-brand-extralight rounded-xl p-2">
                    <button type="button" className="p-2 text-brand-muted hover:text-brand-dark flex-shrink-0">
                        <PaperClipIcon className="w-6 h-6" />
                    </button>
                    <textarea 
                        ref={textareaRef}
                        rows={1}
                        placeholder="Ketik pesan Anda..." 
                        value={newMessage} 
                        onChange={e => setNewMessage(e.target.value)}
                        onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { handleSendMessage(e); e.preventDefault(); } }}
                        className="w-full py-2 bg-transparent focus:outline-none resize-none max-h-40" 
                    />
                    <button 
                        type="submit" 
                        disabled={!newMessage.trim()}
                        className={`p-2 rounded-full flex-shrink-0 transition-colors ${
                            newMessage.trim() 
                            ? 'bg-brand-dark text-white' 
                            : 'bg-brand-light text-brand-muted cursor-not-allowed'
                        }`}
                    >
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ChatInterface;
