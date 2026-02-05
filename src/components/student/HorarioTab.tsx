import { useState } from 'react';
import { Calendar, Clock } from 'lucide-react';
import { mockTimelineEvents } from '@/data/mockData';
import TimelineEventItem from '@/components/events/TimelineEventItem';

export default function HorarioTab() {
  const [filter, setFilter] = useState<'semana' | 'mes'>('semana');

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-600 px-6 pt-12 pb-8 rounded-b-[2rem] shadow-xl">
        <div className="flex items-center gap-3 mb-2">
          <Calendar className="w-8 h-8 text-white" />
          <h1 className="text-3xl font-bold text-white">Según tus horas libres!</h1>
        </div>
        <p className="text-white/90">Eventos que se ajustan a tu horario</p>
      </div>

      {/* Filter Toggle */}
      <div className="px-6 py-6">
        <div className="inline-flex bg-white rounded-2xl p-1 shadow-md border border-gray-100">
          <button
            onClick={() => setFilter('semana')}
            className={`px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
              filter === 'semana'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            Esta semana
          </button>
          <button
            onClick={() => setFilter('mes')}
            className={`px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
              filter === 'mes'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            Este mes
          </button>
        </div>
      </div>

      {/* Timeline */}
      <div className="px-6 pb-8">
        <div className="space-y-4">
          {mockTimelineEvents.map((event, index) => (
            <div
              key={event.id}
              className="animate-in fade-in slide-in-from-left-4 duration-500"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <TimelineEventItem event={event} />
            </div>
          ))}
        </div>

        {mockTimelineEvents.length === 0 && (
          <div className="text-center py-16">
            <Clock className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No hay eventos en tu horario libre</p>
            <p className="text-gray-400 text-sm mt-2">Revisa más tarde o ajusta tu disponibilidad</p>
          </div>
        )}
      </div>
    </div>
  );
}
