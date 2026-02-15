'use client';

import { ThumbsUp, CheckCircle, Play } from 'lucide-react';

interface Command {
  id: string;
  hindiText: string;
  englishText: string;
  deviceType: string;
  upvotes: number;
  verified: boolean;
}

interface CommandCardProps {
  command: Command;
}

export function CommandCard({ command }: CommandCardProps) {
  return (
    <div className="bg-surface rounded-lg p-4 border border-border hover:border-primary transition-all duration-200">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="text-lg font-bold text-fg">{command.hindiText}</h4>
            {command.verified && (
              <CheckCircle className="w-5 h-5 text-success" />
            )}
          </div>
          <p className="text-sm text-fg opacity-60 mb-2">{command.englishText}</p>
          <span className="inline-block px-3 py-1 bg-primary bg-opacity-10 text-primary text-xs font-semibold rounded-full">
            {command.deviceType}
          </span>
        </div>
        <button className="w-10 h-10 rounded-lg bg-primary bg-opacity-10 flex items-center justify-center hover:bg-opacity-20 transition-all duration-200">
          <Play className="w-5 h-5 text-primary" />
        </button>
      </div>
      <div className="flex items-center justify-between pt-3 border-t border-border">
        <button className="flex items-center gap-2 text-fg opacity-60 hover:opacity-100 transition-all duration-200">
          <ThumbsUp className="w-4 h-4" />
          <span className="text-sm font-semibold">{command.upvotes}</span>
        </button>
        <button className="text-primary text-sm font-semibold hover:underline">
          Save Command
        </button>
      </div>
    </div>
  );
}
