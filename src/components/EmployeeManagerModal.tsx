import React, { useState } from 'react';
import { X, User, Plus, Trash2, Edit2, Check, Phone, Mail, MapPin, Briefcase } from 'lucide-react';
import { EmployeeData } from '../types';
import { formatarCpf, formatarCep, formatarTelefone } from '../utils/contractFormatter';

interface EmployeeManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  employees: EmployeeData[];
  onSaveEmployees: (updated: EmployeeData[]) => void;
  onSelectEmployee: (employee: EmployeeData) => void;
  currentCpf?: string;
}

export const EmployeeManagerModal: React.FC<EmployeeManagerModalProps> = ({
  isOpen,
  onClose,
  employees,
  onSaveEmployees,
  onSelectEmployee,
  currentCpf,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);

  const [formData, setFormData] = useState<EmployeeData>({
    id: '',
    nome: '',
    cpf: '',
    rg: '',
    rgOrgao: 'SSP/SP',
    ctpsNumero: '',
    ctpsSerie: '',
    ctpsUf: 'SP',
    pis: '',
    estadoCivil: 'solteiro(a)',
    nacionalidade: 'brasileiro(a)',
    profissao: '',
    email: '',
    telefone: '',
    endereco: '',
    numero: '',
    complemento: '',
    bairro: '',
    cidade: 'São Paulo',
    uf: 'SP',
    cep: '',
  });

  if (!isOpen) return null;

  const handleStartCreate = () => {
    setFormData({
      id: `emp_${Date.now()}`,
      nome: '',
      cpf: '',
      rg: '',
      rgOrgao: 'SSP/SP',
      ctpsNumero: '',
      ctpsSerie: '',
      ctpsUf: 'SP',
      pis: '',
      estadoCivil: 'solteiro(a)',
      nacionalidade: 'brasileiro(a)',
      profissao: '',
      email: '',
      telefone: '',
      endereco: '',
      numero: '',
      complemento: '',
      bairro: '',
      cidade: 'São Paulo',
      uf: 'SP',
      cep: '',
    });
    setEditingId(null);
    setIsCreatingNew(true);
  };

  const handleStartEdit = (emp: EmployeeData) => {
    setFormData({ ...emp });
    setEditingId(emp.id || emp.cpf);
    setIsCreatingNew(false);
  };

  const handleDelete = (idOrCpf: string) => {
    if (employees.length <= 1) {
      alert('Você deve manter ao menos um colaborador salvo no cadastro.');
      return;
    }
    if (confirm('Deseja realmente remover este colaborador do cadastro?')) {
      const filtered = employees.filter((e) => (e.id || e.cpf) !== idOrCpf);
      onSaveEmployees(filtered);
      if (editingId === idOrCpf) {
        setEditingId(null);
        setIsCreatingNew(false);
      }
    }
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nome.trim() || !formData.cpf.trim()) {
      alert('Por favor, informe o Nome Completo e o CPF do colaborador.');
      return;
    }

    let updatedList: EmployeeData[] = [];
    if (isCreatingNew) {
      const newEmp: EmployeeData = {
        ...formData,
        id: formData.id || `emp_${Date.now()}`,
      };
      updatedList = [newEmp, ...employees];
    } else if (editingId) {
      updatedList = employees.map((emp) =>
        (emp.id || emp.cpf) === editingId ? { ...formData, id: emp.id || editingId } : emp
      );
    } else {
      updatedList = employees;
    }

    onSaveEmployees(updatedList);
    setIsCreatingNew(false);
    setEditingId(null);
  };

  const currentCpfClean = currentCpf ? currentCpf.replace(/\D/g, '') : '';

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600/30 border border-blue-400/40 text-blue-400 flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">
                Cadastro de Empregados & Colaboradores
              </h3>
              <p className="text-xs text-slate-300">
                Banco de dados permanente para preenchimento rápido em novos contratos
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
                {employees.length} Empregado(s) Cadastrado(s)
              </span>
              <button
                type="button"
                onClick={handleStartCreate}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-semibold shadow-xs cursor-pointer transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>Novo Empregado</span>
              </button>
            </div>
          )}

          {/* Form */}
          {(isCreatingNew || editingId) ? (
            <form onSubmit={handleSaveForm} className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                  <User className="w-4 h-4 text-blue-600" />
                  <span>{isCreatingNew ? 'Cadastrar Novo Empregado' : 'Editar Dados do Empregado'}</span>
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
                    Nome Completo <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.nome}
                    onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                    placeholder="Ex: Mariana Fernandes de Oliveira"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm font-semibold text-slate-900 focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    CPF <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.cpf}
                    onChange={(e) => setFormData({ ...formData, cpf: formatarCpf(e.target.value) })}
                    placeholder="000.000.000-00"
                    maxLength={14}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm font-mono text-slate-900 focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    RG
                  </label>
                  <input
                    type="text"
                    value={formData.rg}
                    onChange={(e) => setFormData({ ...formData, rg: e.target.value })}
                    placeholder="34.567.890-1"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Órgão Emissor
                  </label>
                  <input
                    type="text"
                    value={formData.rgOrgao}
                    onChange={(e) => setFormData({ ...formData, rgOrgao: e.target.value })}
                    placeholder="SSP/SP"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Estado Civil
                  </label>
                  <select
                    value={formData.estadoCivil}
                    onChange={(e) => setFormData({ ...formData, estadoCivil: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm text-slate-900"
                  >
                    <option value="solteiro(a)">Solteiro(a)</option>
                    <option value="casado(a)">Casado(a)</option>
                    <option value="em união estável">União Estável</option>
                    <option value="divorciado(a)">Divorciado(a)</option>
                    <option value="viúvo(a)">Viúvo(a)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    CTPS Número
                  </label>
                  <input
                    type="text"
                    value={formData.ctpsNumero || ''}
                    onChange={(e) => setFormData({ ...formData, ctpsNumero: e.target.value })}
                    placeholder="458921"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm font-mono text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    CTPS Série
                  </label>
                  <input
                    type="text"
                    value={formData.ctpsSerie || ''}
                    onChange={(e) => setFormData({ ...formData, ctpsSerie: e.target.value })}
                    placeholder="0040"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm font-mono text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Nacionalidade
                  </label>
                  <input
                    type="text"
                    value={formData.nacionalidade}
                    onChange={(e) => setFormData({ ...formData, nacionalidade: e.target.value })}
                    placeholder="brasileiro(a)"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Profissão / Função
                  </label>
                  <input
                    type="text"
                    value={formData.profissao}
                    onChange={(e) => setFormData({ ...formData, profissao: e.target.value })}
                    placeholder="Operadora de Produção"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    E-mail
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="mariana@email.com"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Telefone / WhatsApp
                  </label>
                  <input
                    type="text"
                    value={formData.telefone}
                    onChange={(e) => setFormData({ ...formData, telefone: formatarTelefone(e.target.value) })}
                    placeholder="(11) 98765-4321"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm text-slate-900"
                  />
                </div>

                {/* Endereço */}
                <div className="md:col-span-3 pt-2 border-t border-slate-200">
                  <span className="text-xs font-semibold text-slate-600 uppercase tracking-wider block mb-2">
                    Endereço Residencial
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                    <div className="md:col-span-2">
                      <label className="block text-[11px] font-medium text-slate-600 mb-1">Rua / Avenida</label>
                      <input
                        type="text"
                        value={formData.endereco}
                        onChange={(e) => setFormData({ ...formData, endereco: e.target.value })}
                        placeholder="Rua das Palmeiras"
                        className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-600 mb-1">Número</label>
                      <input
                        type="text"
                        value={formData.numero}
                        onChange={(e) => setFormData({ ...formData, numero: e.target.value })}
                        placeholder="450"
                        className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-600 mb-1">Complemento</label>
                      <input
                        type="text"
                        value={formData.complemento || ''}
                        onChange={(e) => setFormData({ ...formData, complemento: e.target.value })}
                        placeholder="Apto 32B"
                        className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-600 mb-1">Bairro</label>
                      <input
                        type="text"
                        value={formData.bairro}
                        onChange={(e) => setFormData({ ...formData, bairro: e.target.value })}
                        placeholder="Pinheiros"
                        className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-600 mb-1">Cidade</label>
                      <input
                        type="text"
                        value={formData.cidade}
                        onChange={(e) => setFormData({ ...formData, cidade: e.target.value })}
                        placeholder="São Paulo"
                        className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-600 mb-1">UF</label>
                      <input
                        type="text"
                        value={formData.uf}
                        onChange={(e) => setFormData({ ...formData, uf: e.target.value.toUpperCase() })}
                        placeholder="SP"
                        maxLength={2}
                        className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 uppercase"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-600 mb-1">CEP</label>
                      <input
                        type="text"
                        value={formData.cep}
                        onChange={(e) => setFormData({ ...formData, cep: formatarCep(e.target.value) })}
                        placeholder="05422-000"
                        maxLength={9}
                        className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-sm font-mono text-slate-900"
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
                  {isCreatingNew ? 'Salvar Novo Empregado' : 'Atualizar Dados'}
                </button>
              </div>
            </form>
          ) : (
            /* Lista */
            <div className="grid grid-cols-1 gap-3">
              {employees.map((emp) => {
                const isCurrent = currentCpfClean && emp.cpf.replace(/\D/g, '') === currentCpfClean;
                const empId = emp.id || emp.cpf;

                return (
                  <div
                    key={empId}
                    className={`p-4 rounded-xl border transition-all flex flex-col md:flex-row md:items-center md:justify-between gap-4 ${
                      isCurrent
                        ? 'bg-blue-50/70 border-blue-300 ring-1 ring-blue-400/40'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-xs'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-slate-900">
                          {emp.nome}
                        </span>
                        <span className="text-xs px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-mono font-medium">
                          CPF: {emp.cpf}
                        </span>
                        {isCurrent && (
                          <span className="text-[11px] px-2 py-0.5 rounded-full bg-blue-600 text-white font-semibold flex items-center gap-1">
                            <Check className="w-3 h-3" /> Selecionado
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 pt-1">
                        {emp.profissao && (
                          <span className="flex items-center gap-1">
                            <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                            {emp.profissao}
                          </span>
                        )}
                        {emp.telefone && (
                          <span className="flex items-center gap-1">
                            <Phone className="w-3.5 h-3.5 text-slate-400" />
                            {emp.telefone}
                          </span>
                        )}
                        {emp.email && (
                          <span className="flex items-center gap-1">
                            <Mail className="w-3.5 h-3.5 text-slate-400" />
                            {emp.email}
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          {emp.cidade}/{emp.uf}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectEmployee(emp);
                          onClose();
                        }}
                        className="px-3 py-1.5 bg-slate-900 hover:bg-blue-600 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                      >
                        Carregar no Contrato
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStartEdit(emp)}
                        className="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                        title="Editar Empregado"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(empId)}
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                        title="Excluir Empregado"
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
          <span>Os dados dos empregados ficam salvos de forma permanente para reutilização em futuros contratos.</span>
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
