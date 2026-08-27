import React, { useState } from 'react';
import { X, Briefcase, Plus, Trash2, Edit2, Check, DollarSign, Building2, FileText } from 'lucide-react';
import { CargoTemplate, WorkModality } from '../types';
import { formatarMoeda } from '../utils/contractFormatter';

interface CargoManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  cargos: CargoTemplate[];
  onSaveCargos: (updated: CargoTemplate[]) => void;
  onSelectCargo: (cargo: CargoTemplate) => void;
  currentCargoName?: string;
}

export const CargoManagerModal: React.FC<CargoManagerModalProps> = ({
  isOpen,
  onClose,
  cargos,
  onSaveCargos,
  onSelectCargo,
  currentCargoName,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);

  const [formData, setFormData] = useState<CargoTemplate>({
    id: '',
    cargo: '',
    departamento: 'Operacional',
    atribuicoes: '',
    salarioSugerido: 3000,
    modalidadeSugerida: 'presencial',
  });

  if (!isOpen) return null;

  const handleStartCreate = () => {
    setFormData({
      id: `cargo_${Date.now()}`,
      cargo: '',
      departamento: 'Operações e Produção',
      atribuicoes: '',
      salarioSugerido: 3000,
      modalidadeSugerida: 'presencial',
    });
    setEditingId(null);
    setIsCreatingNew(true);
  };

  const handleStartEdit = (item: CargoTemplate) => {
    setFormData({ ...item });
    setEditingId(item.id || item.cargo);
    setIsCreatingNew(false);
  };

  const handleDelete = (idOrCargo: string) => {
    if (cargos.length <= 1) {
      alert('Você deve manter ao menos um cargo cadastrado.');
      return;
    }
    if (confirm('Deseja realmente remover este cargo e suas atribuições do banco de dados?')) {
      const filtered = cargos.filter((c) => (c.id || c.cargo) !== idOrCargo);
      onSaveCargos(filtered);
      if (editingId === idOrCargo) {
        setEditingId(null);
        setIsCreatingNew(false);
      }
    }
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.cargo.trim() || !formData.atribuicoes.trim()) {
      alert('Por favor, informe a Denominação do Cargo e o Detalhamento das Atribuições.');
      return;
    }

    let updatedList: CargoTemplate[] = [];
    if (isCreatingNew) {
      const newItem: CargoTemplate = {
        ...formData,
        id: formData.id || `cargo_${Date.now()}`,
      };
      updatedList = [newItem, ...cargos];
    } else if (editingId) {
      updatedList = cargos.map((c) =>
        (c.id || c.cargo) === editingId ? { ...formData, id: c.id || editingId } : c
      );
    } else {
      updatedList = cargos;
    }

    onSaveCargos(updatedList);
    setIsCreatingNew(false);
    setEditingId(null);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-600/30 border border-amber-400/40 text-amber-400 flex items-center justify-center">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">
                Banco de Cargos, Funções & Atribuições
              </h3>
              <p className="text-xs text-slate-300">
                Ao selecionar um cargo no contrato, todas as atribuições e dados são carregados automaticamente
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          
          {!isCreatingNew && !editingId && (
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                {cargos.length} Cargo(s) Cadastrado(s)
              </span>
              <button
                type="button"
                onClick={handleStartCreate}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-amber-600 hover:bg-amber-500 text-white rounded-xl text-xs font-semibold shadow-xs cursor-pointer transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>Novo Cargo / Função</span>
              </button>
            </div>
          )}

          {/* Form */}
          {(isCreatingNew || editingId) ? (
            <form onSubmit={handleSaveForm} className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-amber-600" />
                  <span>{isCreatingNew ? 'Cadastrar Novo Cargo com Atribuições' : 'Editar Cargo & Atribuições'}</span>
                </h4>
                <button
                  type="button"
                  onClick={() => {
                    setIsCreatingNew(false);
                    setEditingId(null);
                  }}
                  className="text-xs text-slate-500 hover:text-slate-800 cursor-pointer font-medium"
                >
                  Cancelar
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Denominação do Cargo / Função <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.cargo}
                    onChange={(e) => setFormData({ ...formData, cargo: e.target.value })}
                    placeholder="Ex: Operador(a) de Torno CNC"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm font-semibold text-slate-900 focus:border-amber-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Departamento / Setor
                  </label>
                  <input
                    type="text"
                    value={formData.departamento}
                    onChange={(e) => setFormData({ ...formData, departamento: e.target.value })}
                    placeholder="Ex: Produção e Usinagem"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm text-slate-900"
                  />
                </div>

                <div className="md:col-span-3">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Descrição Detalhada das Atribuições & Responsabilidades <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.atribuicoes}
                    onChange={(e) => setFormData({ ...formData, atribuicoes: e.target.value })}
                    placeholder="Descreva minuciosamente as responsabilidades que serão inseridas na Cláusula 1ª do contrato de trabalho..."
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 leading-relaxed focus:border-amber-600"
                  />
                  <p className="text-[11px] text-slate-500 mt-1">
                    Este texto será automaticamente injetado na Cláusula do Objeto Contratual quando o cargo for selecionado.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Salário Base Sugerido (R$)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="50"
                    value={formData.salarioSugerido || 0}
                    onChange={(e) => setFormData({ ...formData, salarioSugerido: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm font-mono text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Regime Sugerido
                  </label>
                  <select
                    value={formData.modalidadeSugerida || 'presencial'}
                    onChange={(e) => setFormData({ ...formData, modalidadeSugerida: e.target.value as WorkModality })}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm text-slate-900"
                  >
                    <option value="presencial">Presencial</option>
                    <option value="hibrido">Híbrido</option>
                    <option value="home_office">Home Office</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => {
                    setIsCreatingNew(false);
                    setEditingId(null);
                  }}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold rounded-xl shadow-xs cursor-pointer"
                >
                  {isCreatingNew ? 'Salvar Novo Cargo' : 'Atualizar Cargo'}
                </button>
              </div>
            </form>
          ) : (
            /* Lista */
            <div className="grid grid-cols-1 gap-3">
              {cargos.map((item) => {
                const isCurrent = currentCargoName && item.cargo.toLowerCase() === currentCargoName.toLowerCase();
                const itemId = item.id || item.cargo;

                return (
                  <div
                    key={itemId}
                    className={`p-4 rounded-xl border transition-all flex flex-col md:flex-row md:items-start md:justify-between gap-4 ${
                      isCurrent
                        ? 'bg-amber-50/70 border-amber-300 ring-1 ring-amber-400/40'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-xs'
                    }`}
                  >
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-sm text-slate-900">
                          {item.cargo}
                        </span>
                        <span className="text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium flex items-center gap-1">
                          <Building2 className="w-3 h-3 text-slate-500" />
                          {item.departamento}
                        </span>
                        {item.salarioSugerido > 0 && (
                          <span className="text-xs px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-mono font-medium flex items-center gap-0.5">
                            <DollarSign className="w-3 h-3" />
                            {formatarMoeda(item.salarioSugerido)}
                          </span>
                        )}
                        {isCurrent && (
                          <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-600 text-white font-semibold flex items-center gap-1">
                            <Check className="w-3 h-3" /> Selecionado no Contrato
                          </span>
                        )}
                      </div>
                      
                      {/* Atribuições preview */}
                      <div className="text-xs text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-200/70 leading-relaxed flex items-start gap-2">
                        <FileText className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-slate-800">Atribuições: </strong>
                          <span>{item.atribuicoes}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectCargo(item);
                          onClose();
                        }}
                        className="px-3 py-1.5 bg-slate-900 hover:bg-amber-600 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                      >
                        Carregar no Contrato
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStartEdit(item)}
                        className="p-2 text-slate-500 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors cursor-pointer"
                        title="Editar Cargo"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(itemId)}
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                        title="Excluir Cargo"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>O banco de dados de cargos agiliza o preenchimento automático das atribuições em novos contratos.</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg font-semibold cursor-pointer"
          >
            Fechar
          </button>
        </div>

      </div>
    </div>
  );
};
