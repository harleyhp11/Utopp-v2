import { useState } from 'react';
import { Home, Briefcase, Users, User } from 'lucide-react';
import InicioTab from '@/components/student/InicioTab';
import MisOportunidades from '@/components/organizer/MisOportunidades';
import ComunidadTab from '@/components/student/ComunidadTab';
import PerfilTab from '@/components/student/PerfilTab';

type Tab = 'inicio' | 'oportunidades' | 'comunidad' | 'perfil';

export default function StudentHomePage() {
  const [activeTab, setActiveTab] = useState<Tab>('inicio');

  const tabs = [
    { id: 'inicio' as Tab, label: 'Inicio', icon: Home },
    { id: 'oportunidades' as Tab, label: 'Mis Oportunidades', icon: Briefcase },
    { id: 'comunidad' as Tab, label: 'Comunidad', icon: Users },
    { id: 'perfil' as Tab, label: 'Perfil', icon: User },
  ];

  return (
    <div className="h-screen flex flex-col bg-[#0D1117]">
      {/* Content Area */}
      <div className="flex-1 overflow-y-auto pb-20">
        {activeTab === 'inicio' && <InicioTab />}
        {activeTab === 'oportunidades' && <MisOportunidades />}
        {activeTab === 'comunidad' && <ComunidadTab />}
        {activeTab === 'perfil' && <PerfilTab />}
      </div>

      {/* Bottom Navigation - Dark Premium Style */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#0D1117]/95 backdrop-blur-lg border-t border-white/10">
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="flex items-center justify-around">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center justify-center px-3 py-2 rounded-2xl transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/30 scale-105'
                      : 'text-white/50 hover:text-white/80 hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {isActive && (
                    <span className="text-[10px] font-medium mt-1 max-w-[60px] truncate">
                      {tab.id === 'oportunidades' ? 'Oportunidades' : tab.label}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
