import React from 'react';
import { UserCheck, SlidersHorizontal, FileCheck, Check, ArrowRight } from 'lucide-react';

interface StepIndicatorProps {
  currentStep: number;
  onSetStep: (step: number) => void;
  employeeName?: string;
  activeClausesCount: number;
}

export const StepIndicator: React.FC<StepIndicatorProps> = ({
  currentStep,
  onSetStep,
  employeeName,
  activeClausesCount,
}) => {
  const steps = [
    {
      number: 1,
      title: '1. Dados do Colaborador & Empresa',
      subtitle: employeeName || 'Qualificação das Partes e Função',
      icon: UserCheck,
    },
    {
      number: 2,
      title: '2. Cláusulas do Contrato',
      subtitle: `${activeClausesCount} cláusulas selecionadas`,
      icon: SlidersHorizontal,
    },
    {
      number: 3,
      title: '3. Visualizar & Gerar PDF',
      subtitle: 'Pronto para download e impressão',
      icon: FileCheck,
    },
  ];

  return (
    <div className="bg-white border-b border-slate-200/80 shadow-xs py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <nav aria-label="Progress">
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
            {steps.map((step) => {
              const isCompleted = currentStep > step.number;
              const isCurrent = currentStep === step.number;
              const IconComponent = step.icon;

              return (
                <li key={step.number} className="relative">
                  <button
                    onClick={() => onSetStep(step.number)}
                    id={`step-nav-btn-${step.number}`}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-start gap-3.5 cursor-pointer ${
                      isCurrent
                        ? 'border-blue-600 bg-blue-50/70 ring-2 ring-blue-500/20 shadow-xs'
                        : isCompleted
                        ? 'border-emerald-200 bg-emerald-50/40 hover:bg-emerald-50/70'
                        : 'border-slate-200 bg-slate-50/60 hover:bg-slate-100/70 text-slate-400'
                    }`}
                  >
                    <div
                      className={`h-9 w-9 shrink-0 rounded-lg flex items-center justify-center font-medium text-sm transition-colors ${
                        isCurrent
                          ? 'bg-blue-600 text-white shadow-sm'
                          : isCompleted
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {isCompleted ? <Check className="w-5 h-5" /> : <IconComponent className="w-4 h-4" />}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-sm font-semibold truncate ${
                            isCurrent
                              ? 'text-blue-950'
                              : isCompleted
                              ? 'text-emerald-950'
                              : 'text-slate-700'
                          }`}
                        >
                          {step.title}
                        </span>
                      </div>
                      <p
                        className={`text-xs truncate mt-0.5 ${
                          isCurrent
                            ? 'text-blue-700 font-medium'
                            : isCompleted
                            ? 'text-emerald-700'
                            : 'text-slate-500'
                        }`}
                      >
                        {step.subtitle}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </div>
  );
};
