import React from 'react';
import { FolderOpen, X, Trash2, ArrowRight, Copy, Clock, User, Building2 } from 'lucide-react';
import { FullContract } from '../types';
import { formatarDataExtensa, formatarMoeda, getContractTitle } from '../utils/contractFormatter';

interface SavedContractsModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedContracts: FullContract[];
  onLoadContract: (contract: FullContract) => void;
  onDeleteContract: (id: string) => void;
}

export const SavedContractsModal: React.FC<SavedContractsModalProps> = ({
  isOpen,
  onClose,
  savedContracts,
  onLoadContract,
  onDeleteContract,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs">
      <div className="bg-white rounded-2xl max-w-3xl w-full p-6 shadow-2xl border border-slate-200 space-y-5 animate-in fade-in zoom-in-95 duration-150 max-h-[85vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
              <FolderOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-slate-900">
                Contratos Salvos ({savedContracts.length})
              </h3>
              <p className="text-xs text-slate-500">
                Histórico de rascunhos e contratos gerados neste dispositivo
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          {savedContracts.length === 0 ? (
            <div className="text-center py-12 text-slate-400 space-y-2">
              <FolderOpen className="w-10 h-10 mx-auto opacity-40 text-slate-400" />
              <p className="text-sm font-medium text-slate-600">Nenhum contrato salvo ainda.</p>
              <p className="text-xs text-slate-400">
                Ao clicar em "Salvar Contrato" no Passo 3, seus documentos ficarão armazenados aqui.
              </p>
            </div>
          ) : (
            savedContracts.map((c) => {
              const activeCount = c.clausulas.filter((cl) => cl.enabled).length;
              return (
                <div
                  key={c.id}
                  className="bg-slate-50 hover:bg-blue-50/50 border border-slate-200/90 hover:border-blue-300 rounded-xl p-4 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-sm text-slate-900 truncate">
                        {c.colaborador.nome || 'Colaborador sem nome'}
                      </span>
                      <span className="text-[11px] px-2 py-0.5 rounded-md bg-blue-100 text-blue-800 font-medium">
                        {c.detalhes.cargo || 'Cargo'}
                      </span>
                      <span className="text-[11px] text-emerald-700 font-bold">
                        {formatarMoeda(c.detalhes.salario)}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-xs text-slate-500 flex-wrap">
                      <span className="flex items-center gap-1">
                        <Building2 className="w-3.5 h-3.5" />
                        {c.empresa.razaoSocial || 'Empresa'}
                      </span>
                      <span>•</span>
                      <span>{activeCount} cláusulas</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {new Date(c.updatedAt || c.createdAt).toLocaleDateString('pt-BR')}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => onDeleteContract(c.id)}
                      className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                      title="Excluir do histórico"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => {
                        onLoadContract(c);
                        onClose();
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl shadow-xs transition-colors cursor-pointer"
                    >
                      <span>Abrir Contrato</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 shrink-0">
          <span>Armazenamento local seguro no seu navegador</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg transition-colors cursor-pointer"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
