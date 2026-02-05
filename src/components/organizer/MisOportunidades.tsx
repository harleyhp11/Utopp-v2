import { useState } from 'react';
import { Plus, MoreVertical, Eye, MousePointer, Link2, Pencil, ExternalLink, ChevronLeft, Upload, X, Calendar, Clock, CheckCircle2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Opportunity {
  id: string;
  title: string;
  type: 'competencia' | 'conferencia' | 'voluntariado' | 'taller' | 'convocatoria';
  status: 'active' | 'closed';
  image: string;
  closeDate: string;
  views: number;
  clicks: number;
  participants: number;
}

const mockOpportunities: Opportunity[] = [
  {
    id: '1',
    title: 'Hackathon de Inteligencia Artificial 2024',
    type: 'competencia',
    status: 'active',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80',
    closeDate: '15 de Julio, 2024',
    views: 324,
    clicks: 87,
    participants: 42
  },
  {
    id: '2',
    title: 'Conferencia: El Futuro de la Energía Renovable',
    type: 'conferencia',
    status: 'active',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80',
    closeDate: '20 de Julio, 2024',
    views: 189,
    clicks: 56,
    participants: 28
  },
  {
    id: '3',
    title: 'Voluntariado: Educación Digital para Comunidades',
    type: 'voluntariado',
    status: 'active',
    image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&q=80',
    closeDate: '30 de Julio, 2024',
    views: 245,
    clicks: 72,
    participants: 35
  },
  {
    id: '4',
    title: 'Taller de Diseño UX/UI',
    type: 'taller',
    status: 'closed',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80',
    closeDate: '01 de Junio, 2024',
    views: 412,
    clicks: 124,
    participants: 67
  }
];

const opportunityTypes = [
  { id: 'internacional', label: 'Oportunidad Internacional', icon: '🌎', description: 'Intercambios, pasantías, investigación exterior, programas 4+1', isSecondary: false },
  { id: 'eventos', label: 'Eventos', icon: '🎤', description: 'Conferencias, talleres, voluntariados, deportes, visitas académicas', isSecondary: false },
  { id: 'proyectos', label: 'Proyectos y Competencias', icon: '🏆', description: 'Investigaciones, hackatones, retos académicos', isSecondary: false },
  { id: 'convocatorias', label: 'Convocatorias y Programas', icon: '📋', description: 'Becas, empleos, prácticas, convocatorias institucionales', isSecondary: false },
  { id: 'publicacion', label: 'Publicación General', icon: '📄', description: 'Comunicados o información sin inscripción', isSecondary: true }
];

type WizardStep = 'type' | 'info' | 'registration' | 'date' | 'preview';

export default function MisOportunidades() {
  const [filter, setFilter] = useState<'activas' | 'cerradas' | 'participaciones'>('activas');
  const [showWizard, setShowWizard] = useState(false);
  const [wizardStep, setWizardStep] = useState<WizardStep>('type');
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    requirements: '',
    functions: '',
    image: '',
    formLink: '',
    manualConfirmation: false,
    closeDate: '',
    closeTime: ''
  });

  const filteredOpportunities = mockOpportunities.filter(opp => {
    if (filter === 'activas') return opp.status === 'active';
    if (filter === 'cerradas') return opp.status === 'closed';
    return true;
  });

  const getTypeLabel = (type: string) => {
    const found = opportunityTypes.find(t => t.id === type);
    return found?.label || type;
  };

  const getTypeIcon = (type: string) => {
    const found = opportunityTypes.find(t => t.id === type);
    return found?.icon || '📋';
  };

  const handleNextStep = () => {
    const steps: WizardStep[] = ['type', 'info', 'registration', 'date', 'preview'];
    const currentIndex = steps.indexOf(wizardStep);
    if (currentIndex < steps.length - 1) {
      setWizardStep(steps[currentIndex + 1]);
    }
  };

  const handlePrevStep = () => {
    const steps: WizardStep[] = ['type', 'info', 'registration', 'date', 'preview'];
    const currentIndex = steps.indexOf(wizardStep);
    if (currentIndex > 0) {
      setWizardStep(steps[currentIndex - 1]);
    }
  };

  const handlePublish = () => {
    // Simulate publishing
    setShowWizard(false);
    setWizardStep('type');
    setSelectedType(null);
    setFormData({
      title: '',
      description: '',
      requirements: '',
      functions: '',
      image: '',
      formLink: '',
      manualConfirmation: false,
      closeDate: '',
      closeTime: ''
    });
  };

  const resetWizard = () => {
    setShowWizard(false);
    setWizardStep('type');
    setSelectedType(null);
  };

  // Wizard Screens
  const renderWizard = () => {
    if (!showWizard) return null;

    return (
      <div className="fixed inset-0 z-50 bg-[#0D1117] overflow-y-auto">
        {/* Diagonal light effect */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-blue-600/30 via-purple-600/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-purple-600/20 via-blue-600/10 to-transparent rounded-full blur-3xl" />
        
        {/* Header */}
        <div className="relative z-10 px-6 pt-14 pb-6">
          <div className="flex items-center justify-between">
            <button 
              onClick={resetWizard}
              className="w-10 h-10 flex items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md border border-white/10"
            >
              <ChevronLeft className="w-5 h-5 text-white" />
            </button>
            <div className="flex items-center gap-2">
              {['type', 'info', 'registration', 'date', 'preview'].map((step, index) => (
                <div 
                  key={step}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    wizardStep === step 
                      ? 'w-8 bg-gradient-to-r from-blue-500 to-purple-500' 
                      : index < ['type', 'info', 'registration', 'date', 'preview'].indexOf(wizardStep)
                        ? 'bg-blue-500'
                        : 'bg-white/20'
                  }`}
                />
              ))}
            </div>
            <button 
              onClick={resetWizard}
              className="w-10 h-10 flex items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md border border-white/10"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Wizard Content */}
        <div className="relative z-10 px-6 pb-8">
          {wizardStep === 'type' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">Tipo de oportunidad</h1>
                <p className="text-white/60">Selecciona qué tipo de oportunidad deseas crear</p>
              </div>

              <div className="space-y-4">
                {opportunityTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setSelectedType(type.id)}
                    className={`w-full p-5 rounded-3xl border transition-all duration-300 ${
                      type.isSecondary
                        ? selectedType === type.id
                          ? 'bg-[#0a0f14] border-white/20 shadow-md'
                          : 'bg-[#0a0f14] border-white/5 hover:bg-[#0d1318]'
                        : selectedType === type.id
                          ? 'bg-gradient-to-br from-blue-600/40 to-purple-600/40 border-blue-500/50 shadow-lg shadow-blue-500/20'
                          : 'bg-white/5 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`${type.isSecondary ? 'w-12 h-12 text-xl' : 'w-14 h-14 text-2xl'} rounded-2xl flex items-center justify-center ${
                        type.isSecondary
                          ? selectedType === type.id
                            ? 'bg-white/15'
                            : 'bg-white/5'
                          : selectedType === type.id 
                            ? 'bg-gradient-to-br from-blue-500 to-purple-500' 
                            : 'bg-white/10'
                      }`}>
                        {type.icon}
                      </div>
                      <div className="flex-1 text-left">
                        <h3 className={`font-semibold text-white ${type.isSecondary ? 'text-base' : 'text-lg'}`}>{type.label}</h3>
                        <p className="text-white/50 text-sm">{type.description}</p>
                      </div>
                      {selectedType === type.id && (
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                          type.isSecondary 
                            ? 'bg-white/20' 
                            : 'bg-gradient-to-br from-blue-500 to-purple-500'
                        }`}>
                          <CheckCircle2 className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>

              <Button
                onClick={handleNextStep}
                disabled={!selectedType}
                className="w-full h-14 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold rounded-2xl shadow-lg shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
              >
                Continuar
              </Button>
            </div>
          )}

          {wizardStep === 'info' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">Información principal</h1>
                <p className="text-white/60">Define los detalles de tu oportunidad</p>
              </div>

              {/* Title Card */}
              <div className="p-5 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
                <label className="text-white/60 text-sm mb-2 block">Título</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Ej: Hackathon de IA 2024"
                  className="w-full bg-transparent text-white text-lg font-medium placeholder:text-white/30 outline-none"
                />
              </div>

              {/* Image Upload Card */}
              <div className="p-5 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
                <label className="text-white/60 text-sm mb-3 block">Imagen de portada</label>
                {formData.image ? (
                  <div className="relative aspect-video rounded-2xl overflow-hidden">
                    <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                    <button 
                      onClick={() => setFormData({ ...formData, image: '' })}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 flex items-center justify-center"
                    >
                      <X className="w-4 h-4 text-white" />
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={() => setFormData({ ...formData, image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80' })}
                    className="w-full aspect-video rounded-2xl border-2 border-dashed border-white/20 flex flex-col items-center justify-center gap-3 hover:border-blue-500/50 hover:bg-blue-500/5 transition-all duration-300"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
                      <Upload className="w-6 h-6 text-white/60" />
                    </div>
                    <span className="text-white/60 text-sm">Subir imagen</span>
                  </button>
                )}
              </div>

              {/* Description Card */}
              <div className="p-5 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
                <label className="text-white/60 text-sm mb-2 block">Descripción general</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe tu oportunidad..."
                  rows={3}
                  className="w-full bg-transparent text-white placeholder:text-white/30 outline-none resize-none"
                />
              </div>

              {/* Requirements Card */}
              <div className="p-5 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
                <label className="text-white/60 text-sm mb-2 block">Requisitos</label>
                <textarea
                  value={formData.requirements}
                  onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                  placeholder="¿Qué necesitan los participantes?"
                  rows={2}
                  className="w-full bg-transparent text-white placeholder:text-white/30 outline-none resize-none"
                />
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={handlePrevStep}
                  variant="outline"
                  className="flex-1 h-14 bg-white/5 border-white/20 text-white hover:bg-white/10 rounded-2xl"
                >
                  Atrás
                </Button>
                <Button
                  onClick={handleNextStep}
                  className="flex-1 h-14 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold rounded-2xl shadow-lg shadow-blue-500/25"
                >
                  Continuar
                </Button>
              </div>
            </div>
          )}

          {wizardStep === 'registration' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">Inscripción</h1>
                <p className="text-white/60">Configura cómo se inscribirán los participantes</p>
              </div>

              {/* Form Link Card */}
              <div className="p-5 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                    <Link2 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Link del formulario</h3>
                    <p className="text-white/50 text-sm">Google Forms, Typeform, etc.</p>
                  </div>
                </div>
                <input
                  type="url"
                  value={formData.formLink}
                  onChange={(e) => setFormData({ ...formData, formLink: e.target.value })}
                  placeholder="https://forms.google.com/..."
                  className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 outline-none focus:border-blue-500/50 transition-colors"
                />
                <p className="text-white/40 text-xs mt-3">
                  Los estudiantes serán redirigidos a este formulario externo al hacer clic en participar.
                </p>
              </div>

              {/* Manual Confirmation Toggle */}
              <div className="p-5 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-white/60" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">Confirmación manual</h3>
                      <p className="text-white/50 text-sm">Revisar cada inscripción</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setFormData({ ...formData, manualConfirmation: !formData.manualConfirmation })}
                    className={`w-14 h-8 rounded-full transition-all duration-300 ${
                      formData.manualConfirmation 
                        ? 'bg-gradient-to-r from-blue-500 to-purple-500' 
                        : 'bg-white/20'
                    }`}
                  >
                    <div className={`w-6 h-6 rounded-full bg-white shadow-lg transition-transform duration-300 ${
                      formData.manualConfirmation ? 'translate-x-7' : 'translate-x-1'
                    }`} />
                  </button>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={handlePrevStep}
                  variant="outline"
                  className="flex-1 h-14 bg-white/5 border-white/20 text-white hover:bg-white/10 rounded-2xl"
                >
                  Atrás
                </Button>
                <Button
                  onClick={handleNextStep}
                  className="flex-1 h-14 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold rounded-2xl shadow-lg shadow-blue-500/25"
                >
                  Continuar
                </Button>
              </div>
            </div>
          )}

          {wizardStep === 'date' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">Fecha de cierre</h1>
                <p className="text-white/60">¿Hasta cuándo estará disponible?</p>
              </div>

              {/* Date Card */}
              <div className="p-5 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Fecha</h3>
                    <p className="text-white/50 text-sm">Selecciona el día de cierre</p>
                  </div>
                </div>
                <input
                  type="date"
                  value={formData.closeDate}
                  onChange={(e) => setFormData({ ...formData, closeDate: e.target.value })}
                  className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-white outline-none focus:border-blue-500/50 transition-colors [color-scheme:dark]"
                />
              </div>

              {/* Time Card */}
              <div className="p-5 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-white/60" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Hora (opcional)</h3>
                    <p className="text-white/50 text-sm">Hora exacta de cierre</p>
                  </div>
                </div>
                <input
                  type="time"
                  value={formData.closeTime}
                  onChange={(e) => setFormData({ ...formData, closeTime: e.target.value })}
                  className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-white outline-none focus:border-blue-500/50 transition-colors [color-scheme:dark]"
                />
              </div>

              <p className="text-white/40 text-sm text-center px-4">
                Después de esta fecha, la oportunidad dejará de mostrarse en el feed.
              </p>

              <div className="flex gap-3">
                <Button
                  onClick={handlePrevStep}
                  variant="outline"
                  className="flex-1 h-14 bg-white/5 border-white/20 text-white hover:bg-white/10 rounded-2xl"
                >
                  Atrás
                </Button>
                <Button
                  onClick={handleNextStep}
                  className="flex-1 h-14 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold rounded-2xl shadow-lg shadow-blue-500/25"
                >
                  Vista previa
                </Button>
              </div>
            </div>
          )}

          {wizardStep === 'preview' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">Vista previa</h1>
                <p className="text-white/60">Así se verá en el feed de estudiantes</p>
              </div>

              {/* Preview Card */}
              <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-[#1a1f2e] to-[#0f1318] border border-white/10 shadow-2xl">
                {/* Image */}
                <div className="relative aspect-[16/9]">
                  <img 
                    src={formData.image || 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80'} 
                    alt="Preview" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  {/* Match Badge */}
                  <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-white" />
                    <span className="text-white text-xs font-bold">92% match</span>
                  </div>

                  {/* Type Badge */}
                  <div className="absolute bottom-4 left-4">
                    <span className="px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-medium">
                      {getTypeIcon(selectedType || '')} {getTypeLabel(selectedType || '')}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-xl font-bold text-white mb-2">
                    {formData.title || 'Título de la oportunidad'}
                  </h3>
                  <p className="text-white/50 text-sm mb-4">
                    {formData.description || 'Descripción de la oportunidad...'}
                  </p>
                  <div className="flex items-center gap-4 text-white/40 text-sm">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />
                      <span>{formData.closeDate || 'Sin fecha'}</span>
                    </div>
                  </div>

                  {/* CTA */}
                  <button className="w-full mt-5 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold shadow-lg shadow-blue-500/25">
                    Participar
                  </button>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={handlePrevStep}
                  variant="outline"
                  className="flex-1 h-14 bg-white/5 border-white/20 text-white hover:bg-white/10 rounded-2xl"
                >
                  <Pencil className="w-4 h-4 mr-2" />
                  Editar
                </Button>
                <Button
                  onClick={handlePublish}
                  className="flex-1 h-14 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold rounded-2xl shadow-lg shadow-blue-500/25 animate-pulse"
                >
                  Publicar
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#0D1117] relative overflow-hidden">
      {/* Diagonal light effects */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-blue-600/40 via-purple-600/20 to-transparent rounded-full blur-3xl" />
      <div className="absolute top-20 left-0 w-[300px] h-[300px] bg-gradient-to-br from-purple-600/30 to-transparent rounded-full blur-3xl" />
      
      {/* Header Hero */}
      <div className="relative z-10 px-6 pt-14 pb-8">
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-white leading-tight mb-2">
              Gestiona tus<br />oportunidades
            </h1>
            <p className="text-white/60 text-sm">
              Crea, edita y haz seguimiento a tus publicaciones
            </p>
          </div>
          <button 
            onClick={() => setShowWizard(true)}
            className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/30 active:scale-95 transition-transform"
          >
            <Plus className="w-7 h-7 text-white" />
          </button>
        </div>

        {/* Segmented Control */}
        <div className="bg-white/5 backdrop-blur-md rounded-2xl p-1.5 border border-white/10">
          <div className="flex">
            {(['activas', 'cerradas', 'participaciones'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`flex-1 py-3 px-4 rounded-xl font-medium text-sm transition-all duration-300 ${
                  filter === tab
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'text-white/50 hover:text-white/80'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Opportunities List */}
      <div className="relative z-10 px-6 pb-32 space-y-5">
        {filteredOpportunities.map((opportunity, index) => (
          <div
            key={opportunity.id}
            className="animate-in fade-in slide-in-from-bottom-4 duration-500"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-[#1a1f2e] to-[#0f1318] border border-white/10 shadow-xl shadow-black/20">
              {/* Image Section */}
              <div className="relative aspect-[2/1]">
                <img 
                  src={opportunity.image} 
                  alt={opportunity.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                
                {/* Status Badge */}
                <div className={`absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs font-bold ${
                  opportunity.status === 'active'
                    ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
                    : 'bg-white/20 backdrop-blur-md text-white/80'
                }`}>
                  {opportunity.status === 'active' ? 'Activa' : 'Cerrada'}
                </div>

                {/* Options Button */}
                <button className="absolute top-4 right-4 w-10 h-10 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/10">
                  <MoreVertical className="w-5 h-5 text-white" />
                </button>
              </div>

              {/* Content */}
              <div className="p-5">
                {/* Type Chip */}
                <span className="inline-block px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-xs font-medium mb-3">
                  {getTypeIcon(opportunity.type)} {getTypeLabel(opportunity.type)}
                </span>

                <h3 className="text-lg font-bold text-white mb-2 line-clamp-2">
                  {opportunity.title}
                </h3>

                <p className="text-white/50 text-sm mb-4">
                  Cierra: {opportunity.closeDate}
                </p>

                {/* Metrics */}
                <div className="flex items-center gap-4 mb-5">
                  <div className="flex items-center gap-2">
                    <Eye className="w-4 h-4 text-white/40" />
                    <span className="text-white/60 text-sm">{opportunity.views}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MousePointer className="w-4 h-4 text-white/40" />
                    <span className="text-white/60 text-sm">{opportunity.clicks} clics</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-white/40" />
                    <span className="text-white/60 text-sm">{opportunity.participants}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <button className="flex-1 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-medium flex items-center justify-center gap-2 hover:bg-white/10 transition-colors">
                    <Pencil className="w-4 h-4" />
                    Editar
                  </button>
                  <button className="flex-1 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-medium flex items-center justify-center gap-2 hover:bg-white/10 transition-colors">
                    <ExternalLink className="w-4 h-4" />
                    Preview
                  </button>
                  <button className="py-3 px-4 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors">
                    <Link2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {filteredOpportunities.length === 0 && (
          <div className="text-center py-16">
            <div className="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center mx-auto mb-4">
              <Plus className="w-10 h-10 text-white/30" />
            </div>
            <p className="text-white/50 text-lg mb-2">No hay oportunidades {filter}</p>
            <p className="text-white/30 text-sm">Crea tu primera oportunidad</p>
          </div>
        )}
      </div>

      {/* Wizard Overlay */}
      {renderWizard()}
    </div>
  );
}
