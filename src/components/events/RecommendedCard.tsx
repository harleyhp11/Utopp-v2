import { Heart, Share2, Calendar, MapPin, Clock, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';

interface RecommendedEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  image: string;
  category: string;
  organizer: string;
  matchPercentage: number;
  matchReason: string;
}

interface RecommendedCardProps {
  event: RecommendedEvent;
}

export default function RecommendedCard({ event }: RecommendedCardProps) {
  const [isSaved, setIsSaved] = useState(false);

  const categoryColors: Record<string, string> = {
    'Académico': 'bg-blue-100 text-blue-700 border-blue-200',
    'Cultural': 'bg-orange-100 text-orange-700 border-orange-200',
    'Tecnología': 'bg-cyan-100 text-cyan-700 border-cyan-200',
    'Deportes': 'bg-green-100 text-green-700 border-green-200',
    'Social': 'bg-pink-100 text-pink-700 border-pink-200',
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg overflow-hidden border-2 border-purple-200 hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] relative">
      {/* Match Badge */}
      <div className="absolute top-4 left-4 z-10">
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
          <Sparkles className="w-4 h-4" />
          <span className="font-bold text-sm">{event.matchPercentage}% Match</span>
        </div>
      </div>

      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

        {/* Action Buttons */}
        <div className="absolute top-4 right-4 flex gap-2">
          <button
            onClick={() => setIsSaved(!isSaved)}
            className={`p-2 rounded-full backdrop-blur-md transition-all duration-200 ${
              isSaved
                ? 'bg-red-500 text-white'
                : 'bg-white/90 text-gray-700 hover:bg-white'
            }`}
          >
            <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
          </button>
          <button className="p-2 bg-white/90 backdrop-blur-md rounded-full hover:bg-white transition-colors">
            <Share2 className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Category Badge */}
        <Badge className={`${categoryColors[event.category] || 'bg-gray-100 text-gray-700'} border px-3 py-1 font-semibold mb-3`}>
          {event.category}
        </Badge>

        <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
          {event.title}
        </h3>

        {/* Match Reason */}
        <div className="bg-purple-50 border border-purple-200 rounded-xl p-3 mb-4">
          <p className="text-sm text-purple-700 font-medium flex items-start gap-2">
            <Sparkles className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <span>{event.matchReason}</span>
          </p>
        </div>

        <div className="space-y-2 mb-4">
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

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <span className="text-sm text-gray-500">Por {event.organizer}</span>
          <button className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold text-sm hover:shadow-lg transition-all duration-200 hover:scale-105">
            Ver más
          </button>
        </div>
      </div>
    </div>
  );
}
