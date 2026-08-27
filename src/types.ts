export type ContractType = 
  | 'clt_experiencia' 
  | 'clt_indeterminado';

export type WorkModality = 'presencial' | 'hibrido' | 'home_office' | 'remoto';

export type PaymentFrequency = 'mensal' | 'quinzenal' | 'horista' | 'por_projeto';

export interface CompanyData {
  id?: string;
  razaoSocial: string;
  nomeFantasia?: string;
  cnpj: string;
  endereco: string;
  numero: string;
  complemento?: string;
  bairro: string;
  cidade: string;
  uf: string;
  cep: string;
  representanteNome: string;
  representanteCargo: string;
  representanteCpf: string;
  representanteRg?: string;
  foroCidade: string;
  foroUf: string;
}

export interface JornadaTemplate {
  id: string;
  nome: string;
  jornadaSemanal: string;
  horarioTrabalho: string;
  modalidadePadrao?: WorkModality;
  descricao?: string;
  cargoSugerido?: string;
  atribuicoesSugeridas?: string;
}

export interface CargoTemplate {
  id: string;
  cargo: string;
  departamento: string;
  atribuicoes: string;
  salarioSugerido: number;
  jornadaId?: string;
  modalidadeSugerida?: WorkModality;
}

export interface EmployeeData {
  id?: string;
  nome: string;
  nacionalidade: string;
  estadoCivil: string;
  profissao: string;
  cpf: string;
  rg: string;
  rgOrgao: string;
  ctpsNumero?: string;
  ctpsSerie?: string;
  ctpsUf?: string;
  pis?: string;
  endereco: string;
  numero: string;
  complemento?: string;
  bairro: string;
  cidade: string;
  uf: string;
  cep: string;
  email: string;
  telefone: string;
}

export interface ContractDetails {
  tipo: ContractType;
  cargo: string;
  departamento?: string;
  atribuicoes: string;
  salario: number;
  salarioExtenso?: string;
  frequenciaPagamento: PaymentFrequency;
  diaPagamento: string;
  dataInicio: string;
  dataFim?: string; // Para contrato de experiência (término do período)
  diasExperiencia?: number; // 45 ou 90 dias
  jornadaSemanal: string; // Ex: 44 horas semanais
  horarioTrabalho: string; // Ex: Segunda a Sexta das 08h às 18h com 1h de intervalo
  modalidade: WorkModality;
  ajudaCustoHomeOffice?: number;
  observacoes?: string;
}

export type ClauseCategory = 
  | 'objeto' 
  | 'jornada' 
  | 'remuneracao' 
  | 'teletrabalho' 
  | 'confidencialidade' 
  | 'propriedade_intelectual' 
  | 'lgpd' 
  | 'nao_concorrencia' 
  | 'equipamentos' 
  | 'imagem' 
  | 'rescisao' 
  | 'disposicoes_gerais' 
  | 'personalizada';

export interface ContractClause {
  id: string;
  title: string;
  category: ClauseCategory;
  enabled: boolean;
  isRequired?: boolean;
  content: string;
  isCustom?: boolean;
  applicableTypes?: ContractType[];
}

export interface WitnessData {
  nome: string;
  cpf: string;
}

export interface SignatureData {
  dataAssinatura: string;
  cidadeAssinatura: string;
  ufAssinatura: string;
  empresaAssinaturaBase64?: string;
  colaboradorAssinaturaBase64?: string;
  empresaAssinanteNome?: string;
  colaboradorAssinanteNome?: string;
  testemunha1: WitnessData;
  testemunha2: WitnessData;
  codigoVerificacaoDoc: string;
  tipoAssinatura: 'manual_impressa' | 'digital_desenho' | 'eletronica_verificada';
}

export interface FullContract {
  id: string;
  createdAt: string;
  updatedAt: string;
  empresa: CompanyData;
  colaborador: EmployeeData;
  detalhes: ContractDetails;
  clausulas: ContractClause[];
  assinaturas: SignatureData;
}
