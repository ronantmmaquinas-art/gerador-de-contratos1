import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { StepIndicator } from './components/StepIndicator';
import { Step1PartyData } from './components/Step1PartyData';
import { Step2Clauses } from './components/Step2Clauses';
import { Step3PreviewAndSign } from './components/Step3PreviewAndSign';
import { AiClauseModal } from './components/AiClauseModal';
import { SavedContractsModal } from './components/SavedContractsModal';
import { FullContract, ContractType, ContractClause } from './types';
import { getInitialContract } from './data/initialContract';
import { CONTRACT_PRESETS, DEFAULT_CLAUSES } from './data/defaultClauses';

const LOCAL_STORAGE_KEY_CURRENT = 'contrato_trabalho_current_v1';
const LOCAL_STORAGE_KEY_SAVED_LIST = 'contratos_trabalho_saved_list_v1';

export default function App() {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [contract, setContract] = useState<FullContract>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY_CURRENT);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // fallback
    }
    return getInitialContract('clt_indeterminado');
  });

  const [savedContracts, setSavedContracts] = useState<FullContract[]>(() => {
    try {
      const list = localStorage.getItem(LOCAL_STORAGE_KEY_SAVED_LIST);
      if (list) {
        return JSON.parse(list);
      }
    } catch {
      // fallback
    }
    return [];
  });

  const [isSavedModalOpen, setIsSavedModalOpen] = useState(false);
  const [aiModalState, setAiModalState] = useState<{
    isOpen: boolean;
    targetClause?: ContractClause;
  }>({
    isOpen: false,
  });

  // Auto-save current contract draft
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY_CURRENT, JSON.stringify(contract));
    } catch {
      // ignore
    }
  }, [contract]);

  // Save list to localStorage
  const saveContractToStorage = () => {
    const updatedContract = {
      ...contract,
      updatedAt: new Date().toISOString(),
    };

    setContract(updatedContract);

    setSavedContracts((prev) => {
      const existingIdx = prev.findIndex((c) => c.id === updatedContract.id);
      let updatedList: FullContract[];
      if (existingIdx !== -1) {
        updatedList = [...prev];
        updatedList[existingIdx] = updatedContract;
      } else {
        updatedList = [updatedContract, ...prev];
      }
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY_SAVED_LIST, JSON.stringify(updatedList));
      } catch {
        // ignore
      }
      return updatedList;
    });
  };

  const deleteContractFromStorage = (id: string) => {
    setSavedContracts((prev) => {
      const updatedList = prev.filter((c) => c.id !== id);
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY_SAVED_LIST, JSON.stringify(updatedList));
      } catch {
        // ignore
      }
      return updatedList;
    });
  };

  const handleSelectContractType = (type: ContractType) => {
    const preset = CONTRACT_PRESETS[type];
    if (!preset) return;

    // Atualizar tipo e reconfigurar cláusulas recomendadas para este modelo
    const defaultIds = preset.defaultClauseIds;
    const updatedClauses = contract.clausulas.map((clause) => {
      const shouldEnable = defaultIds.includes(clause.id) || !!clause.isCustom;
      return {
        ...clause,
        enabled: shouldEnable,
      };
    });

    setContract({
      ...contract,
      detalhes: {
        ...contract.detalhes,
        tipo: type,
      },
      clausulas: updatedClauses,
    });
  };

  const handleResetToDefault = () => {
    const fresh = getInitialContract(contract.detalhes.tipo || 'clt_indeterminado');
    setContract(fresh);
    setCurrentStep(1);
  };

  const handleApplyAiClause = (title: string, content: string) => {
    if (aiModalState.targetClause) {
      // Atualizar cláusula existente
      const updatedClauses = contract.clausulas.map((c) => {
        if (c.id === aiModalState.targetClause?.id) {
          return {
            ...c,
            title,
            content,
            enabled: true,
          };
        }
        return c;
      });
      setContract({ ...contract, clausulas: updatedClauses });
    } else {
      // Criar nova cláusula
      const newClause: ContractClause = {
        id: `ai_${Date.now()}`,
        title,
        category: 'personalizada',
        enabled: true,
        isRequired: false,
        isCustom: true,
        content,
      };

      const disposicoesIndex = contract.clausulas.findIndex((c) => c.id === 'disposicoes_finais_foro');
      let updatedClauses = [...contract.clausulas];
      if (disposicoesIndex !== -1) {
        updatedClauses.splice(disposicoesIndex, 0, newClause);
      } else {
        updatedClauses.push(newClause);
      }

      setContract({ ...contract, clausulas: updatedClauses });
    }
  };

  const activeClausesCount = contract.clausulas.filter((c) => c.enabled).length;
  const totalClausesCount = contract.clausulas.length;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      
      {/* Top App Header */}
      <Header
        contractType={contract.detalhes.tipo}
        onSelectContractType={handleSelectContractType}
        onOpenSavedModal={() => setIsSavedModalOpen(true)}
        onResetToDefault={handleResetToDefault}
        activeClausesCount={activeClausesCount}
        totalClausesCount={totalClausesCount}
      />

      {/* Step Indicator Navigation */}
      <StepIndicator
        currentStep={currentStep}
        onSetStep={(step) => {
          setCurrentStep(step);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        employeeName={contract.colaborador.nome}
        activeClausesCount={activeClausesCount}
      />

      {/* Main Step Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12">
        {currentStep === 1 && (
          <Step1PartyData
            contract={contract}
            onChangeContract={setContract}
            onNextStep={() => {
              setCurrentStep(2);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentStep === 2 && (
          <Step2Clauses
            contract={contract}
            onChangeContract={setContract}
            onNextStep={() => {
              setCurrentStep(3);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onPrevStep={() => {
              setCurrentStep(1);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenAiAssistant={(targetClause) => {
              setAiModalState({ isOpen: true, targetClause });
            }}
          />
        )}

        {currentStep === 3 && (
          <Step3PreviewAndSign
            contract={contract}
            onChangeContract={setContract}
            onPrevStep={() => {
              setCurrentStep(2);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSaveContractToStorage={saveContractToStorage}
          />
        )}
      </main>

      {/* AI Assistant Modal */}
      <AiClauseModal
        isOpen={aiModalState.isOpen}
        onClose={() => setAiModalState({ isOpen: false })}
        targetClause={aiModalState.targetClause}
        onApplyClause={handleApplyAiClause}
        contractType={contract.detalhes.tipo}
      />

      {/* Saved Contracts Modal */}
      <SavedContractsModal
        isOpen={isSavedModalOpen}
        onClose={() => setIsSavedModalOpen(false)}
        savedContracts={savedContracts}
        onLoadContract={(loaded) => {
          setContract(loaded);
          setCurrentStep(3);
        }}
        onDeleteContract={deleteContractFromStorage}
      />

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-4 text-center text-xs text-slate-500 print:hidden">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>Plataforma de Geração de Contratos de Trabalho Personalizados</span>
          <span>Em conformidade com CLT, Código Civil e LGPD (Lei nº 13.709/2018)</span>
        </div>
      </footer>
    </div>
  );
}
