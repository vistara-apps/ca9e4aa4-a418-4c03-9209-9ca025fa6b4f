'use client';

import { ThumbsUp, Layers, Play } from 'lucide-react';

interface Routine {
  id: string;
  name: string;
  description: string;
  commandCount: number;
  upvotes: number;
}

interface RoutineCardProps {
  routine: Routine;
}

export function RoutineCard({ routine }: RoutineCardProps) {
  return (
    <div className="bg-surface rounded-lg p-4 border border-border hover:border-primary transition-all duration-200">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h4 className="text-lg font-bold text-fg mb-1">{routine.name}</h4>
          <p className="text-sm text-fg opacity-60 mb-3">{routine.description}</p>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-accent bg-opacity-10 text-accent text-xs font-semibold rounded-full">
              <Layers className="w-3 h-3" />
              {routine.commandCount} commands
            </span>
          </div>
        </div>
        <button className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center hover:bg-opacity-90 transition-all duration-200">
          <Play className="w-5 h-5 text-white" />
        </button>
      </div>
      <div className="flex items-center justify-between pt-3 border-t border-border">
        <button className="flex items-center gap-2 text-fg opacity-60 hover:opacity-100 transition-all duration-200">
          <ThumbsUp className="w-4 h-4" />
          <span className="text-sm font-semibold">{routine.upvotes}</span>
        </button>
        <button className="text-primary text-sm font-semibold hover:underline">
          Fork Routine
        </button>
      </div>
    </div>
  );
}
