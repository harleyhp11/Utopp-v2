import { useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import EventCard from '@/components/events/EventCard';
import RecommendedCard from '@/components/events/RecommendedCard';
import { mockEvents, mockRecommendedEvents } from '@/data/mockData';

export default function InicioTab() {
  const [filter, setFilter] = useState<'todos' | 'recomendados'>('recomendados');
  const [searchQuery, setSearchQuery] = useState('');

  const events = filter === 'todos' ? mockEvents : mockRecommendedEvents;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-600 px-6 pt-12 pb-8 rounded-b-[2rem] shadow-xl">
        <h1 className="text-3xl font-bold text-white mb-2">¡Te puede interesar!</h1>
        <p className="text-white/90 mb-6">Descubre eventos perfectos para ti</p>
        
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            type="text"
            placeholder="Buscar eventos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-14 pl-12 pr-14 rounded-2xl border-0 shadow-lg bg-white"
          />
          <button className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors">
            <SlidersHorizontal className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Filter Toggle */}
      <div className="px-6 py-6">
        <div className="inline-flex bg-white rounded-2xl p-1 shadow-md border border-gray-100">
          <button
            onClick={() => setFilter('recomendados')}
            className={`px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
              filter === 'recomendados'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            Recomendados
          </button>
          <button
            onClick={() => setFilter('todos')}
            className={`px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
              filter === 'todos'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            Todos
          </button>
        </div>
      </div>

      {/* Events List */}
      <div className="px-6 pb-8 space-y-6">
        {filter === 'recomendados' ? (
          <>
            {mockRecommendedEvents.map((event, index) => (
              <div
                key={event.id}
                className="animate-in fade-in slide-in-from-bottom-4 duration-500"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <RecommendedCard event={event} />
              </div>
            ))}
          </>
        ) : (
          <>
            {mockEvents.map((event, index) => (
              <div
                key={event.id}
                className="animate-in fade-in slide-in-from-bottom-4 duration-500"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <EventCard event={event} />
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
