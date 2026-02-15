'use client';

import { useEffect, useState } from 'react';
import { sdk } from '@farcaster/miniapp-sdk';
import { Mic, TrendingUp, Zap, Users, ChevronRight, Play } from 'lucide-react';
import { CommandCard } from './components/CommandCard';
import { RoutineCard } from './components/RoutineCard';
import { VoiceRecorder } from './components/VoiceRecorder';
import { ConnectWalletButton } from './components/ConnectWalletButton';

interface Command {
  id: string;
  hindiText: string;
  englishText: string;
  deviceType: string;
  upvotes: number;
  verified: boolean;
}

interface Routine {
  id: string;
  name: string;
  description: string;
  commandCount: number;
  upvotes: number;
}

export default function Home() {
  const [isReady, setIsReady] = useState(false);
  const [activeTab, setActiveTab] = useState<'commands' | 'routines'>('commands');
  const [isRecording, setIsRecording] = useState(false);

  useEffect(() => {
    // CRITICAL: Call sdk.actions.ready() to prevent infinite loading
    sdk.actions.ready();
    setIsReady(true);
  }, []);

  // Sample data - in production, fetch from API
  const trendingCommands: Command[] = [
    {
      id: '1',
      hindiText: 'बत्ती जलाओ',
      englishText: 'Turn on the light',
      deviceType: 'Smart Light',
      upvotes: 142,
      verified: true,
    },
    {
      id: '2',
      hindiText: 'पंखा चालू करो',
      englishText: 'Turn on the fan',
      deviceType: 'Smart Fan',
      upvotes: 98,
      verified: true,
    },
    {
      id: '3',
      hindiText: 'तापमान बढ़ाओ',
      englishText: 'Increase temperature',
      deviceType: 'Thermostat',
      upvotes: 76,
      verified: true,
    },
  ];

  const popularRoutines: Routine[] = [
    {
      id: '1',
      name: 'सुबह की रस्म',
      description: 'Morning routine with lights and music',
      commandCount: 5,
      upvotes: 234,
    },
    {
      id: '2',
      name: 'रात की तैयारी',
      description: 'Evening wind-down routine',
      commandCount: 4,
      upvotes: 187,
    },
  ];

  if (!isReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg">
        <div className="animate-pulse text-fg">Loading VoiceVerse...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-bg pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface border-b border-border backdrop-blur-lg bg-opacity-90">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <Mic className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-fg">VoiceVerse</h1>
                <p className="text-xs text-fg opacity-60">Hindi Voice Commands</p>
              </div>
            </div>
            <ConnectWalletButton />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-gradient-to-br from-primary to-accent rounded-lg p-8 text-white">
          <h2 className="text-3xl font-bold mb-3">
            Control Your World<br />with Your Voice
          </h2>
          <p className="text-white opacity-90 mb-6 max-w-md">
            Discover, share, and execute Hindi voice commands for your smart devices on Base
          </p>
          <button
            onClick={() => setIsRecording(true)}
            className="bg-white text-primary px-6 py-3 rounded-lg font-semibold flex items-center gap-2 hover:bg-opacity-90 transition-all duration-200"
          >
            <Mic className="w-5 h-5" />
            Try Voice Command
          </button>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-6xl mx-auto px-4 py-6">
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-surface rounded-lg p-4 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-5 h-5 text-accent" />
              <span className="text-sm text-fg opacity-60">Commands</span>
            </div>
            <p className="text-2xl font-bold text-fg">1,247</p>
          </div>
          <div className="bg-surface rounded-lg p-4 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-5 h-5 text-success" />
              <span className="text-sm text-fg opacity-60">Users</span>
            </div>
            <p className="text-2xl font-bold text-fg">8,432</p>
          </div>
          <div className="bg-surface rounded-lg p-4 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Play className="w-5 h-5 text-primary" />
              <span className="text-sm text-fg opacity-60">Routines</span>
            </div>
            <p className="text-2xl font-bold text-fg">342</p>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex gap-2 bg-surface rounded-lg p-1 border border-border">
          <button
            onClick={() => setActiveTab('commands')}
            className={`flex-1 py-3 px-4 rounded-md font-semibold transition-all duration-200 ${
              activeTab === 'commands'
                ? 'bg-primary text-white'
                : 'text-fg opacity-60 hover:opacity-100'
            }`}
          >
            Trusted Commands
          </button>
          <button
            onClick={() => setActiveTab('routines')}
            className={`flex-1 py-3 px-4 rounded-md font-semibold transition-all duration-200 ${
              activeTab === 'routines'
                ? 'bg-primary text-white'
                : 'text-fg opacity-60 hover:opacity-100'
            }`}
          >
            Popular Routines
          </button>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-6xl mx-auto px-4 pb-8">
        {activeTab === 'commands' ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-fg flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-accent" />
                Trending Commands
              </h3>
              <button className="text-primary text-sm font-semibold flex items-center gap-1">
                View All
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            {trendingCommands.map((command) => (
              <CommandCard key={command.id} command={command} />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-fg flex items-center gap-2">
                <Play className="w-5 h-5 text-primary" />
                Popular Routines
              </h3>
              <button className="text-primary text-sm font-semibold flex items-center gap-1">
                Create New
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            {popularRoutines.map((routine) => (
              <RoutineCard key={routine.id} routine={routine} />
            ))}
          </div>
        )}
      </section>

      {/* Voice Recorder Modal */}
      {isRecording && (
        <VoiceRecorder onClose={() => setIsRecording(false)} />
      )}

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-border backdrop-blur-lg bg-opacity-90">
        <div className="max-w-6xl mx-auto px-4 py-3">
          <div className="flex items-center justify-around">
            <button className="flex flex-col items-center gap-1 text-primary">
              <Mic className="w-6 h-6" />
              <span className="text-xs font-medium">Commands</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-fg opacity-60">
              <Play className="w-6 h-6" />
              <span className="text-xs font-medium">Routines</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-fg opacity-60">
              <Users className="w-6 h-6" />
              <span className="text-xs font-medium">Community</span>
            </button>
          </div>
        </div>
      </nav>
    </main>
  );
}
