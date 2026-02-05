import { Calendar, Clock, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface TimelineEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: string;
}

interface TimelineEventItemProps {
  event: TimelineEvent;
}

export default function TimelineEventItem({ event }: TimelineEventItemProps) {
  const categoryColors: Record<string, string> = {
    'Académico': 'bg-blue-100 text-blue-700 border-blue-200',
    'Cultural': 'bg-orange-100 text-orange-700 border-orange-200',
    'Tecnología': 'bg-cyan-100 text-cyan-700 border-cyan-200',
    'Deportes': 'bg-green-100 text-green-700 border-green-200',
    'Social': 'bg-pink-100 text-pink-700 border-pink-200',
  };

  return (
    <div className="bg-white rounded-2xl p-5 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-900 mb-2">{event.title}</h3>
          <Badge className={`${categoryColors[event.category] || 'bg-gray-100 text-gray-700'} border px-3 py-1 font-semibold text-xs`}>
            {event.category}
          </Badge>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center text-gray-600">
          <Calendar className="w-4 h-4 mr-2 text-blue-500" />
          <span className="text-sm font-medium">{event.date}</span>
        </div>
        <div className="flex items-center text-gray-600">
          <Clock className="w-4 h-4 mr-2 text-purple-500" />
          <span className="text-sm font-medium">{event.time}</span>
        </div>
        <div className="flex items-center text-gray-600">
          <MapPin className="w-4 h-4 mr-2 text-red-500" />
          <span className="text-sm font-medium">{event.location}</span>
        </div>
      </div>

      <button className="w-full mt-4 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold text-sm hover:shadow-lg transition-all duration-200 hover:scale-105">
        Ver detalles
      </button>
    </div>
  );
}
