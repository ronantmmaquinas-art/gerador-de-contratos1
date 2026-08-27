import React, { useState } from 'react';
import { 
  Building2, 
  User, 
  Briefcase, 
  Clock, 
  ArrowRight, 
  MapPin, 
  ShieldCheck, 
  Save, 
  Settings, 
  Plus, 
  Check, 
  Calendar,
  Sparkles,
  Layers,
  FileCheck,
  Laptop,
  Users
} from 'lucide-react';
import { FullContract, WorkModality, PaymentFrequency, CompanyData, JornadaTemplate, EmployeeData } from '../types';
import { 
  formatarCpf, 
  formatarCnpj, 
  formatarCep, 
  formatarTelefone, 
  numeroParaExtenso, 
  formatarMoeda 
} from '../utils/contractFormatter';
import { 
  getSavedCompanies, 
  saveCompaniesToStorage, 
  getSavedJornadas, 
  saveJornadasToStorage,
  getSavedEmployees,
  saveEmployeesToStorage,
  getSavedCargos,
  saveCargosToStorage,
  CargoTemplate
} from '../data/persistentTemplates';
import { CompanyManagerModal } from './CompanyManagerModal';
import { JornadaManagerModal } from './JornadaManagerModal';
import { EmployeeManagerModal } from './EmployeeManagerModal';
import { CargoManagerModal } from './CargoManagerModal';

interface Step1PartyDataProps {
  contract: FullContract;
  onChangeContract: (updated: FullContract) => void;
  onNextStep: () => void;
}

export const Step1PartyData: React.FC<Step1PartyDataProps> = ({
  contract,
  onChangeContract,
  onNextStep,
}) => {
  // Persistent Companies State
  const [savedCompanies, setSavedCompanies] = useState<CompanyData[]>(() => getSavedCompanies());
  const [isCompanyModalOpen, setIsCompanyModalOpen] = useState(false);

  // Persistent Employees State
  const [savedEmployees, setSavedEmployees] = useState<EmployeeData[]>(() => getSavedEmployees());
  const [isEmployeeModalOpen, setIsEmployeeModalOpen] = useState(false);

  // Persistent Jornadas State
  const [savedJornadas, setSavedJornadas] = useState<JornadaTemplate[]>(() => getSavedJornadas());
  const [isJornadaModalOpen, setIsJornadaModalOpen] = useState(false);

  // Persistent Cargos State
  const [savedCargos, setSavedCargos] = useState<CargoTemplate[]>(() => getSavedCargos());
  const [isCargoModalOpen, setIsCargoModalOpen] = useState(false);

  // Status feedback toast
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  const showFeedback = (msg: string) => {
    setFeedbackMessage(msg);
    setTimeout(() => {
      setFeedbackMessage(null);
    }, 3500);
  };

  // --- Empresa Handlers ---
  const updateEmpresa = (field: string, value: string) => {
    let formattedVal = value;
    if (field === 'cnpj') formattedVal = formatarCnpj(value);
    if (field === 'cep') formattedVal = formatarCep(value);
    if (field === 'representanteCpf') formattedVal = formatarCpf(value);

    onChangeContract({
      ...contract,
      empresa: {
        ...contract.empresa,
        [field]: formattedVal,
      },
    });
  };

  const handleSelectCompany = (comp: CompanyData) => {
    onChangeContract({
      ...contract,
      empresa: {
        ...comp,
      },
    });
    showFeedback(`Empresa "${comp.razaoSocial}" aplicada ao contrato!`);
  };

  const handleSaveCurrentCompany = () => {
    if (!contract.empresa.razaoSocial.trim() || !contract.empresa.cnpj.trim()) {
      alert('Preencha a Razão Social e o CNPJ da empresa para salvar no cadastro.');
      return;
    }

    const currentCnpjClean = contract.empresa.cnpj.replace(/\D/g, '');
    const existingIndex = savedCompanies.findIndex(
      (c) => c.cnpj.replace(/\D/g, '') === currentCnpjClean
    );

    let updated: CompanyData[];
    if (existingIndex !== -1) {
      updated = [...savedCompanies];
      updated[existingIndex] = {
        ...contract.empresa,
        id: savedCompanies[existingIndex].id || `empresa_${Date.now()}`,
      };
      showFeedback(`Empresa "${contract.empresa.razaoSocial}" atualizada com sucesso!`);
    } else {
      const newCompany: CompanyData = {
        ...contract.empresa,
        id: `empresa_${Date.now()}`,
      };
      updated = [newCompany, ...savedCompanies];
      showFeedback(`Empresa "${contract.empresa.razaoSocial}" cadastrada e salva para futuros contratos!`);
    }

    setSavedCompanies(updated);
    saveCompaniesToStorage(updated);
  };

  // --- Colaborador Handlers ---
  const updateColaborador = (field: string, value: string) => {
    let formattedVal = value;
    if (field === 'cpf') formattedVal = formatarCpf(value);
    if (field === 'cep') formattedVal = formatarCep(value);
    if (field === 'telefone') formattedVal = formatarTelefone(value);

    onChangeContract({
      ...contract,
      colaborador: {
        ...contract.colaborador,
        [field]: formattedVal,
      },
    });
  };

  const handleSelectEmployee = (emp: EmployeeData) => {
    onChangeContract({
      ...contract,
      colaborador: {
        ...emp,
      },
    });
    showFeedback(`Colaborador(a) "${emp.nome}" aplicado(a) ao contrato!`);
  };

  const handleSaveCurrentEmployee = () => {
    if (!contract.colaborador.nome.trim() || !contract.colaborador.cpf.trim()) {
      alert('Preencha ao menos o Nome Completo e o CPF do colaborador para salvar no cadastro.');
      return;
    }

    const currentCpfClean = contract.colaborador.cpf.replace(/\D/g, '');
    const existingIndex = savedEmployees.findIndex(
      (e) => e.cpf.replace(/\D/g, '') === currentCpfClean
    );

    let updated: EmployeeData[];
    if (existingIndex !== -1) {
      updated = [...savedEmployees];
      updated[existingIndex] = {
        ...contract.colaborador,
        id: savedEmployees[existingIndex].id || `emp_${Date.now()}`,
      };
      showFeedback(`Colaborador(a) "${contract.colaborador.nome}" atualizado(a) com sucesso!`);
    } else {
      const newEmp: EmployeeData = {
        ...contract.colaborador,
        id: `emp_${Date.now()}`,
      };
      updated = [newEmp, ...savedEmployees];
      showFeedback(`Colaborador(a) "${contract.colaborador.nome}" salvo(a) no banco de dados!`);
    }

    setSavedEmployees(updated);
    saveEmployeesToStorage(updated);
  };

  // --- Detalhes Contratuais Handlers ---
  const updateDetalhes = (field: string, value: any) => {
    const updatedDetalhes = {
      ...contract.detalhes,
      [field]: value,
    };

    if (field === 'salario') {
      const numVal = parseFloat(value) || 0;
      updatedDetalhes.salario = numVal;
      updatedDetalhes.salarioExtenso = numeroParaExtenso(numVal);
    }

    if (field === 'diasExperiencia') {
      const dias = parseInt(value) || 90;
      updatedDetalhes.diasExperiencia = dias;
      if (contract.detalhes.dataInicio) {
        const start = new Date(contract.detalhes.dataInicio + 'T12:00:00');
        start.setDate(start.getDate() + dias);
        updatedDetalhes.dataFim = start.toISOString().split('T')[0];
      }
    }

    if (field === 'dataInicio') {
      if (contract.detalhes.tipo === 'clt_experiencia') {
        const dias = contract.detalhes.diasExperiencia || 90;
        const start = new Date(value + 'T12:00:00');
        start.setDate(start.getDate() + dias);
        updatedDetalhes.dataFim = start.toISOString().split('T')[0];
      }
    }

    onChangeContract({
      ...contract,
      detalhes: updatedDetalhes,
    });
  };

  // --- Jornada Handlers ---
  const handleSelectJornada = (j: JornadaTemplate) => {
    onChangeContract({
      ...contract,
      detalhes: {
        ...contract.detalhes,
        jornadaSemanal: j.jornadaSemanal,
        horarioTrabalho: j.horarioTrabalho,
        modalidade: j.modalidadePadrao || contract.detalhes.modalidade,
      },
    });
    showFeedback(`Jornada "${j.nome}" aplicada com sucesso!`);
  };

  const handleSaveCurrentJornada = () => {
    if (!contract.detalhes.horarioTrabalho.trim()) {
      alert('Informe o horário de trabalho para salvar como modelo padrão.');
      return;
    }

    const nomeSugerido = `${contract.detalhes.jornadaSemanal} - ${contract.detalhes.horarioTrabalho.slice(0, 35)}...`;
    const newJornada: JornadaTemplate = {
      id: `jornada_${Date.now()}`,
      nome: prompt('Digite um nome para identificar este padrão de jornada:', nomeSugerido) || nomeSugerido,
      jornadaSemanal: contract.detalhes.jornadaSemanal,
      horarioTrabalho: contract.detalhes.horarioTrabalho,
      modalidadePadrao: contract.detalhes.modalidade,
    };

    const updated = [newJornada, ...savedJornadas];
    setSavedJornadas(updated);
    saveJornadasToStorage(updated);
    showFeedback(`Jornada salva permanentemente nos modelos cadastrados!`);
  };

  // --- Cargo & Atribuições Handlers ---
  const handleSelectCargo = (ct: CargoTemplate) => {
    const matchedJornada = ct.jornadaId ? savedJornadas.find((j) => j.id === ct.jornadaId) : undefined;
    
    onChangeContract({
      ...contract,
      detalhes: {
        ...contract.detalhes,
        cargo: ct.cargo,
        departamento: ct.departamento || contract.detalhes.departamento,
        atribuicoes: ct.atribuicoes,
        salario: ct.salarioSugerido > 0 ? ct.salarioSugerido : contract.detalhes.salario,
        salarioExtenso: ct.salarioSugerido > 0 ? numeroParaExtenso(ct.salarioSugerido) : contract.detalhes.salarioExtenso,
        modalidade: ct.modalidadeSugerida || contract.detalhes.modalidade,
        jornadaSemanal: matchedJornada ? matchedJornada.jornadaSemanal : contract.detalhes.jornadaSemanal,
        horarioTrabalho: matchedJornada ? matchedJornada.horarioTrabalho : contract.detalhes.horarioTrabalho,
      },
    });
    showFeedback(`Cargo "${ct.cargo}" e suas atribuições foram carregados com sucesso!`);
  };

  const handleSaveCurrentCargo = () => {
    if (!contract.detalhes.cargo.trim() || !contract.detalhes.atribuicoes.trim()) {
      alert('Informe a Denominação do Cargo e as Atribuições para salvar no banco de dados.');
      return;
    }

    const existingIndex = savedCargos.findIndex(
      (c) => c.cargo.trim().toLowerCase() === contract.detalhes.cargo.trim().toLowerCase()
    );

    let updated: CargoTemplate[];
    if (existingIndex !== -1) {
      updated = [...savedCargos];
      updated[existingIndex] = {
        ...savedCargos[existingIndex],
        cargo: contract.detalhes.cargo,
        departamento: contract.detalhes.departamento || 'Operacional',
        atribuicoes: contract.detalhes.atribuicoes,
        salarioSugerido: contract.detalhes.salario,
        modalidadeSugerida: contract.detalhes.modalidade,
      };
      showFeedback(`Cargo "${contract.detalhes.cargo}" e atribuições atualizados no banco de dados!`);
    } else {
      const newCargo: CargoTemplate = {
        id: `cargo_${Date.now()}`,
        cargo: contract.detalhes.cargo,
        departamento: contract.detalhes.departamento || 'Geral',
        atribuicoes: contract.detalhes.atribuicoes,
        salarioSugerido: contract.detalhes.salario,
        modalidadeSugerida: contract.detalhes.modalidade,
      };
      updated = [newCargo, ...savedCargos];
      showFeedback(`Cargo "${contract.detalhes.cargo}" e atribuições salvos com sucesso!`);
    }

    setSavedCargos(updated);
    saveCargosToStorage(updated);
  };

  // Find currently matched company / employee if any
  const currentCompanyCnpjClean = contract.empresa.cnpj ? contract.empresa.cnpj.replace(/\D/g, '') : '';
  const currentSavedCompany = savedCompanies.find(
    (c) => c.cnpj.replace(/\D/g, '') === currentCompanyCnpjClean
  );

  const currentEmployeeCpfClean = contract.colaborador.cpf ? contract.colaborador.cpf.replace(/\D/g, '') : '';
  const currentSavedEmployee = savedEmployees.find(
    (e) => e.cpf.replace(/\D/g, '') === currentEmployeeCpfClean
  );

  const currentSavedCargo = savedCargos.find(
    (c) => c.cargo.trim().toLowerCase() === contract.detalhes.cargo.trim().toLowerCase()
  );

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      
      {/* Toast Feedback */}
      {feedbackMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-xl shadow-2xl border border-slate-700 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-3 duration-300">
          <Check className="w-5 h-5 text-emerald-400" />
          <span className="text-sm font-medium">{feedbackMessage}</span>
        </div>
      )}

      {/* Intro Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 rounded-2xl p-6 text-white shadow-md flex flex-col md:flex-row md:items-center md:justify-between gap-4 border border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-blue-400 text-xs font-bold uppercase tracking-wider bg-blue-500/10 px-2.5 py-1 rounded-md border border-blue-500/20">
              Passo 1 de 3
            </span>
            <span className="text-xs text-slate-300">
              Dados do Empregador, Colaborador e Contratação
            </span>
          </div>
          <h2 className="text-xl font-bold mt-2 text-white">
            Preencha os Dados para o Contrato de Trabalho
          </h2>
          <p className="text-sm text-slate-300 mt-1 max-w-2xl">
            Selecione a empresa cadastrada (Razão Social fixa), o empregado salvo, o cargo com atribuições automáticas e a jornada já estabelecida.
          </p>
        </div>
        <button
          onClick={onNextStep}
          id="btn-next-to-clauses-top"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-xl transition-all shadow-md shadow-blue-900/40 cursor-pointer self-start md:self-auto shrink-0"
        >
          <span>Ir para Cláusulas</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* SELEÇÃO DO TIPO DE CONTRATO (ESTRITAMENTE AS 2 OPÇÕES CLT) */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-blue-600" />
              <span>Modalidade do Contrato CLT</span>
            </h3>
            <p className="text-xs text-slate-500">
              Selecione se o contrato terá período de teste/experiência ou será por prazo indeterminado desde o início
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          {/* Opção 1: Experiência */}
          <div
            onClick={() => updateDetalhes('tipo', 'clt_experiencia')}
            className={`p-5 rounded-xl border-2 transition-all cursor-pointer relative flex flex-col justify-between ${
              contract.detalhes.tipo === 'clt_experiencia'
                ? 'border-blue-600 bg-blue-50/50 shadow-sm'
                : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    id="radio-tipo-experiencia"
                    name="tipo-contrato"
                    checked={contract.detalhes.tipo === 'clt_experiencia'}
                    onChange={() => updateDetalhes('tipo', 'clt_experiencia')}
                    className="w-4 h-4 text-blue-600 text-sm focus:ring-blue-500"
                  />
                  <label htmlFor="radio-tipo-experiencia" className="font-bold text-sm text-slate-900 cursor-pointer">
                    Contrato de Experiência
                  </label>
                </div>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  Período probatório inicial de até 90 dias (art. 443 e 445 da CLT), com conversão automática para prazo indeterminado caso não haja rescisão.
                </p>
              </div>
            </div>

            {contract.detalhes.tipo === 'clt_experiencia' && (
              <div className="mt-4 pt-3 border-t border-blue-200 flex flex-wrap items-center gap-3">
                <span className="text-xs font-semibold text-blue-900">Duração do Período de Teste:</span>
                <div className="flex gap-2">
                  {[45, 90].map((dias) => (
                    <button
                      key={dias}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        updateDetalhes('diasExperiencia', dias);
                      }}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                        (contract.detalhes.diasExperiencia || 90) === dias
                          ? 'bg-blue-600 text-white shadow-2xs'
                          : 'bg-white border border-blue-300 text-blue-800 hover:bg-blue-100'
                      }`}
                    >
                      {dias} Dias
                    </button>
                  ))}
                </div>
                {contract.detalhes.dataFim && (
                  <span className="text-xs text-blue-700 font-medium">
                    (Término previsto: {contract.detalhes.dataFim.split('-').reverse().join('/')})
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Opção 2: Prazo Indeterminado */}
          <div
            onClick={() => updateDetalhes('tipo', 'clt_indeterminado')}
            className={`p-5 rounded-xl border-2 transition-all cursor-pointer relative flex flex-col justify-between ${
              contract.detalhes.tipo === 'clt_indeterminado'
                ? 'border-blue-600 bg-blue-50/50 shadow-sm'
                : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    id="radio-tipo-indeterminado"
                    name="tipo-contrato"
                    checked={contract.detalhes.tipo === 'clt_indeterminado'}
                    onChange={() => updateDetalhes('tipo', 'clt_indeterminado')}
                    className="w-4 h-4 text-blue-600 text-sm focus:ring-blue-500"
                  />
                  <label htmlFor="radio-tipo-indeterminado" className="font-bold text-sm text-slate-900 cursor-pointer">
                    Contrato por Prazo Indeterminado
                  </label>
                </div>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  Contratação definitiva direta sob o regime CLT sem prazo final estipulado, com todas as garantias trabalhistas e aviso prévio recíproco.
                </p>
              </div>
            </div>

            {contract.detalhes.tipo === 'clt_indeterminado' && (
              <div className="mt-4 pt-3 border-t border-blue-200 flex items-center gap-2 text-xs text-blue-800 font-medium">
                <ShieldCheck className="w-4 h-4 text-blue-600" />
                <span>Vigência por prazo indeterminado a partir da data de admissão.</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* BLOCO 1: DADOS DA EMPRESA / RAZÃO SOCIAL FIXA */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            
            {/* Header da Empresa */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 gap-2">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    1. Razão Social & Dados da Empresa
                  </h3>
                  <p className="text-xs text-slate-500">
                    Empresas salvas e fixas para reutilização sem recadastro
                  </p>
                </div>
              </div>

              {/* Botões de Ação Rápida */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsCompanyModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                  title="Gerenciar lista de empresas salvas"
                >
                  <Settings className="w-3.5 h-3.5" />
                  <span>Gerenciar Empresas</span>
                </button>
              </div>
            </div>

            {/* BARRA DE SELEÇÃO RÁPIDA DE EMPRESA CADASTRADA */}
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-3.5 rounded-xl border border-indigo-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex-1">
                <label className="block text-[11px] font-bold text-indigo-900 uppercase tracking-wider mb-1">
                  🏢 Selecionar Empresa Cadastrada:
                </label>
                <select
                  value={currentSavedCompany?.cnpj || ''}
                  onChange={(e) => {
                    const selected = savedCompanies.find((c) => c.cnpj === e.target.value);
                    if (selected) handleSelectCompany(selected);
                  }}
                  className="w-full px-3 py-1.5 bg-white border border-indigo-200 rounded-lg text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">-- Escolha uma Empresa Salva --</option>
                  {savedCompanies.map((c) => (
                    <option key={c.id || c.cnpj} value={c.cnpj}>
                      {c.razaoSocial} (CNPJ: {c.cnpj})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex sm:flex-col gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleSaveCurrentCompany}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold shadow-2xs transition-all cursor-pointer"
                  title="Salvar os dados digitados abaixo no cadastro fixo de empresas"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Salvar Empresa</span>
                </button>
              </div>
            </div>

            {/* Formulário de Campos da Empresa */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Razão Social (Nome Oficial) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  id="input-empresa-razao-social"
                  value={contract.empresa.razaoSocial}
                  onChange={(e) => updateEmpresa('razaoSocial', e.target.value)}
                  placeholder="Ex: TM MÁQUINAS E EQUIPAMENTOS LTDA"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-indigo-600 focus:ring-2 focus:ring-indigo-500/20 transition-all font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  CNPJ <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  id="input-empresa-cnpj"
                  value={contract.empresa.cnpj}
                  onChange={(e) => updateEmpresa('cnpj', e.target.value)}
                  placeholder="00.000.000/0000-00"
                  maxLength={18}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-indigo-600 focus:ring-2 focus:ring-indigo-500/20 transition-all font-mono font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nome Fantasia
                </label>
                <input
                  type="text"
                  value={contract.empresa.nomeFantasia || ''}
                  onChange={(e) => updateEmpresa('nomeFantasia', e.target.value)}
                  placeholder="Ex: TM Máquinas"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-indigo-600 transition-all"
                />
              </div>

              {/* Representante Legal */}
              <div className="md:col-span-2 pt-2 border-t border-slate-100">
                <span className="text-xs font-semibold text-slate-600 uppercase tracking-wider block mb-2">
                  Representante Legal da Empresa
                </span>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="md:col-span-2">
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">Nome do Representante</label>
                    <input
                      type="text"
                      value={contract.empresa.representanteNome}
                      onChange={(e) => updateEmpresa('representanteNome', e.target.value)}
                      placeholder="Carlos Alberto Mendonça"
                      className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:bg-white focus:border-indigo-600"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">Cargo</label>
                    <input
                      type="text"
                      value={contract.empresa.representanteCargo}
                      onChange={(e) => updateEmpresa('representanteCargo', e.target.value)}
                      placeholder="Diretor Geral"
                      className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:bg-white focus:border-indigo-600"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">CPF</label>
                    <input
                      type="text"
                      value={contract.empresa.representanteCpf}
                      onChange={(e) => updateEmpresa('representanteCpf', e.target.value)}
                      placeholder="000.000.000-00"
                      maxLength={14}
                      className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-sm font-mono text-slate-900 focus:bg-white focus:border-indigo-600"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">Foro Comarca (Cidade)</label>
                    <input
                      type="text"
                      value={contract.empresa.foroCidade}
                      onChange={(e) => updateEmpresa('foroCidade', e.target.value)}
                      placeholder="São Paulo"
                      className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:bg-white focus:border-indigo-600"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">UF Foro</label>
                    <input
                      type="text"
                      value={contract.empresa.foroUf}
                      onChange={(e) => updateEmpresa('foroUf', e.target.value.toUpperCase())}
                      placeholder="SP"
                      maxLength={2}
                      className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 uppercase focus:bg-white focus:border-indigo-600"
                    />
                  </div>
                </div>
              </div>

              {/* Endereço Sede */}
              <div className="md:col-span-2 pt-2 border-t border-slate-100">
                <span className="text-xs font-semibold text-slate-600 uppercase tracking-wider block mb-2">
                  Endereço da Sede
                </span>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                  <div className="md:col-span-3">
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">Logradouro</label>
                    <input
                      type="text"
                      value={contract.empresa.endereco}
                      onChange={(e) => updateEmpresa('endereco', e.target.value)}
                      placeholder="Avenida das Indústrias"
                      className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">Número</label>
                    <input
                      type="text"
                      value={contract.empresa.numero}
                      onChange={(e) => updateEmpresa('numero', e.target.value)}
                      placeholder="1500"
                      className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">Complemento / Galpão</label>
                    <input
                      type="text"
                      value={contract.empresa.complemento || ''}
                      onChange={(e) => updateEmpresa('complemento', e.target.value)}
                      placeholder="Galpão 03"
                      className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">Bairro</label>
                    <input
                      type="text"
                      value={contract.empresa.bairro}
                      onChange={(e) => updateEmpresa('bairro', e.target.value)}
                      placeholder="Distrito Industrial"
                      className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">Cidade / UF</label>
                    <div className="flex gap-1.5">
                      <input
                        type="text"
                        value={contract.empresa.cidade}
                        onChange={(e) => updateEmpresa('cidade', e.target.value)}
                        placeholder="São Paulo"
                        className="w-3/4 px-2 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900"
                      />
                      <input
                        type="text"
                        value={contract.empresa.uf}
                        onChange={(e) => updateEmpresa('uf', e.target.value.toUpperCase())}
                        placeholder="SP"
                        maxLength={2}
                        className="w-1/4 px-1.5 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 uppercase text-center"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">CEP</label>
                    <input
                      type="text"
                      value={contract.empresa.cep}
                      onChange={(e) => updateEmpresa('cep', e.target.value)}
                      placeholder="01310-200"
                      maxLength={9}
                      className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 font-mono"
                    />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* BLOCO 2: DADOS DO COLABORADOR COM BANCO DE DADOS E SALVAMENTO */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            
            {/* Header do Colaborador */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 gap-2">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    2. Dados do Colaborador / Empregado
                  </h3>
                  <p className="text-xs text-slate-500">
                    Informações da pessoa física com opção de salvar no cadastro permanente
                  </p>
                </div>
              </div>

              {/* Botões de Ação Rápida */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsEmployeeModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                  title="Gerenciar lista de empregados salvos"
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Gerenciar Empregados</span>
                </button>
              </div>
            </div>

            {/* BARRA DE SELEÇÃO RÁPIDA DE EMPREGADO CADASTRADO */}
            <div className="bg-gradient-to-r from-blue-50 to-sky-50 p-3.5 rounded-xl border border-blue-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex-1">
                <label className="block text-[11px] font-bold text-blue-900 uppercase tracking-wider mb-1">
                  👤 Selecionar Empregado Salvo no Cadastro:
                </label>
                <select
                  value={currentSavedEmployee?.cpf || ''}
                  onChange={(e) => {
                    const selected = savedEmployees.find((emp) => emp.cpf === e.target.value);
                    if (selected) handleSelectEmployee(selected);
                  }}
                  className="w-full px-3 py-1.5 bg-white border border-blue-200 rounded-lg text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">-- Escolha um Empregado Cadastrado --</option>
                  {savedEmployees.map((emp) => (
                    <option key={emp.id || emp.cpf} value={emp.cpf}>
                      {emp.nome} (CPF: {emp.cpf})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex sm:flex-col gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleSaveCurrentEmployee}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold shadow-2xs transition-all cursor-pointer"
                  title="Salvar os dados digitados do empregado no cadastro permanente"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Salvar Empregado</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nome Completo do Colaborador <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  id="input-colaborador-nome"
                  value={contract.colaborador.nome}
                  onChange={(e) => updateColaborador('nome', e.target.value)}
                  placeholder="Ex: Mariana Fernandes de Oliveira"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20 transition-all font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  CPF <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  id="input-colaborador-cpf"
                  value={contract.colaborador.cpf}
                  onChange={(e) => updateColaborador('cpf', e.target.value)}
                  placeholder="000.000.000-00"
                  maxLength={14}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20 transition-all font-mono font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  RG & Órgão Emissor
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    id="input-colaborador-rg"
                    value={contract.colaborador.rg}
                    onChange={(e) => updateColaborador('rg', e.target.value)}
                    placeholder="34.567.890-1"
                    className="w-2/3 px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-blue-600"
                  />
                  <input
                    type="text"
                    id="input-colaborador-rg-orgao"
                    value={contract.colaborador.rgOrgao}
                    onChange={(e) => updateColaborador('rgOrgao', e.target.value)}
                    placeholder="SSP/SP"
                    className="w-1/3 px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  CTPS (Carteira de Trabalho / Série)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    id="input-colaborador-ctps"
                    value={contract.colaborador.ctpsNumero || ''}
                    onChange={(e) => updateColaborador('ctpsNumero', e.target.value)}
                    placeholder="Nº 458921"
                    className="w-1/2 px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 font-mono"
                  />
                  <input
                    type="text"
                    id="input-colaborador-ctps-serie"
                    value={contract.colaborador.ctpsSerie || ''}
                    onChange={(e) => updateColaborador('ctpsSerie', e.target.value)}
                    placeholder="Série 0040"
                    className="w-1/2 px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Estado Civil
                </label>
                <select
                  id="select-colaborador-estado-civil"
                  value={contract.colaborador.estadoCivil}
                  onChange={(e) => updateColaborador('estadoCivil', e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-blue-600"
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
                  Nacionalidade
                </label>
                <input
                  type="text"
                  value={contract.colaborador.nacionalidade}
                  onChange={(e) => updateColaborador('nacionalidade', e.target.value)}
                  placeholder="brasileiro(a)"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Telefone / WhatsApp
                </label>
                <input
                  type="text"
                  value={contract.colaborador.telefone}
                  onChange={(e) => updateColaborador('telefone', e.target.value)}
                  placeholder="(11) 98765-4321"
                  maxLength={15}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  E-mail
                </label>
                <input
                  type="email"
                  value={contract.colaborador.email}
                  onChange={(e) => updateColaborador('email', e.target.value)}
                  placeholder="mariana.oliveira@email.com"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900"
                />
              </div>

              {/* Endereço Colaborador */}
              <div className="md:col-span-2 pt-2 border-t border-slate-100">
                <span className="text-xs font-semibold text-slate-600 uppercase tracking-wider block mb-2">
                  Endereço Residencial do Colaborador
                </span>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                  <div className="md:col-span-3">
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">Logradouro (Rua/Av)</label>
                    <input
                      type="text"
                      value={contract.colaborador.endereco}
                      onChange={(e) => updateColaborador('endereco', e.target.value)}
                      placeholder="Rua das Palmeiras"
                      className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">Número</label>
                    <input
                      type="text"
                      value={contract.colaborador.numero}
                      onChange={(e) => updateColaborador('numero', e.target.value)}
                      placeholder="450"
                      className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">Bairro</label>
                    <input
                      type="text"
                      value={contract.colaborador.bairro}
                      onChange={(e) => updateColaborador('bairro', e.target.value)}
                      placeholder="Pinheiros"
                      className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">Cidade</label>
                    <input
                      type="text"
                      value={contract.colaborador.cidade}
                      onChange={(e) => updateColaborador('cidade', e.target.value)}
                      placeholder="São Paulo"
                      className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">UF</label>
                    <input
                      type="text"
                      value={contract.colaborador.uf}
                      onChange={(e) => updateColaborador('uf', e.target.value.toUpperCase())}
                      placeholder="SP"
                      maxLength={2}
                      className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 uppercase text-center"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">CEP</label>
                    <input
                      type="text"
                      value={contract.colaborador.cep}
                      onChange={(e) => updateColaborador('cep', e.target.value)}
                      placeholder="05422-000"
                      maxLength={9}
                      className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 font-mono"
                    />
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>

      {/* BLOCO 3: CARGO COM ATRIBUIÇÕES AUTOMÁTICAS E JORNADA ESTABELECIDA */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-6">
        
        {/* Header do Bloco 3 */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 gap-2">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                3. Cargo, Atribuições & Jornada Estabelecida
              </h3>
              <p className="text-xs text-slate-500">
                Banco de dados de cargos com carregamento automático de atribuições e jornadas pré-definidas
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setIsCargoModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
              title="Gerenciar banco de cargos e atribuições"
            >
              <Briefcase className="w-3.5 h-3.5 text-amber-600" />
              <span>Gerenciar Cargos & Atribuições</span>
            </button>

            <button
              type="button"
              onClick={() => setIsJornadaModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
              title="Gerenciar jornadas cadastradas"
            >
              <Clock className="w-3.5 h-3.5 text-emerald-600" />
              <span>Gerenciar Jornadas Salvas</span>
            </button>
          </div>
        </div>

        {/* BARRAS DE SELEÇÃO RÁPIDA: CARGO & JORNADA */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* BARRA DE SELEÇÃO RÁPIDA DE CARGO */}
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-4 rounded-xl border border-amber-200 flex flex-col justify-between gap-3">
            <div>
              <label className="block text-xs font-bold text-amber-950 uppercase tracking-wider mb-1 flex items-center justify-between">
                <span>📋 Selecionar Cargo / Função Cadastrada:</span>
                <span className="text-[10px] text-amber-700 font-normal">Carrega atribuições automaticamente</span>
              </label>
              <select
                value={currentSavedCargo?.id || ''}
                onChange={(e) => {
                  const selected = savedCargos.find((c) => c.id === e.target.value || c.cargo === e.target.value);
                  if (selected) handleSelectCargo(selected);
                }}
                className="w-full px-3 py-2 bg-white border border-amber-300 rounded-xl text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-amber-500"
              >
                <option value="">-- Selecione o Cargo para Carregar Atribuições --</option>
                {savedCargos.map((c) => (
                  <option key={c.id || c.cargo} value={c.id || c.cargo}>
                    {c.cargo} ({c.departamento})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-[11px] text-amber-800 font-medium italic">
                Ao selecionar, preenche automaticamente o campo de atribuições.
              </span>
              <button
                type="button"
                onClick={handleSaveCurrentCargo}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-xs font-semibold shadow-2xs transition-all cursor-pointer"
                title="Salvar o cargo e atribuições digitados no banco de dados permanente"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Salvar Cargo</span>
              </button>
            </div>
          </div>

          {/* BARRA DE SELEÇÃO RÁPIDA DE JORNADA */}
          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-4 rounded-xl border border-emerald-200 flex flex-col justify-between gap-3">
            <div>
              <label className="block text-xs font-bold text-emerald-950 uppercase tracking-wider mb-1 flex items-center justify-between">
                <span>⏰ Selecionar Jornada Estabelecida / Salva:</span>
                <span className="text-[10px] text-emerald-700 font-normal">Horários e escalas CLT</span>
              </label>
              <select
                value={savedJornadas.find((j) => j.horarioTrabalho.trim() === contract.detalhes.horarioTrabalho.trim())?.id || ''}
                onChange={(e) => {
                  const selected = savedJornadas.find((j) => j.id === e.target.value);
                  if (selected) handleSelectJornada(selected);
                }}
                className="w-full px-3 py-2 bg-white border border-emerald-300 rounded-xl text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-emerald-500"
              >
                <option value="">-- Escolha um Modelo de Horário Pré-Estabelecido --</option>
                {savedJornadas.map((j) => (
                  <option key={j.id} value={j.id}>
                    {j.nome} ({j.jornadaSemanal})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-[11px] text-emerald-800 font-medium italic">
                Evita digitar escalas e intervalos a cada contratação.
              </span>
              <button
                type="button"
                onClick={handleSaveCurrentJornada}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded-lg text-xs font-semibold shadow-2xs transition-all cursor-pointer"
                title="Salvar a jornada e horário atual nos modelos permanentes"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Salvar Jornada</span>
              </button>
            </div>
          </div>

        </div>

        {/* Sugestões Rápidas de Cargos Salvos */}
        <div className="flex items-center gap-2 flex-wrap text-xs bg-slate-50 p-3 rounded-xl border border-slate-200/80">
          <span className="text-slate-600 font-semibold flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Cargos Rápidos:
          </span>
          {savedCargos.map((ct) => (
            <button
              key={ct.id || ct.cargo}
              type="button"
              onClick={() => handleSelectCargo(ct)}
              className="px-2.5 py-1 bg-white hover:bg-amber-50 border border-slate-300 hover:border-amber-400 text-slate-700 hover:text-amber-800 rounded-lg text-[11px] font-medium transition-colors cursor-pointer flex items-center gap-1"
            >
              <span>+ {ct.cargo}</span>
            </button>
          ))}
        </div>

        {/* Campos de Cargo, Salário e Jornada */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Cargo / Função <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              id="input-detalhes-cargo"
              value={contract.detalhes.cargo}
              onChange={(e) => updateDetalhes('cargo', e.target.value)}
              placeholder="Ex: Operador(a) de Produção"
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-amber-600 focus:ring-2 focus:ring-amber-500/20 font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Departamento / Setor
            </label>
            <input
              type="text"
              value={contract.detalhes.departamento || ''}
              onChange={(e) => updateDetalhes('departamento', e.target.value)}
              placeholder="Ex: Operações e Manutenção"
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-amber-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Data de Início (Admissão) <span className="text-rose-500">*</span>
            </label>
            <input
              type="date"
              id="input-detalhes-data-inicio"
              value={contract.detalhes.dataInicio}
              onChange={(e) => updateDetalhes('dataInicio', e.target.value)}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-blue-600 font-medium"
            />
          </div>

          {/* Atribuições com destaque */}
          <div className="md:col-span-3">
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-semibold text-slate-700">
                Atribuições e Responsabilidades da Função (Cláusula 1ª) <span className="text-rose-500">*</span>
              </label>
              <span className="text-[11px] text-slate-500">
                Atualizado automaticamente ao trocar o cargo no seletor acima
              </span>
            </div>
            <textarea
              id="textarea-detalhes-atribuicoes"
              rows={3}
              value={contract.detalhes.atribuicoes}
              onChange={(e) => updateDetalhes('atribuicoes', e.target.value)}
              placeholder="Descreva minuciosamente as tarefas e responsabilidades principais do cargo que constarão no contrato..."
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-amber-600 focus:ring-2 focus:ring-amber-500/20 leading-relaxed"
            />
          </div>

          {/* Salário */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-slate-700">
                Remuneração Salarial (R$) <span className="text-rose-500">*</span>
              </label>
              <span className="text-emerald-700 font-bold text-sm">
                {formatarMoeda(contract.detalhes.salario)}
              </span>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 font-semibold text-sm">
                R$
              </div>
              <input
                type="number"
                id="input-detalhes-salario"
                value={contract.detalhes.salario || ''}
                onChange={(e) => updateDetalhes('salario', e.target.value)}
                placeholder="3500"
                className="w-full pl-10 pr-3.5 py-2 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 font-bold focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 font-mono"
              />
            </div>
            <p className="text-[11px] text-slate-500 mt-1 italic truncate" title={contract.detalhes.salarioExtenso}>
              Extenso: {contract.detalhes.salarioExtenso || numeroParaExtenso(contract.detalhes.salario)}
            </p>
          </div>

          {/* Frequência e Dia de Pagamento */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Frequência de Pagamento
            </label>
            <select
              value={contract.detalhes.frequenciaPagamento}
              onChange={(e) => updateDetalhes('frequenciaPagamento', e.target.value as PaymentFrequency)}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 focus:border-blue-600"
            >
              <option value="mensal">Mensal (Padrão CLT)</option>
              <option value="quinzenal">Quinzenal</option>
              <option value="horista">Por Hora Trabalhada</option>
            </select>
            <input
              type="text"
              value={contract.detalhes.diaPagamento}
              onChange={(e) => updateDetalhes('diaPagamento', e.target.value)}
              placeholder="Ex: 5º dia útil do mês subsequente"
              className="w-full mt-2 px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs text-slate-800"
            />
          </div>

          {/* Regime de Trabalho (Home Office, Híbrido, Presencial - sem ajuda de custo) */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Regime de Trabalho
            </label>
            <div className="grid grid-cols-3 gap-1.5 mt-1">
              {[
                { id: 'presencial', label: 'Presencial' },
                { id: 'hibrido', label: 'Híbrido' },
                { id: 'home_office', label: 'Home Office' },
              ].map((mod) => {
                const isSelected = 
                  contract.detalhes.modalidade === mod.id || 
                  (mod.id === 'home_office' && contract.detalhes.modalidade === 'remoto');

                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => updateDetalhes('modalidade', mod.id as WorkModality)}
                    className={`py-2 px-1 rounded-lg text-xs transition-all cursor-pointer text-center font-medium ${
                      isSelected
                        ? 'bg-blue-600 text-white shadow-2xs font-bold'
                        : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {mod.label}
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-slate-500 mt-2">
              {contract.detalhes.modalidade === 'presencial' && 'Atividades 100% presenciais na sede da empresa.'}
              {contract.detalhes.modalidade === 'hibrido' && 'Alternância entre trabalho presencial e Home Office.'}
              {(contract.detalhes.modalidade === 'home_office' || contract.detalhes.modalidade === 'remoto') && 'Atividades desempenhadas integralmente em Home Office.'}
            </p>
          </div>

          {/* Jornada Semanal & Horários */}
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Horário de Trabalho e Intervalo Intrajornada <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={contract.detalhes.horarioTrabalho}
              onChange={(e) => updateDetalhes('horarioTrabalho', e.target.value)}
              placeholder="de segunda a sexta-feira, das 08h00 às 18h00, com 1 (uma) hora de intervalo..."
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-blue-600 font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Carga Horária Semanal <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={contract.detalhes.jornadaSemanal}
              onChange={(e) => updateDetalhes('jornadaSemanal', e.target.value)}
              placeholder="44 (quarenta e quatro) horas semanais"
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-blue-600"
            />
          </div>

        </div>
      </div>

      {/* Action Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-200">
        <div className="text-xs text-slate-500">
          Dados salvos em rascunho automático neste navegador
        </div>
        <button
          onClick={onNextStep}
          id="btn-next-to-clauses-bottom"
          className="inline-flex items-center gap-2 px-7 py-3 bg-blue-600 hover:bg-blue-500 text-white text-base font-semibold rounded-xl transition-all shadow-md shadow-blue-600/30 cursor-pointer"
        >
          <span>Avançar para Passo 2: Seleção de Cláusulas</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      {/* Modal de Gestão de Empresas */}
      <CompanyManagerModal
        isOpen={isCompanyModalOpen}
        onClose={() => setIsCompanyModalOpen(false)}
        companies={savedCompanies}
        onSaveCompanies={(updated) => {
          setSavedCompanies(updated);
          saveCompaniesToStorage(updated);
        }}
        onSelectCompany={handleSelectCompany}
        currentCompanyCnpj={contract.empresa.cnpj}
      />

      {/* Modal de Gestão de Empregados */}
      <EmployeeManagerModal
        isOpen={isEmployeeModalOpen}
        onClose={() => setIsEmployeeModalOpen(false)}
        employees={savedEmployees}
        onSaveEmployees={(updated) => {
          setSavedEmployees(updated);
          saveEmployeesToStorage(updated);
        }}
        onSelectEmployee={handleSelectEmployee}
        currentCpf={contract.colaborador.cpf}
      />

      {/* Modal de Gestão de Cargos & Atribuições */}
      <CargoManagerModal
        isOpen={isCargoModalOpen}
        onClose={() => setIsCargoModalOpen(false)}
        cargos={savedCargos}
        onSaveCargos={(updated) => {
          setSavedCargos(updated);
          saveCargosToStorage(updated);
        }}
        onSelectCargo={handleSelectCargo}
        currentCargoName={contract.detalhes.cargo}
      />

      {/* Modal de Gestão de Jornadas */}
      <JornadaManagerModal
        isOpen={isJornadaModalOpen}
        onClose={() => setIsJornadaModalOpen(false)}
        jornadas={savedJornadas}
        onSaveJornadas={(updated) => {
          setSavedJornadas(updated);
          saveJornadasToStorage(updated);
        }}
        onSelectJornada={handleSelectJornada}
        currentHorario={contract.detalhes.horarioTrabalho}
      />

    </div>
  );
};
