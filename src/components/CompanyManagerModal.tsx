import React, { useState } from 'react';
import { X, Building2, Plus, Trash2, Edit2, Check, Sparkles, MapPin, User, Shield } from 'lucide-react';
import { CompanyData } from '../types';
import { formatarCnpj, formatarCep, formatarCpf } from '../utils/contractFormatter';

interface CompanyManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  companies: CompanyData[];
  onSaveCompanies: (updated: CompanyData[]) => void;
  onSelectCompany: (company: CompanyData) => void;
  currentCompanyCnpj?: string;
}

export const CompanyManagerModal: React.FC<CompanyManagerModalProps> = ({
  isOpen,
  onClose,
  companies,
  onSaveCompanies,
  onSelectCompany,
  currentCompanyCnpj,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<CompanyData>({
    razaoSocial: '',
    nomeFantasia: '',
    cnpj: '',
    endereco: '',
    numero: '',
    complemento: '',
    bairro: '',
    cidade: 'São Paulo',
    uf: 'SP',
    cep: '',
    representanteNome: '',
    representanteCargo: 'Diretor / Administrador',
    representanteCpf: '',
    representanteRg: '',
    foroCidade: 'São Paulo',
    foroUf: 'SP',
  });

  const [isCreatingNew, setIsCreatingNew] = useState(false);

  if (!isOpen) return null;

  const handleStartCreate = () => {
    setFormData({
      id: `empresa_${Date.now()}`,
      razaoSocial: '',
      nomeFantasia: '',
      cnpj: '',
      endereco: '',
      numero: '',
      complemento: '',
      bairro: '',
      cidade: 'São Paulo',
      uf: 'SP',
      cep: '',
      representanteNome: '',
      representanteCargo: 'Diretor Geral',
      representanteCpf: '',
      representanteRg: '',
      foroCidade: 'São Paulo',
      foroUf: 'SP',
    });
    setEditingId(null);
    setIsCreatingNew(true);
  };

  const handleStartEdit = (comp: CompanyData) => {
    setFormData({ ...comp });
    setEditingId(comp.id || `empresa_${Date.now()}`);
    setIsCreatingNew(false);
  };

  const handleDelete = (id?: string) => {
    if (!id) return;
    if (companies.length <= 1) {
      alert('Você deve manter pelo menos uma empresa cadastrada.');
      return;
    }
    if (confirm('Deseja realmente remover esta empresa do cadastro salvo?')) {
      const filtered = companies.filter((c) => c.id !== id);
      onSaveCompanies(filtered);
      if (editingId === id) {
        setEditingId(null);
        setIsCreatingNew(false);
      }
    }
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.razaoSocial.trim() || !formData.cnpj.trim()) {
      alert('Por favor, informe ao menos a Razão Social e o CNPJ da empresa.');
      return;
    }

    let updatedList: CompanyData[] = [];
    if (isCreatingNew) {
      const newCompany: CompanyData = {
        ...formData,
        id: formData.id || `empresa_${Date.now()}`,
      };
      updatedList = [newCompany, ...companies];
    } else if (editingId) {
      updatedList = companies.map((c) => (c.id === editingId ? { ...formData, id: editingId } : c));
    } else {
      updatedList = companies;
    }

    onSaveCompanies(updatedList);
    setIsCreatingNew(false);
    setEditingId(null);
  };

  const updateFormField = (field: keyof CompanyData, value: string) => {
    let formatted = value;
    if (field === 'cnpj') formatted = formatarCnpj(value);
    if (field === 'cep') formatted = formatarCep(value);
    if (field === 'representanteCpf') formatted = formatarCpf(value);

    setFormData((prev) => ({
      ...prev,
      [field]: formatted,
    }));
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600/30 border border-blue-400/40 text-blue-400 flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">
                Empresas Cadastradas (Razão Social Fixa)
              </h3>
              <p className="text-xs text-slate-300">
                Gerencie as empresas e seus dados para preenchimento com 1 clique nos contratos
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

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          
          {/* Top Actions */}
          {!isCreatingNew && !editingId && (
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                {companies.length} Empresa(s) Cadastrada(s)
              </span>
              <button
                type="button"
                onClick={handleStartCreate}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-semibold shadow-xs cursor-pointer transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>Adicionar Nova Empresa</span>
              </button>
            </div>
          )}

          {/* Form for Creating / Editing */}
          {(isCreatingNew || editingId) ? (
            <form onSubmit={handleSaveForm} className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-blue-600" />
                  <span>{isCreatingNew ? 'Cadastrar Nova Empresa' : 'Editar Dados da Empresa'}</span>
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
                    Razão Social <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.razaoSocial}
                    onChange={(e) => updateFormField('razaoSocial', e.target.value)}
                    placeholder="Ex: TM MÁQUINAS E EQUIPAMENTOS LTDA"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 font-semibold focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    CNPJ <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.cnpj}
                    onChange={(e) => updateFormField('cnpj', e.target.value)}
                    placeholder="00.000.000/0000-00"
                    maxLength={18}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm font-mono text-slate-900 focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Nome Fantasia
                  </label>
                  <input
                    type="text"
                    value={formData.nomeFantasia || ''}
                    onChange={(e) => updateFormField('nomeFantasia', e.target.value)}
                    placeholder="Ex: TM Máquinas"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 focus:border-blue-600"
                  />
                </div>

                {/* Endereço */}
                <div className="md:col-span-2 pt-2 border-t border-slate-200">
                  <span className="text-xs font-bold text-slate-600 uppercase tracking-wider block mb-2">
                    Endereço da Sede
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                    <div className="md:col-span-3">
                      <label className="block text-[11px] font-medium text-slate-600 mb-1">Logradouro (Rua/Av/Rodovia)</label>
                      <input
                        type="text"
                        value={formData.endereco}
                        onChange={(e) => updateFormField('endereco', e.target.value)}
                        placeholder="Avenida das Indústrias"
                        className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-600 mb-1">Número</label>
                      <input
                        type="text"
                        value={formData.numero}
                        onChange={(e) => updateFormField('numero', e.target.value)}
                        placeholder="1500"
                        className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-600 mb-1">Complemento</label>
                      <input
                        type="text"
                        value={formData.complemento || ''}
                        onChange={(e) => updateFormField('complemento', e.target.value)}
                        placeholder="Galpão 03"
                        className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-600 mb-1">Bairro</label>
                      <input
                        type="text"
                        value={formData.bairro}
                        onChange={(e) => updateFormField('bairro', e.target.value)}
                        placeholder="Distrito Industrial"
                        className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-600 mb-1">Cidade</label>
                      <input
                        type="text"
                        value={formData.cidade}
                        onChange={(e) => updateFormField('cidade', e.target.value)}
                        placeholder="São Paulo"
                        className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-600 mb-1">UF / CEP</label>
                      <div className="flex gap-1.5">
                        <input
                          type="text"
                          value={formData.uf}
                          onChange={(e) => updateFormField('uf', e.target.value.toUpperCase())}
                          placeholder="SP"
                          maxLength={2}
                          className="w-1/3 px-2 py-1.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 uppercase"
                        />
                        <input
                          type="text"
                          value={formData.cep}
                          onChange={(e) => updateFormField('cep', e.target.value)}
                          placeholder="01310-200"
                          maxLength={9}
                          className="w-2/3 px-2 py-1.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 font-mono"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Representante */}
                <div className="md:col-span-2 pt-2 border-t border-slate-200">
                  <span className="text-xs font-bold text-slate-600 uppercase tracking-wider block mb-2">
                    Representante Legal Padrão
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-medium text-slate-600 mb-1">Nome do Representante</label>
                      <input
                        type="text"
                        value={formData.representanteNome}
                        onChange={(e) => updateFormField('representanteNome', e.target.value)}
                        placeholder="Carlos Alberto Mendonça"
                        className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-600 mb-1">Cargo</label>
                      <input
                        type="text"
                        value={formData.representanteCargo}
                        onChange={(e) => updateFormField('representanteCargo', e.target.value)}
                        placeholder="Diretor Geral"
                        className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-600 mb-1">CPF</label>
                      <input
                        type="text"
                        value={formData.representanteCpf}
                        onChange={(e) => updateFormField('representanteCpf', e.target.value)}
                        placeholder="000.000.000-00"
                        maxLength={14}
                        className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-sm font-mono text-slate-900"
                      />
                    </div>
                  </div>
                </div>

                {/* Foro */}
                <div className="md:col-span-2 pt-2 border-t border-slate-200">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-medium text-slate-600 mb-1">Foro Comarca (Cidade)</label>
                      <input
                        type="text"
                        value={formData.foroCidade || formData.cidade}
                        onChange={(e) => updateFormField('foroCidade', e.target.value)}
                        placeholder="São Paulo"
                        className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-600 mb-1">UF do Foro</label>
                      <input
                        type="text"
                        value={formData.foroUf || formData.uf}
                        onChange={(e) => updateFormField('foroUf', e.target.value.toUpperCase())}
                        placeholder="SP"
                        maxLength={2}
                        className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 uppercase"
                      />
                    </div>
                  </div>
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
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl shadow-xs cursor-pointer"
                >
                  {isCreatingNew ? 'Salvar Empresa' : 'Atualizar Dados'}
                </button>
              </div>
            </form>
          ) : (
            /* Lista de Empresas */
            <div className="grid grid-cols-1 gap-3">
              {companies.map((comp) => {
                const isCurrent = currentCompanyCnpj && comp.cnpj.replace(/\D/g, '') === currentCompanyCnpj.replace(/\D/g, '');
                return (
                  <div
                    key={comp.id || comp.cnpj}
                    className={`p-4 rounded-xl border transition-all flex flex-col md:flex-row md:items-center md:justify-between gap-4 ${
                      isCurrent
                        ? 'bg-blue-50/70 border-blue-300 ring-1 ring-blue-400/40'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-xs'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-slate-900">
                          {comp.razaoSocial}
                        </span>
                        {comp.nomeFantasia && (
                          <span className="text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-medium">
                            {comp.nomeFantasia}
                          </span>
                        )}
                        {isCurrent && (
                          <span className="text-[11px] px-2 py-0.5 rounded-full bg-blue-600 text-white font-semibold flex items-center gap-1">
                            <Check className="w-3 h-3" /> Em Uso
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-500 flex flex-wrap items-center gap-x-4 gap-y-1">
                        <span><strong>CNPJ:</strong> {comp.cnpj}</span>
                        <span><strong>Cidade:</strong> {comp.cidade}/{comp.uf}</span>
                        <span><strong>Rep:</strong> {comp.representanteNome} ({comp.representanteCargo})</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectCompany(comp);
                          onClose();
                        }}
                        className="px-3 py-1.5 bg-slate-900 hover:bg-blue-600 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                      >
                        Utilizar no Contrato
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStartEdit(comp)}
                        className="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                        title="Editar Empresa"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(comp.id)}
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                        title="Excluir Empresa"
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
          <span>Os dados ficam salvos de forma permanente neste navegador.</span>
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
