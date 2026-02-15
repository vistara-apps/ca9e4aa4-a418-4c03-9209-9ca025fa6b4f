'use client';

import { useState, useEffect } from 'react';
import { Mic, X, Loader2 } from 'lucide-react';

interface VoiceRecorderProps {
  onClose: () => void;
}

export function VoiceRecorder({ onClose }: VoiceRecorderProps) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');

  useEffect(() => {
    // Simulate voice recording
    setIsListening(true);
    const timer = setTimeout(() => {
      setTranscript('बत्ती जलाओ');
      setIsListening(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
      <div className="bg-surface rounded-lg p-8 max-w-md w-full mx-4 border border-border">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-fg">Voice Command</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-bg flex items-center justify-center hover:bg-opacity-80 transition-all duration-200"
          >
            <X className="w-5 h-5 text-fg" />
          </button>
        </div>

        <div className="flex flex-col items-center py-8">
          {isListening ? (
            <>
              <div className="relative mb-6">
                <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center animate-pulse">
                  <Mic className="w-12 h-12 text-white" />
                </div>
                <div className="absolute inset-0 rounded-full border-4 border-primary animate-ping opacity-20"></div>
              </div>
              <p className="text-fg text-lg font-semibold mb-2">Listening...</p>
              <p className="text-fg opacity-60 text-sm">Speak your Hindi command</p>
            </>
          ) : transcript ? (
            <>
              <div className="w-24 h-24 rounded-full bg-success flex items-center justify-center mb-6">
                <Mic className="w-12 h-12 text-white" />
              </div>
              <p className="text-fg text-lg font-semibold mb-2">Command Recognized</p>
              <p className="text-2xl font-bold text-primary mb-4">{transcript}</p>
              <p className="text-fg opacity-60 text-sm mb-6">Turn on the light</p>
              <button className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all duration-200">
                Execute Command
              </button>
            </>
          ) : (
            <>
              <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
              <p className="text-fg opacity-60">Processing...</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
