import React from 'react';
import { FileText, Sparkles, FolderOpen, RotateCcw, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { ContractType } from '../types';
import { CONTRACT_PRESETS } from '../data/defaultClauses';

interface HeaderProps {
  contractType: ContractType;
  onSelectContractType: (type: ContractType) => void;
  onOpenSavedModal: () => void;
  onResetToDefault: () => void;
  activeClausesCount: number;
  totalClausesCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  contractType,
  onSelectContractType,
  onOpenSavedModal,
  onResetToDefault,
  activeClausesCount,
  totalClausesCount,
}) => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-40 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between py-3.5 gap-3">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-500/20 text-white ring-1 ring-white/10">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-semibold text-lg text-slate-100 tracking-tight">
                  Gerador de Contratos de Trabalho
                </h1>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full">
                  <ShieldCheck className="w-3 h-3" />
                  Juridicamente Válido
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Personalização de dados, seleção de cláusulas e exportação em PDF para assinatura
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-2 flex-wrap">
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700/60 text-xs text-slate-300">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
              <span>
                <strong className="text-white font-medium">{activeClausesCount}</strong> de {totalClausesCount} cláusulas ativas
              </span>
            </div>

            <button
              onClick={onOpenSavedModal}
              id="btn-saved-contracts"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium text-slate-200 hover:text-white transition-colors cursor-pointer"
              title="Ver contratos salvos neste navegador"
            >
              <FolderOpen className="w-3.5 h-3.5 text-amber-400" />
              <span>Contratos Salvos</span>
            </button>

            <button
              onClick={onResetToDefault}
              id="btn-reset-contract"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/60 hover:bg-slate-700/80 border border-slate-700 text-xs font-medium text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
              title="Restaurar dados de exemplo"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Exemplo Padrão</span>
            </button>
          </div>
        </div>

        {/* Contract Type Tabs Bar */}
        <div className="pt-1 pb-3 flex items-center gap-2 overflow-x-auto no-scrollbar border-t border-slate-800/80">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap pl-1 pr-2">
            Modelo:
          </span>
          {Object.entries(CONTRACT_PRESETS).map(([key, config]) => {
            const isSelected = contractType === key;
            return (
              <button
                key={key}
                id={`tab-contract-type-${key}`}
                onClick={() => onSelectContractType(key as ContractType)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-sm ring-1 ring-blue-400/30'
                    : 'bg-slate-800/70 text-slate-300 hover:bg-slate-700/80 hover:text-white'
                }`}
              >
                <span>{config.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
