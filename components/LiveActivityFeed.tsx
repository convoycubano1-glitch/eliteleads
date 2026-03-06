import React, { useState, useEffect, useCallback } from 'react';
import { generateRandomActivity, getRelativeTime } from '../data/activityData';

interface Activity {
  id: string;
  icon: string;
  message: string;
  accentColor: string;
  timestamp: Date;
}

const LiveActivityFeed: React.FC = () => {
  const [currentActivity, setCurrentActivity] = useState<Activity | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activityHistory, setActivityHistory] = useState<Activity[]>([]);

  const showNewActivity = useCallback(() => {
    // Generar nueva actividad
    let newActivity = generateRandomActivity();
    
    // Evitar repetir la última actividad
    const lastMessage = activityHistory[0]?.message;
    let attempts = 0;
    while (newActivity.message === lastMessage && attempts < 5) {
      newActivity = generateRandomActivity();
      attempts++;
    }

    // Añadir al historial
    setActivityHistory(prev => [newActivity, ...prev.slice(0, 9)]);
    
    // Mostrar con animación
    setCurrentActivity(newActivity);
    setIsVisible(true);

    // Ocultar después de 6 segundos
    setTimeout(() => {
      setIsVisible(false);
    }, 6000);
  }, [activityHistory]);

  useEffect(() => {
    // Mostrar primera actividad después de 4 segundos
    const initialTimeout = setTimeout(() => {
      showNewActivity();
    }, 4000);

    // Luego mostrar cada 12-18 segundos
    const interval = setInterval(() => {
      showNewActivity();
    }, 15000);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, [showNewActivity]);

  // Actualizar tiempo relativo cada segundo
  const [, forceUpdate] = useState({});
  useEffect(() => {
    const interval = setInterval(() => forceUpdate({}), 1000);
    return () => clearInterval(interval);
  }, []);

  if (!currentActivity) return null;

  return (
    <div className="fixed bottom-2 left-2 md:bottom-3 md:left-3 z-50 pointer-events-none">
      <div
        className={`
          transform transition-all duration-700 ease-out
          ${isVisible 
            ? 'translate-x-0 opacity-100' 
            : '-translate-x-full opacity-0'
          }
        `}
      >
        <div 
          className="
            bg-slate-900/90 backdrop-blur-md 
            border border-white/5 
            rounded-lg 
            p-1.5 md:p-2 
            shadow-lg
            max-w-[180px] md:max-w-[220px]
            pointer-events-auto
          "
          style={{
            borderLeftColor: currentActivity.accentColor,
            borderLeftWidth: '2px',
          }}
        >
          {/* Header con indicador LIVE */}
          <div className="flex items-center gap-1 mb-1">
            <div className="flex items-center gap-0.5 bg-red-500/15 px-1 py-0.5 rounded-full">
              <span className="relative flex h-1 w-1">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-60"></span>
                <span className="relative inline-flex rounded-full h-1 w-1 bg-red-500"></span>
              </span>
              <span className="text-[6px] font-semibold text-red-400 uppercase tracking-wider">Live</span>
            </div>
            <span className="text-[6px] text-slate-500">
              {getRelativeTime(currentActivity.timestamp)}
            </span>
          </div>

          {/* Contenido */}
          <div className="flex items-start gap-1.5">
            <div 
              className="w-4 h-4 md:w-5 md:h-5 rounded flex items-center justify-center flex-shrink-0 text-[10px] md:text-xs"
              style={{ backgroundColor: `${currentActivity.accentColor}15` }}
            >
              {currentActivity.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[8px] md:text-[9px] text-white/80 font-medium leading-tight">
                {currentActivity.message}
              </p>
            </div>
          </div>

          {/* Barra de progreso animada */}
          <div className="mt-1.5 h-px bg-slate-800/50 rounded-full overflow-hidden">
            <div 
              className="h-full rounded-full"
              style={{ 
                backgroundColor: currentActivity.accentColor,
                width: isVisible ? '100%' : '0%',
                transition: isVisible ? 'width 6s linear' : 'none'
              }}
            />
          </div>
          
          {/* Disclaimer de simulación */}
          <p className="mt-1 text-[5px] text-slate-600/80 text-center">
            *Simulated for demo
          </p>
        </div>
      </div>
    </div>
  );
};

export default LiveActivityFeed;
