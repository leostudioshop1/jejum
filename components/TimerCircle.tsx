import React from 'react';

interface TimerCircleProps {
  progress: number; // 0 to 100
  elapsedString: string;
  status: 'FASTING' | 'EATING';
  planName: string;
  onToggle: () => void;
  targetEndTime: string;
}

export const TimerCircle: React.FC<TimerCircleProps> = ({
  progress,
  elapsedString,
  status,
  planName,
  onToggle,
  targetEndTime
}) => {
  const radius = 120;
  const stroke = 12;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (Math.min(progress, 100) / 100) * circumference;

  const isFasting = status === 'FASTING';
  const color = isFasting ? 'stroke-app-primary' : 'stroke-app-secondary';
  const shadowColor = isFasting ? 'shadow-orange-500/20' : 'shadow-green-500/20';

  return (
    <div className="flex flex-col items-center justify-center relative">
      <div className="relative w-72 h-72 flex items-center justify-center">
        {/* Background Circle */}
        <svg
          height={radius * 2}
          width={radius * 2}
          className="transform -rotate-90 absolute"
        >
          <circle
            stroke="#2C2C2E"
            strokeWidth={stroke}
            fill="transparent"
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
          <circle
            className={`transition-all duration-1000 ease-out ${color}`}
            strokeWidth={stroke}
            strokeDasharray={circumference + ' ' + circumference}
            style={{ strokeDashoffset }}
            strokeLinecap="round"
            fill="transparent"
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
        </svg>

        {/* Content Inside Circle */}
        <div className="absolute flex flex-col items-center justify-center text-center">
          <span className="text-app-subtext text-sm font-medium mb-1 tracking-wide uppercase">
            {isFasting ? 'Tempo de Jejum' : 'Janela de Alimentação'}
          </span>
          <h1 className="text-5xl font-bold tabular-nums tracking-tighter text-white mb-2">
            {elapsedString}
          </h1>
          <span className="text-app-subtext text-xs bg-app-card px-3 py-1 rounded-full border border-app-divider">
            {planName}
          </span>
        </div>
      </div>

      <div className="mt-8 flex flex-col items-center space-y-4 w-full px-8">
        <div className="flex justify-between w-full text-sm text-app-subtext px-4">
            <span>Início</span>
            <span className="text-white">{targetEndTime}</span>
            <span>Fim</span>
        </div>
        
        <button
          onClick={onToggle}
          className={`w-full py-4 rounded-2xl text-lg font-bold shadow-lg transition-transform active:scale-95 ${
            isFasting
              ? 'bg-app-card border border-red-500/30 text-red-500 hover:bg-red-500/10'
              : 'bg-app-primary text-white hover:bg-app-primaryDark shadow-orange-500/20'
          }`}
        >
          {isFasting ? 'Encerrar Jejum' : 'Iniciar Jejum'}
        </button>
      </div>
    </div>
  );
};
