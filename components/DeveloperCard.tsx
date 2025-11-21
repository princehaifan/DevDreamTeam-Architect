import React from 'react';
import { Developer, Tag } from '../types';
import { Plus, Check, Users, Building2 } from 'lucide-react';

interface DeveloperCardProps {
  developer: Developer;
  isSelected: boolean;
  onToggle: (dev: Developer) => void;
}

const tagColors: Record<string, string> = {
  [Tag.JavaScript]: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  [Tag.React]: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  [Tag.NextJS]: 'bg-white/10 text-white border-white/20',
  [Tag.CSS]: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
  [Tag.Web3]: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  [Tag.Backend]: 'bg-green-500/10 text-green-400 border-green-500/20',
  [Tag.Founder]: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  [Tag.Educator]: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  [Tag.AI]: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
  [Tag.Design]: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
  [Tag.Performance]: 'bg-red-500/10 text-red-400 border-red-500/20',
};

export const DeveloperCard: React.FC<DeveloperCardProps> = ({ developer, isSelected, onToggle }) => {
  return (
    <div 
      onClick={() => onToggle(developer)}
      className={`group relative overflow-hidden rounded-xl border p-5 transition-all duration-300 cursor-pointer
        ${isSelected 
          ? 'bg-slate-800/80 border-emerald-500/50 shadow-[0_0_20px_rgba(16,185,129,0.2)]' 
          : 'bg-slate-900/50 border-slate-700/50 hover:border-slate-500 hover:bg-slate-800/50 hover:-translate-y-1'
        }
      `}
    >
      {/* Selection Indicator */}
      <div className={`absolute top-3 right-3 transition-all duration-300 ${isSelected ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}>
        <div className="bg-emerald-500 rounded-full p-1">
          <Check className="w-4 h-4 text-white" strokeWidth={3} />
        </div>
      </div>

      <div className="flex items-start gap-4">
        <img 
          src={`https://picsum.photos/seed/${developer.name.replace(/\s/g, '')}/200/200`} 
          alt={developer.name}
          className={`w-16 h-16 rounded-lg object-cover border-2 transition-colors ${isSelected ? 'border-emerald-500' : 'border-slate-600'}`}
        />
        
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-white truncate pr-6">{developer.name}</h3>
          
          <div className="flex items-center gap-3 mt-1 text-xs text-slate-400">
            {developer.company && (
              <div className="flex items-center gap-1">
                <Building2 className="w-3 h-3" />
                <span>{developer.company}</span>
              </div>
            )}
            <div className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              <span>{developer.followers}</span>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-3 text-sm text-slate-300 line-clamp-2 leading-relaxed min-h-[2.5rem]">
        {developer.bio}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {developer.tags.slice(0, 3).map(tag => (
          <span 
            key={tag} 
            className={`text-[10px] uppercase tracking-wider font-medium px-2 py-1 rounded border ${tagColors[tag] || 'bg-slate-700 text-slate-300'}`}
          >
            #{tag}
          </span>
        ))}
        {developer.tags.length > 3 && (
          <span className="text-[10px] px-2 py-1 rounded border bg-slate-800 border-slate-700 text-slate-400">
            +{developer.tags.length - 3}
          </span>
        )}
      </div>

      {!isSelected && (
        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="bg-white/10 hover:bg-white/20 p-1.5 rounded-full backdrop-blur-sm">
            <Plus className="w-4 h-4 text-white" />
          </div>
        </div>
      )}
    </div>
  );
};
