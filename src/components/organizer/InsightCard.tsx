import { Lightbulb, TrendingUp } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface InsightCardProps {
  title: string;
  description: string;
  prediction: string;
  confidence: number;
}

export default function InsightCard({ title, description, prediction, confidence }: InsightCardProps) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300">
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
          <Lightbulb className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
          <p className="text-sm text-gray-600 mb-3">{description}</p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-xl p-4 mb-4">
        <div className="flex items-start gap-2">
          <TrendingUp className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-blue-900 font-medium">{prediction}</p>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600 font-medium">Confianza</span>
          <span className="text-gray-900 font-bold">{confidence}%</span>
        </div>
        <Progress value={confidence} className="h-2" />
      </div>
    </div>
  );
}
