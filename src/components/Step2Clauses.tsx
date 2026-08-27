import React, { useState } from 'react';
import { 
  Check, 
  X, 
  Plus, 
  ChevronDown, 
  ChevronUp, 
  Edit3, 
  Sparkles, 
  Trash2, 
  ArrowRight, 
  ArrowLeft, 
  Search, 
  MoveUp,
  MoveDown,
  RotateCcw,
  CheckSquare,
  Square,
  SlidersHorizontal,
  Eye,
  FileText
} from 'lucide-react';
import { FullContract, ContractClause, ClauseCategory } from '../types';
import { interpolateVariables, obterNumeroOrdinalExtenso } from '../utils/contractFormatter';
import { DEFAULT_CLAUSES } from '../data/defaultClauses';

interface Step2ClausesProps {
  contract: FullContract;
  onChangeContract: (updated: FullContract) => void;
  onNextStep: () => void;
  onPrevStep: () => void;
  onOpenAiAssistant: (targetClause?: ContractClause) => void;
}

const CATEGORY_LABELS: Record<string, { label: string; color: string }> = {
  todas: { label: 'Todas as Cláusulas', color: 'bg-slate-100 text-slate-800' },
  objeto: { label: 'Função & Atribuições', color: 'bg-blue-100 text-blue-800' },
  jornada: { label: 'Jornada & Horários', color: 'bg-indigo-100 text-indigo-800' },
  confidencialidade: { label: 'Sigilo & Confidencialidade', color: 'bg-purple-100 text-purple-800' },
  nao_concorrencia: { label: 'Exclusividade & Concorrência', color: 'bg-orange-100 text-orange-800' },
  lgpd: { label: 'Proteção de Dados & LGPD', color: 'bg-teal-100 text-teal-800' },
  equipamentos: { label: 'Equipamentos & Segurança', color: 'bg-sky-100 text-sky-800' },
  remuneracao: { label: 'Remuneração & Descontos', color: 'bg-emerald-100 text-emerald-800' },
  teletrabalho: { label: 'Local & Modalidade', color: 'bg-cyan-100 text-cyan-800' },
  propriedade_intelectual: { label: 'Propriedade Intelectual', color: 'bg-amber-100 text-amber-800' },
  imagem: { label: 'Imagem & Áudio', color: 'bg-pink-100 text-pink-800' },
  rescisao: { label: 'Vigência & Rescisão', color: 'bg-rose-100 text-rose-800' },
  disposicoes_gerais: { label: 'Disposições Gerais & Foro', color: 'bg-slate-100 text-slate-800' },
  personalizada: { label: 'Personalizadas', color: 'bg-violet-100 text-violet-800' },
};

export const Step2Clauses: React.FC<Step2ClausesProps> = ({
  contract,
  onChangeContract,
  onPrevStep,
  onNextStep,
  onOpenAiAssistant,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('todas');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [expandedClauseId, setExpandedClauseId] = useState<string | null>(null);
  const [editingClauseId, setEditingClauseId] = useState<string | null>(null);

  // Modal para Adicionar Nova Cláusula
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<ClauseCategory>('personalizada');
  const [newContent, setNewContent] = useState('');

  // Modal para Editar Cláusula Rápida
  const [editingModalClause, setEditingModalClause] = useState<ContractClause | null>(null);

  const clauses = contract.clausulas;

  // Toggle Clause Enabled
  const toggleClause = (id: string) => {
    const updated = clauses.map((c) => {
      if (c.id === id) {
        return { ...c, enabled: !c.enabled };
      }
      return c;
    });
    onChangeContract({ ...contract, clausulas: updated });
  };

  // Update Clause Content
  const updateClauseContent = (id: string, newContent: string) => {
    const updated = clauses.map((c) => {
      if (c.id === id) {
        return { ...c, content: newContent };
      }
      return c;
    });
    onChangeContract({ ...contract, clausulas: updated });
  };

  // Update Clause Title
  const updateClauseTitle = (id: string, newTitle: string) => {
    const updated = clauses.map((c) => {
      if (c.id === id) {
        return { ...c, title: newTitle };
      }
      return c;
    });
    onChangeContract({ ...contract, clausulas: updated });
  };

  // Update Clause Category
  const updateClauseCategory = (id: string, newCat: ClauseCategory) => {
    const updated = clauses.map((c) => {
      if (c.id === id) {
        return { ...c, category: newCat };
      }
      return c;
    });
    onChangeContract({ ...contract, clausulas: updated });
  };

  // Reset Clause to Original Default Text
  const resetToDefaultText = (id: string) => {
    const defaultItem = DEFAULT_CLAUSES.find((c) => c.id === id);
    if (!defaultItem) return;
    const updated = clauses.map((c) => {
      if (c.id === id) {
        return { ...c, title: defaultItem.title, content: defaultItem.content, category: defaultItem.category };
      }
      return c;
    });
    onChangeContract({ ...contract, clausulas: updated });
  };

  // Move Clause Up/Down
  const moveClause = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= clauses.length) return;

    const newClauses = [...clauses];
    const temp = newClauses[index];
    newClauses[index] = newClauses[targetIndex];
    newClauses[targetIndex] = temp;

    onChangeContract({ ...contract, clausulas: newClauses });
  };

  // Remove Custom Clause
  const removeClause = (id: string) => {
    const updated = clauses.filter((c) => c.id !== id);
    onChangeContract({ ...contract, clausulas: updated });
  };

  // Bulk Actions
  const enableAll = () => {
    const updated = clauses.map((c) => ({ ...c, enabled: true }));
    onChangeContract({ ...contract, clausulas: updated });
  };

  const disableNonEssential = () => {
    const updated = clauses.map((c) => ({ ...c, enabled: !!c.isRequired }));
    onChangeContract({ ...contract, clausulas: updated });
  };

  // Add Custom Clause Handler
  const handleAddCustomClause = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    const newClause: ContractClause = {
      id: `custom_${Date.now()}`,
      title: newTitle.trim(),
      category: newCategory,
      enabled: true,
      isRequired: false,
      isCustom: true,
      content: newContent.trim(),
    };

    // Inserir antes das disposições finais se houver, ou no fim
    const disposicoesIndex = clauses.findIndex((c) => c.id === 'das_disposicoes_gerais');
    let updatedClauses = [...clauses];
    if (disposicoesIndex !== -1) {
      updatedClauses.splice(disposicoesIndex, 0, newClause);
    } else {
      updatedClauses.push(newClause);
    }

    onChangeContract({ ...contract, clausulas: updatedClauses });
    setNewTitle('');
    setNewContent('');
    setShowAddModal(false);
    setExpandedClauseId(newClause.id);
  };

  // Save Modal Edit
  const handleSaveModalEdit = () => {
    if (!editingModalClause) return;
    const updated = clauses.map((c) => {
      if (c.id === editingModalClause.id) {
        return editingModalClause;
      }
      return c;
    });
    onChangeContract({ ...contract, clausulas: updated });
    setEditingModalClause(null);
  };

  // Filter Clauses
  const filteredClauses = clauses.filter((c) => {
    const matchesCategory = activeCategory === 'todas' || c.category === activeCategory;
    const matchesSearch =
      c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.content.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const activeCount = clauses.filter((c) => c.enabled).length;

  const insertVariableToken = (clauseId: string, token: string) => {
    const clause = clauses.find((c) => c.id === clauseId);
    if (!clause) return;
    const newContent = `${clause.content} ${token}`;
    updateClauseContent(clauseId, newContent);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Intro Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-slate-900 to-indigo-950 rounded-2xl p-6 text-white shadow-md flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <span className="text-blue-300 text-xs font-semibold uppercase tracking-wider">
            Passo 2 de 3 • Seleção & Personalização de Cláusulas
          </span>
          <h2 className="text-xl font-bold mt-1 text-white">
            Modelo Adaptado: Cláusulas do Contrato de Trabalho
          </h2>
          <p className="text-sm text-blue-100/90 mt-1 max-w-2xl">
            Todas as 24+ cláusulas do modelo de referência da empresa estão organizadas abaixo. Você pode <strong>editar o texto</strong> de qualquer cláusula, <strong>adicionar novas cláusulas</strong> personalizadas e ativar/desativar itens conforme necessário.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={onPrevStep}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-slate-800/80 hover:bg-slate-700 text-slate-200 text-sm font-medium rounded-xl transition-all cursor-pointer border border-slate-700"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar aos Dados</span>
          </button>

          <button
            onClick={onNextStep}
            id="btn-next-to-preview-top"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-500 hover:bg-blue-400 text-white text-sm font-semibold rounded-xl transition-all shadow-md shadow-blue-900/40 cursor-pointer"
          >
            <span>Visualizar & Assinar</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Control Bar: Filters, Search & Bulk Actions */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar cláusula (ex: sigilo, função, EPI, vigilância, danos, desconto)..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setShowAddModal(true)}
              id="btn-add-new-clause"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl shadow-xs transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>+ Acrescentar Nova Cláusula</span>
            </button>

            <button
              onClick={() => onOpenAiAssistant()}
              id="btn-ai-assist-general"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-semibold rounded-xl shadow-xs transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Criar com IA</span>
            </button>

            <div className="h-6 w-px bg-slate-200 hidden sm:block" />

            <button
              onClick={enableAll}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:text-blue-700 bg-slate-100 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
            >
              <CheckSquare className="w-3.5 h-3.5 text-emerald-600" />
              <span>Marcar Todas</span>
            </button>

            <button
              onClick={disableNonEssential}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:text-rose-700 bg-slate-100 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
            >
              <Square className="w-3.5 h-3.5 text-slate-400" />
              <span>Somente Essenciais</span>
            </button>
          </div>
        </div>

        {/* Categories Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar border-t border-slate-100 pt-3">
          {Object.entries(CATEGORY_LABELS).map(([catKey, catInfo]) => {
            const isSelected = activeCategory === catKey;
            const count = catKey === 'todas'
              ? clauses.length
              : clauses.filter((c) => c.category === catKey).length;

            if (count === 0 && catKey !== 'todas') return null;

            return (
              <button
                key={catKey}
                onClick={() => setActiveCategory(catKey)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-xs font-semibold'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                }`}
              >
                <span>{catInfo.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                    isSelected ? 'bg-blue-700 text-blue-100' : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Summary Counter Bar */}
      <div className="flex items-center justify-between px-2 text-xs text-slate-600">
        <div>
          Exibindo <strong>{filteredClauses.length}</strong> cláusulas | 
          <span className="text-emerald-700 font-semibold ml-1.5">
            {activeCount} incluídas no documento final
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Ativa no contrato
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300"></span> Desativada
          </span>
        </div>
      </div>

      {/* Clause Cards List */}
      <div className="space-y-3.5">
        {filteredClauses.map((clause, index) => {
          const globalIndex = clauses.findIndex((c) => c.id === clause.id);
          const isExpanded = expandedClauseId === clause.id;
          const isEditing = editingClauseId === clause.id;
          const previewInterpolated = interpolateVariables(clause.content, contract);

          return (
            <div
              key={clause.id}
              id={`clause-card-${clause.id}`}
              className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden ${
                clause.enabled
                  ? 'border-blue-300 shadow-xs ring-1 ring-blue-500/10'
                  : 'border-slate-200/90 bg-slate-50/50 opacity-75'
              }`}
            >
              {/* Card Header Row */}
              <div className="p-4 sm:p-5 flex items-start sm:items-center justify-between gap-3">
                
                {/* Left: Checkbox Toggle + Title + Badges */}
                <div className="flex items-start sm:items-center gap-3.5 flex-1 min-w-0">
                  
                  {/* Toggle Switch */}
                  <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-0.5 sm:mt-0">
                    <input
                      type="checkbox"
                      id={`checkbox-clause-${clause.id}`}
                      checked={clause.enabled}
                      onChange={() => toggleClause(clause.id)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>

                  {/* Title & Info */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">
                        Item {globalIndex + 2}:
                      </span>
                      <h4
                        onClick={() => setExpandedClauseId(isExpanded ? null : clause.id)}
                        className={`text-sm sm:text-base font-bold cursor-pointer transition-colors ${
                          clause.enabled ? 'text-slate-900 hover:text-blue-600' : 'text-slate-500'
                        }`}
                      >
                        {clause.title}
                      </h4>

                      {/* Status Badges */}
                      {clause.isRequired && (
                        <span className="px-2 py-0.5 text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200 rounded-md uppercase">
                          Obrigatória
                        </span>
                      )}
                      {clause.isCustom && (
                        <span className="px-2 py-0.5 text-[10px] font-bold bg-purple-50 text-purple-700 border border-purple-200 rounded-md">
                          Personalizada
                        </span>
                      )}
                      <span
                        className={`px-2 py-0.5 text-[10px] font-medium rounded-md ${
                          CATEGORY_LABELS[clause.category]?.color || 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {CATEGORY_LABELS[clause.category]?.label || clause.category}
                      </span>
                    </div>

                    {!isExpanded && (
                      <p className="text-xs text-slate-500 truncate mt-1 max-w-3xl">
                        {clause.content.replace(/\n/g, ' ')}
                      </p>
                    )}
                  </div>
                </div>

                {/* Right Actions */}
                <div className="flex items-center gap-1.5 shrink-0">
                  {/* Dedicated Direct Edit Button */}
                  <button
                    type="button"
                    onClick={() => {
                      setExpandedClauseId(clause.id);
                      setEditingClauseId(clause.id);
                    }}
                    title="Editar texto e título desta cláusula"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 text-xs font-semibold rounded-lg border border-slate-200 transition-colors cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-blue-600" />
                    <span className="hidden sm:inline">Editar</span>
                  </button>

                  {/* AI Refine Button */}
                  <button
                    onClick={() => onOpenAiAssistant(clause)}
                    title="Aprimorar redação com IA"
                    className="p-1.5 text-slate-500 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-purple-600" />
                  </button>

                  {/* Reorder Buttons */}
                  <div className="flex items-center bg-slate-100 rounded-lg p-0.5">
                    <button
                      onClick={() => moveClause(globalIndex, 'up')}
                      disabled={globalIndex === 0}
                      title="Mover para cima"
                      className="p-1 text-slate-500 hover:text-slate-900 disabled:opacity-30 disabled:hover:text-slate-500 rounded cursor-pointer"
                    >
                      <MoveUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => moveClause(globalIndex, 'down')}
                      disabled={globalIndex === clauses.length - 1}
                      title="Mover para baixo"
                      className="p-1 text-slate-500 hover:text-slate-900 disabled:opacity-30 disabled:hover:text-slate-500 rounded cursor-pointer"
                    >
                      <MoveDown className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Delete Custom Clause */}
                  {clause.isCustom && (
                    <button
                      onClick={() => removeClause(clause.id)}
                      title="Excluir cláusula"
                      className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}

                  {/* Expand / Collapse Button */}
                  <button
                    onClick={() => setExpandedClauseId(isExpanded ? null : clause.id)}
                    className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                  >
                    {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Expanded Details / Editor */}
              {isExpanded && (
                <div className="px-4 sm:px-6 pb-5 pt-2 border-t border-slate-100 bg-slate-50/50 space-y-4">
                  
                  {/* Mode Selector: Editar ou Ver com Variáveis */}
                  <div className="flex items-center justify-between pt-1 flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingClauseId(isEditing ? null : clause.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                          isEditing
                            ? 'bg-blue-600 text-white'
                            : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>{isEditing ? 'Visualizar Texto' : 'Editar Redação / Título'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenAiAssistant(clause)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-purple-700 bg-purple-100/70 hover:bg-purple-100 rounded-lg transition-colors cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Revisar com IA Jurídica</span>
                      </button>

                      {!clause.isCustom && (
                        <button
                          type="button"
                          onClick={() => resetToDefaultText(clause.id)}
                          title="Restaurar texto padrão da CLT/Modelo"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs text-slate-600 hover:text-slate-900 bg-white border border-slate-200 rounded-lg transition-colors cursor-pointer"
                        >
                          <RotateCcw className="w-3 h-3 text-slate-500" />
                          <span>Restaurar Padrão</span>
                        </button>
                      )}
                    </div>

                    <span className="text-[11px] text-slate-500 italic">
                      Marcadores como {'{{cargo}}'}, {'{{salario}}'} preenchem automaticamente os dados
                    </span>
                  </div>

                  {/* Editor or Preview */}
                  {isEditing ? (
                    <div className="space-y-3 bg-white p-4 rounded-xl border border-blue-200 shadow-2xs">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="sm:col-span-2">
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Título da Cláusula:
                          </label>
                          <input
                            type="text"
                            value={clause.title}
                            onChange={(e) => updateClauseTitle(clause.id, e.target.value)}
                            className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 font-semibold focus:border-blue-600"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Categoria:
                          </label>
                          <select
                            value={clause.category}
                            onChange={(e) => updateClauseCategory(clause.id, e.target.value as ClauseCategory)}
                            className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 focus:border-blue-600"
                          >
                            {Object.entries(CATEGORY_LABELS)
                              .filter(([k]) => k !== 'todas')
                              .map(([k, v]) => (
                                <option key={k} value={k}>
                                  {v.label}
                                </option>
                              ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Redação Completa da Cláusula (Caput e Parágrafos):
                        </label>
                        <textarea
                          rows={6}
                          value={clause.content}
                          onChange={(e) => updateClauseContent(clause.id, e.target.value)}
                          className="w-full px-3.5 py-2.5 bg-slate-50 focus:bg-white border border-slate-300 rounded-xl text-sm text-slate-900 font-mono leading-relaxed focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20"
                        />
                      </div>

                      {/* Variable Token Chips */}
                      <div>
                        <span className="text-[11px] font-medium text-slate-500 block mb-1.5">
                          Inserir marcador dinâmico no texto:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {[
                            '{{colaborador_nome}}',
                            '{{colaborador_cpf}}',
                            '{{empresa_razao_social}}',
                            '{{cargo}}',
                            '{{departamento}}',
                            '{{atribuicoes}}',
                            '{{salario_formatado}}',
                            '{{salario_extenso}}',
                            '{{jornada_semanal}}',
                            '{{horario_trabalho}}',
                            '{{observacoes_jornada}}',
                            '{{foro_cidade}}',
                          ].map((token) => (
                            <button
                              key={token}
                              type="button"
                              onClick={() => insertVariableToken(clause.id, token)}
                              className="text-[11px] px-2 py-0.5 bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200 rounded font-mono cursor-pointer transition-colors"
                            >
                              + {token}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
                      <div className="text-xs font-bold text-slate-800 uppercase tracking-wide border-b border-slate-100 pb-1">
                        Texto Final da Cláusula com Dados Preenchidos:
                      </div>
                      <div className="text-sm text-slate-800 leading-relaxed whitespace-pre-wrap font-serif">
                        {previewInterpolated}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Add Custom Clause Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 space-y-5 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
                  <Plus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-slate-900">
                    Acrescentar Nova Cláusula ao Contrato
                  </h3>
                  <p className="text-xs text-slate-500">
                    Defina o título, a categoria e a redação jurídica da cláusula adicional
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddCustomClause} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Título da Cláusula <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Ex: Do Plano de Saúde e Assistência Odontológica"
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-blue-600 font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Categoria:
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as ClauseCategory)}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-blue-600"
                  >
                    {Object.entries(CATEGORY_LABELS)
                      .filter(([k]) => k !== 'todas')
                      .map(([k, v]) => (
                        <option key={k} value={k}>
                          {v.label}
                        </option>
                      ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Texto Jurídico da Cláusula <span className="text-rose-500">*</span>
                </label>
                <textarea
                  required
                  rows={6}
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="Insira a redação completa da cláusula com Caput e Parágrafos..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-blue-600 leading-relaxed font-mono"
                />
              </div>

              {/* Dynamic Tokens Quick Chips */}
              <div>
                <span className="text-[11px] font-medium text-slate-500 block mb-1">
                  Adicionar marcadores dinâmicos rápidos:
                </span>
                <div className="flex flex-wrap gap-1">
                  {['{{colaborador_nome}}', '{{empresa_razao_social}}', '{{cargo}}', '{{salario_formatado}}', '{{foro_cidade}}'].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setNewContent((prev) => `${prev} ${t}`)}
                      className="text-[11px] px-2 py-0.5 bg-slate-100 hover:bg-blue-50 text-slate-700 rounded font-mono border border-slate-200 cursor-pointer"
                    >
                      + {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition-colors shadow-xs cursor-pointer"
                >
                  Inserir Cláusula no Contrato
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Navigation Footer */}
      <div className="flex items-center justify-between pt-6 border-t border-slate-200">
        <button
          onClick={onPrevStep}
          id="btn-prev-to-parties-bottom"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold rounded-xl transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar ao Passo 1: Dados</span>
        </button>

        <button
          onClick={onNextStep}
          id="btn-next-to-preview-bottom"
          className="inline-flex items-center gap-2 px-7 py-3 bg-blue-600 hover:bg-blue-500 text-white text-base font-semibold rounded-xl transition-all shadow-md shadow-blue-600/30 cursor-pointer"
        >
          <span>Avançar para Passo 3: Visualizar & Assinar ({activeCount} Cláusulas)</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
