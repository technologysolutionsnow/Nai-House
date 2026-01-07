
import React from 'react';
import { Neighborhood } from '../types';
import { MapPin, Shield, Clock, TrendingUp } from 'lucide-react';

interface Props {
  neighborhood: Neighborhood;
}

const NeighborhoodCard: React.FC<Props> = ({ neighborhood }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="h-40 bg-gradient-to-br from-emerald-500 to-teal-600 p-6 flex items-end">
        <h3 className="text-2xl font-bold text-white">{neighborhood.name}</h3>
      </div>
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between text-sm text-slate-600">
          <div className="flex items-center gap-1.5">
            <TrendingUp size={16} className="text-emerald-600" />
            <span className="font-semibold">Avg. Rent: KES {neighborhood.avgRent.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Shield size={16} className="text-blue-600" />
            <span>Safety: {neighborhood.safetyScore}/10</span>
          </div>
        </div>
        
        <div className="flex items-center gap-1.5 text-sm text-slate-500">
          <Clock size={16} />
          <span>{neighborhood.commuteToCBD} to CBD</span>
        </div>

        <p className="text-slate-600 text-sm leading-relaxed">
          {neighborhood.description}
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          {neighborhood.vibes.map((vibe, i) => (
            <span key={i} className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium">
              #{vibe}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NeighborhoodCard;
