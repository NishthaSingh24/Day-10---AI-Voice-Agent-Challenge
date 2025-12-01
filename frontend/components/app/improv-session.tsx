'use client';

import { useVoiceAssistant, useRoomContext } from '@livekit/components-react';
import { motion, AnimatePresence } from 'motion/react';
import { Mic, MicOff, Phone, MessageSquare, X, ChevronRight } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { RoomEvent } from 'livekit-client';

interface ImprovSessionProps {
  onDisconnect: () => void;
  playerName: string;
}

interface TranscriptMessage {
  id: string;
  speaker: 'agent' | 'user';
  text: string;
  timestamp: Date;
}

export function ImprovSession({ onDisconnect, playerName }: ImprovSessionProps) {
  const { state, audioTrack, agentTranscriptions } = useVoiceAssistant();
  const room = useRoomContext();
  const [transcript, setTranscript] = useState<TranscriptMessage[]>([]);
  const [showTranscript, setShowTranscript] = useState(false);
  const transcriptEndRef = useRef<HTMLDivElement>(null);

  const isConnected = state !== 'disconnected' && state !== 'idle';
  const isSpeaking = state === 'speaking';
  const isListening = state === 'listening';

  // Listen for agent transcriptions
  useEffect(() => {
    if (!agentTranscriptions || agentTranscriptions.length === 0) return;
    
    const latestTranscription = agentTranscriptions[agentTranscriptions.length - 1];
    if (latestTranscription && latestTranscription.final) {
      const text = latestTranscription.text.trim();
      if (text) {
        setTranscript(prev => {
          const lastMessage = prev[prev.length - 1];
          if (lastMessage?.text === text && lastMessage?.speaker === 'agent') return prev;
          return [...prev, {
            id: `agent-${Date.now()}-${Math.random()}`,
            speaker: 'agent',
            text,
            timestamp: new Date(),
          }];
        });
      }
    }
  }, [agentTranscriptions]);

  // Listen for user transcriptions
  useEffect(() => {
    if (!room) return;

    const handleTranscriptionReceived = (segments: any[], participant: any) => {
      if (participant && !participant.isAgent) {
        segments.forEach((segment) => {
          if (segment.final && segment.text.trim()) {
            setTranscript(prev => {
              const lastMessage = prev[prev.length - 1];
              if (lastMessage?.text === segment.text.trim() && lastMessage?.speaker === 'user') return prev;
              return [...prev, {
                id: `user-${Date.now()}-${Math.random()}`,
                speaker: 'user',
                text: segment.text.trim(),
                timestamp: new Date(),
              }];
            });
          }
        });
      }
    };

    room.on(RoomEvent.TranscriptionReceived, handleTranscriptionReceived);
    return () => {
      room.off(RoomEvent.TranscriptionReceived, handleTranscriptionReceived);
    };
  }, [room]);

  useEffect(() => {
    if (showTranscript) {
      transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [transcript, showTranscript]);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#0a0a0f]">
      {/* Ambient Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/30 via-[#0a0a0f] to-[#0a0a0f]" />
      
      {/* Animated Glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-[800px] h-[800px] rounded-full bg-gradient-to-r from-violet-600/10 to-indigo-600/10 blur-[120px]"
          animate={{
            opacity: isSpeaking ? 0.6 : 0.2,
            scale: isSpeaking ? 1.1 : 1,
          }}
          transition={{ duration: 1 }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-[800px] h-[800px] rounded-full bg-gradient-to-r from-amber-500/10 to-orange-500/10 blur-[120px]"
          animate={{
            opacity: isListening ? 0.6 : 0.2,
            scale: isListening ? 1.1 : 1,
          }}
          transition={{ duration: 1 }}
        />
      </div>

      <div className="relative h-full flex flex-col items-center justify-center p-6 md:p-12">
        
        {/* Top Bar */}
        <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-start z-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-full px-5 py-2"
          >
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">Contestant</p>
              <p className="text-sm font-bold text-white">{playerName}</p>
            </div>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => setShowTranscript(!showTranscript)}
            className="flex items-center gap-2 bg-white/[0.03] hover:bg-white/[0.08] backdrop-blur-xl border border-white/10 rounded-full px-5 py-2 transition-all group"
          >
            <MessageSquare className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
            <span className="text-sm font-medium text-gray-300 group-hover:text-white">Transcript</span>
          </motion.button>
        </div>

        {/* Main Visualizer Area */}
        <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-4xl">
          
          {/* Status Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
              {isSpeaking ? (
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-violet-300">
                  Host is Speaking...
                </span>
              ) : isListening ? (
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-orange-400">
                  Your Turn!
                </span>
              ) : isConnected ? (
                <span className="text-gray-400">Ready</span>
              ) : (
                <span className="text-gray-500">Connecting...</span>
              )}
            </h2>
            <p className="text-lg text-gray-400 font-light">
              {isSpeaking ? 'Listen closely to the scenario' : 
               isListening ? 'Perform your scene now' : 
               'Waiting for the next cue...'}
            </p>
          </motion.div>

          {/* Central Orb */}
          <div className="relative">
            {/* Outer Rings */}
            <motion.div
              className="absolute inset-0 rounded-full border border-white/10"
              animate={{
                scale: isSpeaking ? [1, 1.2, 1] : 1,
                opacity: isSpeaking ? 0.5 : 0.2,
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.div
              className="absolute inset-[-20px] rounded-full border border-white/5"
              animate={{
                scale: isListening ? [1, 1.1, 1] : 1,
                opacity: isListening ? 0.5 : 0.2,
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />

            {/* Core */}
            <div className="relative w-48 h-48 rounded-full bg-gradient-to-b from-gray-900 to-black border border-white/10 shadow-2xl flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none" />
              
              <motion.div
                animate={{
                  scale: isSpeaking || isListening ? [1, 1.1, 1] : 1,
                }}
                transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <Mic className={`w-16 h-16 transition-colors duration-500 ${
                  isSpeaking ? 'text-indigo-400' : 
                  isListening ? 'text-amber-400' : 
                  'text-gray-600'
                }`} />
              </motion.div>
            </div>
          </div>

          {/* Instructions Card */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-16 bg-white/[0.02] border border-white/[0.05] backdrop-blur-md rounded-2xl p-6 max-w-lg w-full"
          >
            <div className="flex items-start gap-4">
              <div className="p-2 bg-amber-500/10 rounded-lg">
                <ChevronRight className="w-5 h-5 text-amber-500" />
              </div>
              <div>
                <h3 className="text-white font-medium mb-1">How to Play</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Listen to the scenario, then perform your character. Say <span className="text-amber-400 font-medium">"end scene"</span> clearly when you are finished to get feedback.
                </p>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Bottom Controls */}
        <div className="absolute bottom-8 left-0 w-full flex justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onDisconnect}
            className="flex items-center gap-2 px-8 py-4 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 text-rose-400 rounded-full transition-all"
          >
            <Phone className="w-4 h-4" />
            <span className="font-medium">End Session</span>
          </motion.button>
        </div>

        {/* Transcript Sidebar */}
        <AnimatePresence>
          {showTranscript && (
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="absolute top-0 right-0 h-full w-full md:w-[400px] bg-[#0a0a0f]/95 backdrop-blur-2xl border-l border-white/10 z-50 flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between p-6 border-b border-white/5">
                <h3 className="text-lg font-semibold text-white">Transcript</h3>
                <button onClick={() => setShowTranscript(false)} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {transcript.map((msg) => (
                  <div key={msg.id} className={`flex flex-col ${msg.speaker === 'user' ? 'items-end' : 'items-start'}`}>
                    <span className={`text-xs font-medium mb-2 ${msg.speaker === 'user' ? 'text-amber-400' : 'text-indigo-400'}`}>
                      {msg.speaker === 'user' ? playerName : 'Host'}
                    </span>
                    <div className={`max-w-[85%] rounded-2xl p-4 ${
                      msg.speaker === 'user' 
                        ? 'bg-amber-500/10 border border-amber-500/20 text-amber-100' 
                        : 'bg-indigo-500/10 border border-indigo-500/20 text-indigo-100'
                    }`}>
                      <p className="text-sm leading-relaxed">{msg.text}</p>
                    </div>
                  </div>
                ))}
                <div ref={transcriptEndRef} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
