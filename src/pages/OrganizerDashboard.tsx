import { TrendingUp, Users, Calendar, Eye, Plus, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import MetricCard from '@/components/organizer/MetricCard';
import InsightCard from '@/components/organizer/InsightCard';

export default function OrganizerDashboard() {
  const metrics = [
    {
      title: 'Total de Eventos',
      value: '24',
      change: '+12%',
      trend: 'up' as const,
      icon: Calendar,
      color: 'blue' as const,
    },
    {
      title: 'Asistentes Totales',
      value: '1,248',
      change: '+23%',
      trend: 'up' as const,
      icon: Users,
      color: 'purple' as const,
    },
    {
      title: 'Tasa de Asistencia',
      value: '87%',
      change: '+5%',
      trend: 'up' as const,
      icon: TrendingUp,
      color: 'green' as const,
    },
    {
      title: 'Visualizaciones',
      value: '3,421',
      change: '+18%',
      trend: 'up' as const,
      icon: Eye,
      color: 'orange' as const,
    },
  ];

  const insights = [
    {
      title: 'Mejor día para eventos',
      description: 'Los miércoles tienen 34% más asistencia que otros días',
      prediction: 'Programa tu próximo evento un miércoles a las 4:00 PM',
      confidence: 92,
    },
    {
      title: 'Audiencia objetivo',
      description: 'Estudiantes de Ingeniería de Software muestran mayor interés',
      prediction: 'Enfoca tu marketing en carreras de tecnología',
      confidence: 88,
    },
    {
      title: 'Horario óptimo',
      description: 'Eventos entre 4-6 PM tienen mejor asistencia',
      prediction: 'Evita horarios antes de las 2 PM',
      confidence: 85,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-600 px-6 pt-12 pb-8 rounded-b-[2rem] shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
            <p className="text-white/90">Gestiona tus eventos</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-2xl border border-white/30">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-yellow-300" />
              <span className="text-white font-semibold text-sm">Organizador Destacado</span>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="px-6 py-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Métricas Generales</h2>
        <div className="grid grid-cols-2 gap-4">
          {metrics.map((metric, index) => (
            <div
              key={metric.title}
              className="animate-in fade-in slide-in-from-bottom-4 duration-500"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <MetricCard {...metric} />
            </div>
          ))}
        </div>
      </div>

      {/* Insights Section */}
      <div className="px-6 py-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Predicciones e Insights</h2>
        <div className="space-y-4">
          {insights.map((insight, index) => (
            <div
              key={insight.title}
              className="animate-in fade-in slide-in-from-left-4 duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <InsightCard {...insight} />
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-6 py-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Acciones Rápidas</h2>
        <div className="space-y-3">
          <Button className="w-full h-16 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-2xl font-semibold text-lg shadow-lg flex items-center justify-center gap-3">
            <Plus className="w-6 h-6" />
            Crear Nuevo Evento
          </Button>
          <Button variant="outline" className="w-full h-14 rounded-2xl font-semibold border-2">
            Ver Todos los Eventos
          </Button>
        </div>
      </div>

      {/* Floating Action Button */}
      <button className="fixed bottom-24 right-6 w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform duration-200 z-50">
        <Plus className="w-8 h-8" />
      </button>
    </div>
  );
}
