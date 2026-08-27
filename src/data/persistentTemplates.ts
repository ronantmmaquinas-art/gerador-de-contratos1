import { CompanyData, JornadaTemplate, EmployeeData, WorkModality } from '../types';

export const LOCAL_STORAGE_KEY_COMPANIES = 'empresas_cadastradas_v1';
export const LOCAL_STORAGE_KEY_JORNADAS = 'jornadas_cadastradas_v1';
export const LOCAL_STORAGE_KEY_EMPLOYEES = 'empregados_cadastrados_v1';
export const LOCAL_STORAGE_KEY_CARGOS = 'cargos_cadastrados_v1';

export const DEFAULT_COMPANIES: CompanyData[] = [
  {
    id: 'empresa_tm_maquinas',
    razaoSocial: 'TM MÁQUINAS LTDA.',
    nomeFantasia: 'TM MÁQUINAS',
    cnpj: '10.394.100/0001-01',
    endereco: 'AVENIDA KLAUS SCHUMACHER',
    numero: '492',
    complemento: '',
    bairro: 'INDUSTRIAL SUL',
    cidade: 'RIO NEGRINHO',
    uf: 'SC',
    cep: '89295-752',
    representanteNome: 'Ronan Bueno de Oliveira',
    representanteCargo: 'Diretor / Administrador',
    representanteCpf: '032.891.609-98',
    representanteRg: 'SSP/SC',
    foroCidade: 'Rio Negrinho',
    foroUf: 'SC',
  },
  {
    id: 'empresa_tech_solucoes',
    razaoSocial: 'TECH SOLUÇÕES DIGITAIS & INOVAÇÃO LTDA',
    nomeFantasia: 'Tech Soluções',
    cnpj: '98.765.432/0001-10',
    endereco: 'Avenida Paulista',
    numero: '1578',
    complemento: 'Andar 12 - Conjunto 1204',
    bairro: 'Bela Vista',
    cidade: 'São Paulo',
    uf: 'SP',
    cep: '01310-200',
    representanteNome: 'Juliana Castro Ribeiro',
    representanteCargo: 'Sócia-Administradora',
    representanteCpf: '234.567.890-12',
    representanteRg: '22.334.455-6 SSP/SP',
    foroCidade: 'São Paulo',
    foroUf: 'SP',
  },
];

export const DEFAULT_EMPLOYEES: EmployeeData[] = [
  {
    id: 'emp_ronan_oliveira',
    nome: 'RONAN BUENO DE OLIVEIRA',
    cpf: '032.891.609-98',
    rg: 'SSP/SC',
    rgOrgao: 'SSP/SC',
    estadoCivil: 'casado(a)',
    nacionalidade: 'brasileiro(a)',
    profissao: 'Operador e Técnico',
    email: 'ronan.tmmaquinas@gmail.com',
    telefone: '(47) 99999-9999',
    endereco: 'RUA MICHALINA ORIBKA GOMES',
    numero: '145',
    complemento: '',
    bairro: 'CRUZEIRO',
    cidade: 'RIO NEGRINHO',
    uf: 'SC',
    cep: '89296-614',
  },
  {
    id: 'emp_mariana_oliveira',
    nome: 'Mariana Fernandes de Oliveira',
    cpf: '345.678.901-23',
    rg: '45.678.901-2',
    rgOrgao: 'SSP/SP',
    ctpsNumero: '458921',
    ctpsSerie: '0040',
    ctpsUf: 'SP',
    pis: '123.45678.90-1',
    estadoCivil: 'solteiro(a)',
    nacionalidade: 'brasileira',
    profissao: 'Operadora de Máquinas e Produção',
    email: 'mariana.oliveira@email.com',
    telefone: '(11) 98765-4321',
    endereco: 'Rua das Palmeiras',
    numero: '450',
    complemento: 'Apto 32B',
    bairro: 'Pinheiros',
    cidade: 'São Paulo',
    uf: 'SP',
    cep: '05422-000',
  },
  {
    id: 'emp_lucas_silva',
    nome: 'Lucas Gabriel da Silva Santos',
    cpf: '456.789.012-34',
    rg: '33.221.554-8',
    rgOrgao: 'SSP/SP',
    ctpsNumero: '782341',
    ctpsSerie: '0012',
    ctpsUf: 'SP',
    pis: '234.56789.01-2',
    estadoCivil: 'casado(a)',
    nacionalidade: 'brasileiro',
    profissao: 'Técnico de Manutenção Mecânica',
    email: 'lucas.silva@email.com',
    telefone: '(11) 97654-3210',
    endereco: 'Avenida Santo Amaro',
    numero: '1280',
    complemento: 'Bloco A',
    bairro: 'Vila Olímpia',
    cidade: 'São Paulo',
    uf: 'SP',
    cep: '04556-100',
  },
];

export const DEFAULT_JORNADAS: JornadaTemplate[] = [
  {
    id: 'jornada_tm_compensacao',
    nome: 'Jornada TM Máquinas (Compensação: Seg-Qui 07:30-17:00 / Sex 07:30-16:00)',
    jornadaSemanal: '8 (oito) horas diárias e 44 (quarenta e quatro) horas semanais',
    horarioTrabalho: 'das 08:00 às 18:00, de segunda a sexta-feira, totalizando 8 (oito) horas diárias e 44 (quarenta e quatro) horas semanais',
    modalidadePadrao: 'presencial',
    descricao: 'INTERVALO DE 30 MINUTOS DE ALMOÇO, TENDO A COMPENSAÇÃO DIÁRIA SEGUNDA A QUINTA-FEIRA DAS 07:30 ÀS 17:00 SEXTA-FEIRA DAS 07:30 ÀS 16:00',
  },
  {
    id: 'jornada_44h_comercial_seg_sex',
    nome: '44h Semanais - Seg a Sex (08h às 18h com 1h almoço)',
    jornadaSemanal: '44 (quarenta e quatro) horas semanais',
    horarioTrabalho: 'de segunda a sexta-feira, das 08h00 às 18h00, com 1 (uma) hora de intervalo intrajornada para descanso e refeição',
    modalidadePadrao: 'presencial',
    descricao: 'Jornada integral comercial de segunda a sexta com compensação do sábado.',
  },
  {
    id: 'jornada_44h_com_sabado',
    nome: '44h Semanais - Seg a Sex (08h às 17h) + Sábado (08h às 12h)',
    jornadaSemanal: '44 (quarenta e quatro) horas semanais',
    horarioTrabalho: 'de segunda a sexta-feira, das 08h00 às 17h00 com 1 (uma) hora de intervalo, e aos sábados das 08h00 às 12h00',
    modalidadePadrao: 'presencial',
    descricao: 'Jornada comercial de 44h distribuída de segunda a sábado.',
  },
  {
    id: 'jornada_40h_escritorio',
    nome: '40h Semanais - Seg a Sex (09h às 18h com 1h almoço)',
    jornadaSemanal: '40 (quarenta) horas semanais',
    horarioTrabalho: 'de segunda a sexta-feira, das 09h00 às 18h00, com 1 (uma) hora de intervalo intrajornada para descanso e refeição',
    modalidadePadrao: 'hibrido',
    descricao: 'Jornada administrativa/escritório de 40 horas semanais.',
  },
  {
    id: 'jornada_44h_fabrica_turnos',
    nome: '44h Semanais - Turno Industrial (06h às 15h48)',
    jornadaSemanal: '44 (quarenta e quatro) horas semanais',
    horarioTrabalho: 'de segunda a sexta-feira, das 06h00 às 15h48, com 1 (uma) hora de intervalo intrajornada para descanso e refeição',
    modalidadePadrao: 'presencial',
    descricao: 'Turno matutino industrial com jornada diária de 8h48min compensando o sábado.',
  },
  {
    id: 'jornada_12x36_escala',
    nome: 'Escala 12x36 - Revezamento (12h de trabalho x 36h de descanso)',
    jornadaSemanal: 'em regime de escala de 12 (doze) horas de trabalho por 36 (trinta e seis) horas de descanso',
    horarioTrabalho: 'em escala 12x36, das 07h00 às 19h00, com 1 (uma) hora de intervalo intrajornada para descanso e refeição',
    modalidadePadrao: 'presencial',
    descricao: 'Escala especial de revezamento 12x36 prevista no art. 59-A da CLT.',
  },
  {
    id: 'jornada_30h_reduzida',
    nome: '30h Semanais - Seg a Sex (08h às 14h com 15 min de intervalo)',
    jornadaSemanal: '30 (trinta) horas semanais',
    horarioTrabalho: 'de segunda a sexta-feira, das 08h00 às 14h15, com 15 (quinze) minutos de intervalo intrajornada',
    modalidadePadrao: 'presencial',
    descricao: 'Jornada reduzida de 6 horas diárias.',
  },
];

export interface CargoTemplate {
  id: string;
  cargo: string;
  departamento: string;
  atribuicoes: string;
  salarioSugerido: number;
  jornadaId?: string;
  modalidadeSugerida?: WorkModality;
}

export const DEFAULT_CARGOS: CargoTemplate[] = [
  {
    id: 'cargo_operador_maquinas',
    cargo: 'Operador(a) de Máquinas e Produção',
    departamento: 'Operações e Produção',
    atribuicoes: 'operação e preparação de máquinas operatrizes e equipamentos industriais, abastecimento de insumos, conferência e inspeção de peças conforme especificações técnicas, preenchimento de apontamentos de produção e cumprimento rigoroso das normas internas de segurança do trabalho e uso de EPIs',
    salarioSugerido: 3200,
    jornadaId: 'jornada_tm_compensacao',
    modalidadeSugerida: 'presencial',
  },
  {
    id: 'cargo_tecnico_manutencao',
    cargo: 'Técnico(a) de Manutenção Mecânica/Industrial',
    departamento: 'Manutenção e Engenharia',
    atribuicoes: 'execução de manutenções preventivas, preditivas e corretivas em maquinários e instalações industriais, diagnóstico de falhas mecânicas e elétricas, substituição de peças sobressalentes e preenchimento de ordens de serviço',
    salarioSugerido: 4500,
    jornadaId: 'jornada_tm_compensacao',
    modalidadeSugerida: 'presencial',
  },
  {
    id: 'cargo_assistente_adm',
    cargo: 'Assistente Administrativo(a)',
    departamento: 'Administrativo e Financeiro',
    atribuicoes: 'organização de documentos fiscais e administrativos, atendimento telefônico e recepção, emissão de notas fiscais, controle de planilhas de faturamento, suporte aos processos de contas a pagar e receber e rotinas gerais de escritório',
    salarioSugerido: 2800,
    jornadaId: 'jornada_40h_escritorio',
    modalidadeSugerida: 'hibrido',
  },
  {
    id: 'cargo_vendedor_tecnico',
    cargo: 'Vendedor(a) Técnico(a) Comercial',
    departamento: 'Comercial e Vendas',
    atribuicoes: 'prospecção de novos clientes, elaboração de propostas comerciais e orçamentos técnicos de máquinas e peças, acompanhamento de carteira de clientes, negociação de prazos e condições de fornecimento e cumprimento de metas de vendas',
    salarioSugerido: 3800,
    jornadaId: 'jornada_tm_compensacao',
    modalidadeSugerida: 'presencial',
  },
  {
    id: 'cargo_auxiliar_logistica',
    cargo: 'Auxiliar de Logística e Expedição',
    departamento: 'Logística e Almoxarifado',
    atribuicoes: 'recebimento, conferência e estocagem de mercadorias e insumos, separação de pedidos para envio, embalagem de cargas, etiquetagem e auxílio no inventário periódico do estoque',
    salarioSugerido: 2400,
    jornadaId: 'jornada_tm_compensacao',
    modalidadeSugerida: 'presencial',
  },
  {
    id: 'cargo_desenvolvedor_software',
    cargo: 'Desenvolvedor(a) de Software / Sistemas',
    departamento: 'Tecnologia da Informação',
    atribuicoes: 'desenvolvimento e manutenção de aplicações e sistemas corporativos, análise e especificação de requisitos técnicos, criação de rotinas automatizadas, testes de software e suporte a integrações de sistemas',
    salarioSugerido: 6500,
    jornadaId: 'jornada_40h_escritorio',
    modalidadeSugerida: 'home_office',
  },
  {
    id: 'cargo_analista_rh',
    cargo: 'Analista de Recursos Humanos',
    departamento: 'Recursos Humanos',
    atribuicoes: 'condução de processos de recrutamento e seleção, integração de novos colaboradores, controle de admissões, férias, benefícios, gestão de clima organizacional e suporte ao departamento de pessoal',
    salarioSugerido: 4200,
    jornadaId: 'jornada_40h_escritorio',
    modalidadeSugerida: 'hibrido',
  },
];

// Helper functions for Companies
export function getSavedCompanies(): CompanyData[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY_COMPANIES);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Erro ao ler empresas do localStorage:', e);
  }
  saveCompaniesToStorage(DEFAULT_COMPANIES);
  return DEFAULT_COMPANIES;
}

export function saveCompaniesToStorage(companies: CompanyData[]): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY_COMPANIES, JSON.stringify(companies));
  } catch (e) {
    console.error('Erro ao salvar empresas no localStorage:', e);
  }
}

// Helper functions for Employees
export function getSavedEmployees(): EmployeeData[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY_EMPLOYEES);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Erro ao ler empregados do localStorage:', e);
  }
  saveEmployeesToStorage(DEFAULT_EMPLOYEES);
  return DEFAULT_EMPLOYEES;
}

export function saveEmployeesToStorage(employees: EmployeeData[]): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY_EMPLOYEES, JSON.stringify(employees));
  } catch (e) {
    console.error('Erro ao salvar empregados no localStorage:', e);
  }
}

// Helper functions for Jornadas
export function getSavedJornadas(): JornadaTemplate[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY_JORNADAS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Erro ao ler jornadas do localStorage:', e);
  }
  saveJornadasToStorage(DEFAULT_JORNADAS);
  return DEFAULT_JORNADAS;
}

export function saveJornadasToStorage(jornadas: JornadaTemplate[]): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY_JORNADAS, JSON.stringify(jornadas));
  } catch (e) {
    console.error('Erro ao salvar jornadas no localStorage:', e);
  }
}

// Helper functions for Cargos
export function getSavedCargos(): CargoTemplate[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY_CARGOS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Erro ao ler cargos do localStorage:', e);
  }
  saveCargosToStorage(DEFAULT_CARGOS);
  return DEFAULT_CARGOS;
}

export function saveCargosToStorage(cargos: CargoTemplate[]): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY_CARGOS, JSON.stringify(cargos));
  } catch (e) {
    console.error('Erro ao salvar cargos no localStorage:', e);
  }
}
