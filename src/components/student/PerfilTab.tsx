import { User, Settings, Heart, Calendar, LogOut, Edit } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';

export default function PerfilTab() {
  const navigate = useNavigate();
  const userProfile = JSON.parse(localStorage.getItem('userProfile') || '{}');

  const interests = [
    { id: 'tech', label: 'Tecnología' },
    { id: 'academic', label: 'Académico' },
    { id: 'cultural', label: 'Cultural' },
    { id: 'entrepreneurship', label: 'Emprendimiento' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header with Profile */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-600 px-6 pt-12 pb-24 rounded-b-[2rem] shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-white">Mi Perfil</h1>
          <button className="p-2 bg-white/20 backdrop-blur-sm rounded-xl hover:bg-white/30 transition-colors">
            <Settings className="w-6 h-6 text-white" />
          </button>
        </div>
      </div>

      {/* Profile Card */}
      <div className="px-6 -mt-16 mb-6">
        <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100">
          <div className="flex items-center gap-4 mb-6">
            <Avatar className="w-20 h-20 border-4 border-white shadow-lg">
              <AvatarImage src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80" />
              <AvatarFallback>VL</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900">Valeria López</h2>
              <p className="text-gray-600">{userProfile.career || 'Ingeniería de Software'}</p>
              <p className="text-sm text-gray-500">Ciclo {userProfile.cycle || '5'}</p>
            </div>
            <button className="p-2 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors">
              <Edit className="w-5 h-5 text-blue-600" />
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 py-4 border-t border-b border-gray-100">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">12</div>
              <div className="text-sm text-gray-500">Eventos</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">8</div>
              <div className="text-sm text-gray-500">Guardados</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">24</div>
              <div className="text-sm text-gray-500">Conexiones</div>
            </div>
          </div>

          {/* Interests */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Mis Intereses</h3>
            <div className="flex flex-wrap gap-2">
              {interests.map((interest) => (
                <Badge key={interest.id} className="bg-blue-100 text-blue-700 border border-blue-200 px-3 py-1">
                  {interest.label}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Menu Options */}
      <div className="px-6 space-y-3">
        <button className="w-full bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-all duration-200 hover:scale-[1.02]">
          <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
            <Heart className="w-6 h-6 text-red-600" />
          </div>
          <div className="flex-1 text-left">
            <h3 className="font-semibold text-gray-900">Eventos Guardados</h3>
            <p className="text-sm text-gray-500">8 eventos</p>
          </div>
        </button>

        <button className="w-full bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-all duration-200 hover:scale-[1.02]">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
            <Calendar className="w-6 h-6 text-blue-600" />
          </div>
          <div className="flex-1 text-left">
            <h3 className="font-semibold text-gray-900">Mis Eventos</h3>
            <p className="text-sm text-gray-500">12 registrados</p>
          </div>
        </button>

        <button 
          onClick={() => navigate('/')}
          className="w-full bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-all duration-200 hover:scale-[1.02]"
        >
          <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
            <LogOut className="w-6 h-6 text-gray-600" />
          </div>
          <div className="flex-1 text-left">
            <h3 className="font-semibold text-gray-900">Cerrar Sesión</h3>
          </div>
        </button>
      </div>
    </div>
  );
}
