import React, { useState } from 'react';
import { X, Clock, Plus, Trash2, Edit2, Check, Sparkles } from 'lucide-react';
import { JornadaTemplate, WorkModality } from '../types';

interface JornadaManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  jornadas: JornadaTemplate[];
  onSaveJornadas: (updated: JornadaTemplate[]) => void;
  onSelectJornada: (jornada: JornadaTemplate) => void;
  currentHorario?: string;
}

export const JornadaManagerModal: React.FC<JornadaManagerModalProps> = ({
  isOpen,
  onClose,
  jornadas,
  onSaveJornadas,
  onSelectJornada,
  currentHorario,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);

  const [formData, setFormData] = useState<JornadaTemplate>({
    id: '',
    nome: '',
    jornadaSemanal: '44 (quarenta e quatro) horas semanais',
    horarioTrabalho: '',
    modalidadePadrao: 'presencial',
    descricao: '',
  });

  if (!isOpen) return null;

  const handleStartCreate = () => {
    setFormData({
      id: `jornada_${Date.now()}`,
      nome: '',
      jornadaSemanal: '44 (quarenta e quatro) horas semanais',
      horarioTrabalho: 'de segunda a sexta-feira, das 08h00 às 18h00, com 1 (uma) hora de intervalo intrajornada para descanso e refeição',
      modalidadePadrao: 'presencial',
      descricao: '',
    });
    setEditingId(null);
    setIsCreatingNew(true);
  };

  const handleStartEdit = (item: JornadaTemplate) => {
    setFormData({ ...item });
    setEditingId(item.id);
    setIsCreatingNew(false);
  };

  const handleDelete = (id: string) => {
    if (jornadas.length <= 1) {
      alert('Você deve manter ao menos um padrão de jornada salvo.');
      return;
    }
    if (confirm('Deseja realmente remover esta jornada dos modelos salvos?')) {
      const filtered = jornadas.filter((j) => j.id !== id);
      onSaveJornadas(filtered);
      if (editingId === id) {
        setEditingId(null);
        setIsCreatingNew(false);
      }
    }
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nome.trim() || !formData.horarioTrabalho.trim()) {
      alert('Por favor, informe um título identificador e o texto do horário de trabalho.');
      return;
    }

    let updatedList: JornadaTemplate[] = [];
    if (isCreatingNew) {
      const newJornada: JornadaTemplate = {
        ...formData,
        id: formData.id || `jornada_${Date.now()}`,
      };
      updatedList = [newJornada, ...jornadas];
    } else if (editingId) {
      updatedList = jornadas.map((j) => (j.id === editingId ? { ...formData, id: editingId } : j));
    } else {
      updatedList = jornadas;
    }

    onSaveJornadas(updatedList);
    setIsCreatingNew(false);
    setEditingId(null);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600/30 border border-emerald-400/40 text-emerald-400 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">
                Jornadas & Horários Estabelecidos
              </h3>
              <p className="text-xs text-slate-300">
                Padrões de horários e escalas pré-definidos para preenchimento rápido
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
                {jornadas.length} Modelo(s) de Jornada Salvo(s)
              </span>
              <button
                type="button"
                onClick={handleStartCreate}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold shadow-xs cursor-pointer transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>Nova Jornada Padrão</span>
              </button>
            </div>
          )}

          {/* Form */}
          {(isCreatingNew || editingId) ? (
            <form onSubmit={handleSaveForm} className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-emerald-600" />
                  <span>{isCreatingNew ? 'Cadastrar Nova Jornada Padrão' : 'Editar Jornada Padrão'}</span>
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Nome Identificador do Modelo <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.nome}
                    onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                    placeholder="Ex: 44h Comercial - Seg a Sex (08h às 18h com 1h intervalo)"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm font-semibold text-slate-900 focus:border-emerald-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Carga Horária Semanal <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.jornadaSemanal}
                    onChange={(e) => setFormData({ ...formData, jornadaSemanal: e.target.value })}
                    placeholder="44 (quarenta e quatro) horas semanais"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 focus:border-emerald-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Modalidade Padrão
                  </label>
                  <select
                    value={formData.modalidadePadrao || 'presencial'}
                    onChange={(e) => setFormData({ ...formData, modalidadePadrao: e.target.value as WorkModality })}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 focus:border-emerald-600"
                  >
                    <option value="presencial">Presencial</option>
                    <option value="hibrido">Híbrido</option>
                    <option value="home_office">Home Office</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Texto Completo do Horário de Trabalho e Intervalo <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={formData.horarioTrabalho}
                    onChange={(e) => setFormData({ ...formData, horarioTrabalho: e.target.value })}
                    placeholder="de segunda a sexta-feira, das 08h00 às 18h00, com 1 (uma) hora de intervalo intrajornada..."
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 focus:border-emerald-600"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Descrição ou Observações Internas (Opcional)
                  </label>
                  <input
                    type="text"
                    value={formData.descricao || ''}
                    onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                    placeholder="Ex: Utilizado para equipe de operações da fábrica"
                    className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs text-slate-700"
                  />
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
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-xl shadow-xs cursor-pointer"
                >
                  {isCreatingNew ? 'Salvar Modelo de Jornada' : 'Atualizar Dados'}
                </button>
              </div>
            </form>
          ) : (
            /* Lista */
            <div className="grid grid-cols-1 gap-3">
              {jornadas.map((j) => {
                const isCurrent = currentHorario && currentHorario.trim() === j.horarioTrabalho.trim();
                return (
                  <div
                    key={j.id}
                    className={`p-4 rounded-xl border transition-all flex flex-col md:flex-row md:items-center md:justify-between gap-4 ${
                      isCurrent
                        ? 'bg-emerald-50/70 border-emerald-300 ring-1 ring-emerald-400/40'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-xs'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-slate-900">
                          {j.nome}
                        </span>
                        <span className="text-[11px] px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold">
                          {j.jornadaSemanal}
                        </span>
                        {isCurrent && (
                          <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-600 text-white font-semibold flex items-center gap-1">
                            <Check className="w-3 h-3" /> Aplicado
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed font-mono bg-slate-50 p-2 rounded-lg border border-slate-100">
                        {j.horarioTrabalho}
                      </p>
                      {j.descricao && (
                        <p className="text-[11px] text-slate-400 italic">
                          {j.descricao}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectJornada(j);
                          onClose();
                        }}
                        className="px-3 py-1.5 bg-slate-900 hover:bg-emerald-600 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                      >
                        Aplicar ao Contrato
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStartEdit(j)}
                        className="p-2 text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors cursor-pointer"
                        title="Editar Modelo"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(j.id)}
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                        title="Excluir Modelo"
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
          <span>Os modelos de jornada ficam salvos de forma permanente para agilizar a criação de novos contratos.</span>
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
