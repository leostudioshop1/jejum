import React, { useState, useEffect, useCallback } from 'react';
import { FastingSession, FastingState, Plan } from './types';
import { PLANS, DEFAULT_PLAN_ID } from './constants';
import { StorageService } from './services/storageService';
import { TabButton } from './components/TabButton';
import { TimerCircle } from './components/TimerCircle';
import { HistoryChart } from './components/HistoryChart';
import { AICoach } from './components/AICoach';

// Icons
const TimerIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);
const ChartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
  </svg>
);
const SparklesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
  </svg>
);

const SettingsIcon = () => (
   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
)

type Tab = 'timer' | 'stats' | 'ai' | 'settings';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('timer');
  const [currentSession, setCurrentSession] = useState<FastingSession | null>(null);
  const [history, setHistory] = useState<FastingSession[]>([]);
  const [selectedPlanId, setSelectedPlanId] = useState<string>(DEFAULT_PLAN_ID);
  
  // Timer State
  const [elapsedMs, setElapsedMs] = useState(0);
  const [progress, setProgress] = useState(0);
  const [elapsedString, setElapsedString] = useState('00:00:00');

  const selectedPlan = PLANS.find(p => p.id === selectedPlanId) || PLANS[0];

  // Initialization
  useEffect(() => {
    const savedSession = StorageService.getCurrentSession();
    const savedHistory = StorageService.getHistory();
    const savedSettings = StorageService.getSettings();

    setCurrentSession(savedSession);
    setHistory(savedHistory);
    setSelectedPlanId(savedSettings.currentPlanId);
  }, []);

  // Timer Tick
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;

    const tick = () => {
      if (currentSession) {
        const now = Date.now();
        const diff = now - currentSession.startTime;
        const targetMs = currentSession.targetDurationHours * 60 * 60 * 1000;
        
        setElapsedMs(diff);
        setProgress(Math.min((diff / targetMs) * 100, 100)); // Clamp at 100 for visual circle usually, or let it overflow? Let's cap at 100 for circle stroke, but allow time to grow.
        
        // Actually for circle strokeDashOffset we clamp, but for visual we want to know if over
        
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        setElapsedString(
          `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
        );
      } else {
        setElapsedMs(0);
        setProgress(0);
        setElapsedString('00:00:00');
      }
    };

    tick(); // Initial call
    interval = setInterval(tick, 1000);

    return () => clearInterval(interval);
  }, [currentSession]);

  const toggleFasting = useCallback(() => {
    if (currentSession) {
      // End Fast
      const endedSession: FastingSession = {
        ...currentSession,
        endTime: Date.now()
      };
      
      const newHistory = [...history, endedSession];
      setHistory(newHistory);
      setCurrentSession(null);
      
      StorageService.saveCurrentSession(null);
      StorageService.saveHistory(newHistory);
    } else {
      // Start Fast
      const newSession: FastingSession = {
        id: Date.now().toString(),
        startTime: Date.now(),
        targetDurationHours: selectedPlan.fastHours,
        planId: selectedPlan.id
      };
      
      setCurrentSession(newSession);
      StorageService.saveCurrentSession(newSession);
    }
  }, [currentSession, history, selectedPlan]);

  const handlePlanChange = (planId: string) => {
    setSelectedPlanId(planId);
    StorageService.saveSettings({ 
      ...StorageService.getSettings(), 
      currentPlanId: planId 
    });
  };

  const getTargetEndTime = () => {
      if (!currentSession) return '--:--';
      const targetTime = currentSession.startTime + (currentSession.targetDurationHours * 3600000);
      return new Date(targetTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'timer':
        return (
          <div className="flex flex-col items-center justify-center h-full pb-20 pt-10 animate-fade-in">
             {/* Simple Status Header */}
            <div className="absolute top-12 flex flex-col items-center">
                <span className="text-white font-semibold text-lg">{currentSession ? 'Você está em jejum' : 'Pronto para jejuar?'}</span>
                {currentSession && (
                    <span className="text-app-subtext text-sm mt-1">
                        Meta: {selectedPlan.fastHours}h
                    </span>
                )}
            </div>

            <TimerCircle
              progress={currentSession ? Math.min((elapsedMs / (currentSession.targetDurationHours * 3600000)) * 100, 100) : 0}
              elapsedString={elapsedString}
              status={currentSession ? 'FASTING' : 'EATING'}
              planName={selectedPlan.name}
              onToggle={toggleFasting}
              targetEndTime={getTargetEndTime()}
            />
            
            {!currentSession && (
                <div className="mt-8 w-full px-8">
                     <h3 className="text-app-subtext text-sm uppercase tracking-wide mb-3 text-center">Plano Selecionado</h3>
                     <button 
                        onClick={() => setActiveTab('settings')}
                        className="w-full bg-app-card border border-app-divider p-4 rounded-xl flex justify-between items-center active:bg-gray-800 transition-colors"
                     >
                         <div className="flex flex-col text-left">
                            <span className="font-bold text-white">{selectedPlan.name}</span>
                            <span className="text-xs text-app-subtext">{selectedPlan.description}</span>
                         </div>
                         <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-app-subtext">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                        </svg>
                     </button>
                </div>
            )}
          </div>
        );
      case 'stats':
        return (
          <div className="h-full p-6 pb-24 overflow-y-auto no-scrollbar">
            <h1 className="text-3xl font-bold mb-6 mt-6">Seu Progresso</h1>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-app-card p-4 rounded-2xl border border-app-divider">
                    <span className="text-app-subtext text-xs uppercase">Jejuns Totais</span>
                    <div className="text-2xl font-bold mt-1 text-app-primary">{history.length}</div>
                </div>
                <div className="bg-app-card p-4 rounded-2xl border border-app-divider">
                    <span className="text-app-subtext text-xs uppercase">Horas Totais</span>
                    <div className="text-2xl font-bold mt-1 text-app-secondary">
                        {(history.reduce((acc, curr) => acc + (curr.endTime ? (curr.endTime - curr.startTime) : 0), 0) / 3600000).toFixed(0)}h
                    </div>
                </div>
            </div>

            <HistoryChart history={history} />
            
            <h3 className="text-lg font-semibold mt-8 mb-4">Histórico Recente</h3>
            <div className="space-y-3">
              {[...history].reverse().slice(0, 10).map((session, idx) => (
                <div key={idx} className="bg-app-card p-4 rounded-xl flex justify-between items-center border border-app-divider/50">
                   <div>
                       <div className="font-medium text-white">
                           {new Date(session.startTime).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'short' })}
                       </div>
                       <div className="text-xs text-app-subtext">
                           {new Date(session.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} - 
                           {session.endTime ? new Date(session.endTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : '...'}
                       </div>
                   </div>
                   <div className="flex flex-col items-end">
                       <span className={`font-bold ${
                           (session.endTime ? (session.endTime - session.startTime)/3600000 : 0) >= session.targetDurationHours 
                           ? 'text-app-primary' : 'text-gray-400'
                       }`}>
                           {session.endTime ? ((session.endTime - session.startTime) / 3600000).toFixed(1) : '-'} h
                       </span>
                       <span className="text-[10px] text-app-subtext">Meta: {session.targetDurationHours}h</span>
                   </div>
                </div>
              ))}
              {history.length === 0 && <p className="text-center text-app-subtext py-4">Nenhum jejum concluído ainda.</p>}
            </div>
          </div>
        );
      case 'ai':
        return <AICoach />;
      case 'settings':
          return (
              <div className="h-full p-6 pb-24 overflow-y-auto no-scrollbar">
                  <h1 className="text-3xl font-bold mb-6 mt-6">Ajustes</h1>
                  
                  <section className="mb-8">
                      <h2 className="text-app-subtext text-xs uppercase font-bold tracking-wider mb-3 ml-1">Plano de Jejum</h2>
                      <div className="space-y-2">
                          {PLANS.map(plan => (
                              <button
                                key={plan.id}
                                onClick={() => handlePlanChange(plan.id)}
                                className={`w-full p-4 rounded-2xl flex items-center justify-between transition-all ${
                                    selectedPlanId === plan.id 
                                    ? 'bg-app-card border border-app-primary' 
                                    : 'bg-app-card border border-transparent opacity-80'
                                }`}
                              >
                                  <div className="text-left">
                                      <div className={`font-bold ${selectedPlanId === plan.id ? 'text-app-primary' : 'text-white'}`}>
                                          {plan.name}
                                      </div>
                                      <div className="text-xs text-app-subtext mt-1 max-w-[90%]">
                                          {plan.description}
                                      </div>
                                  </div>
                                  {selectedPlanId === plan.id && (
                                      <div className="w-5 h-5 rounded-full bg-app-primary flex items-center justify-center">
                                          <svg className="w-3 h-3 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                          </svg>
                                      </div>
                                  )}
                              </button>
                          ))}
                      </div>
                  </section>
                  
                  <section>
                      <h2 className="text-app-subtext text-xs uppercase font-bold tracking-wider mb-3 ml-1">Sobre</h2>
                      <div className="bg-app-card p-4 rounded-2xl border border-app-divider">
                          <p className="text-sm text-app-subtext">
                              FastingPro v1.0.0
                              <br/>
                              Desenvolvido com IA Gemini.
                          </p>
                          <div className="mt-4 pt-4 border-t border-app-divider">
                             <p className="text-xs text-gray-500">
                                 Aviso: Este aplicativo é para fins de bem-estar. Consulte um médico antes de iniciar qualquer regime de jejum significativo.
                             </p>
                          </div>
                      </div>
                  </section>
              </div>
          )
    }
  };

  return (
    <div className="h-full w-full bg-black text-white font-sans overflow-hidden flex flex-col max-w-md mx-auto relative shadow-2xl border-x border-app-divider sm:rounded-3xl sm:h-[95vh] sm:mt-[2.5vh]">
      {/* Main Content Area */}
      <main className="flex-1 w-full relative overflow-hidden">
        {renderContent()}
      </main>

      {/* Bottom Navigation Bar */}
      <nav className="absolute bottom-0 w-full h-[88px] bg-app-card/90 backdrop-blur-xl border-t border-app-divider flex justify-around items-start pt-3 pb-8 z-50">
        <div className="flex-1 h-full">
            <TabButton 
                active={activeTab === 'timer'} 
                onClick={() => setActiveTab('timer')} 
                icon={<TimerIcon />} 
                label="Timer" 
            />
        </div>
        <div className="flex-1 h-full">
            <TabButton 
                active={activeTab === 'stats'} 
                onClick={() => setActiveTab('stats')} 
                icon={<ChartIcon />} 
                label="Histórico" 
            />
        </div>
        <div className="flex-1 h-full">
            <TabButton 
                active={activeTab === 'ai'} 
                onClick={() => setActiveTab('ai')} 
                icon={<SparklesIcon />} 
                label="Coach" 
            />
        </div>
        <div className="flex-1 h-full">
             <TabButton 
                active={activeTab === 'settings'} 
                onClick={() => setActiveTab('settings')} 
                icon={<SettingsIcon />} 
                label="Ajustes" 
            />
        </div>
      </nav>
    </div>
  );
}