import { FullContract } from '../types';
import { DEFAULT_CLAUSES } from './defaultClauses';
import { generateVerificationCode } from '../utils/contractFormatter';

export function getInitialContract(tipo: 'clt_experiencia' | 'clt_indeterminado' = 'clt_experiencia'): FullContract {
  const hoje = new Date();
  const dataInicio = hoje.toISOString().split('T')[0];

  const dataFimDate = new Date();
  dataFimDate.setDate(hoje.getDate() + 90);
  const dataFim = dataFimDate.toISOString().split('T')[0];

  return {
    id: `contrato_${Date.now()}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    empresa: {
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
    colaborador: {
      nome: 'RONAN BUENO DE OLIVEIRA',
      nacionalidade: 'brasileiro(a)',
      estadoCivil: 'casado(a)',
      profissao: 'Operador e Técnico de Produção',
      cpf: '032.891.609-98',
      rg: 'SSP/SC',
      rgOrgao: 'SSP/SC',
      ctpsNumero: '',
      ctpsSerie: '',
      ctpsUf: 'SC',
      pis: '',
      endereco: 'RUA MICHALINA ORIBKA GOMES',
      numero: '145',
      complemento: '',
      bairro: 'CRUZEIRO',
      cidade: 'RIO NEGRINHO',
      uf: 'SC',
      cep: '89296-614',
      email: 'ronan.tmmaquinas@gmail.com',
      telefone: '(47) 99999-9999',
    },
    detalhes: {
      tipo: tipo,
      cargo: 'Operador(a) de Máquinas e Produção',
      departamento: 'Operações e Produção',
      atribuicoes: 'operação e preparação de máquinas operatrizes e equipamentos industriais, abastecimento de insumos, conferência e inspeção de peças conforme especificações técnicas, preenchimento de apontamentos de produção e cumprimento rigoroso das normas internas de segurança do trabalho e uso de EPIs',
      salario: 3500,
      salarioExtenso: 'três mil e quinhentos reais',
      frequenciaPagamento: 'mensal',
      diaPagamento: '5º (quinto) dia útil do mês subsequente',
      dataInicio: dataInicio,
      dataFim: dataFim,
      diasExperiencia: 45,
      jornadaSemanal: '8 (oito) horas diárias e 44 (quarenta e quatro) horas semanais',
      horarioTrabalho: 'das 08:00 às 18:00, de segunda a sexta-feira, totalizando 8 (oito) horas diárias e 44 (quarenta e quatro) horas semanais',
      modalidade: 'presencial',
      ajudaCustoHomeOffice: 0,
      observacoes: 'INTERVALO DE 30 MINUTOS DE ALMOÇO, TENDO A COMPENSAÇÃO DIÁRIA SEGUNDA A QUINTA-FEIRA DAS 07:30 ÀS 17:00 SEXTA-FEIRA DAS 07:30 ÀS 16:00',
    },
    clausulas: JSON.parse(JSON.stringify(DEFAULT_CLAUSES)),
    assinaturas: {
      dataAssinatura: dataInicio,
      cidadeAssinatura: 'Rio Negrinho',
      ufAssinatura: 'SC',
      empresaAssinanteNome: 'TM MÁQUINAS LTDA.',
      colaboradorAssinanteNome: 'RONAN BUENO DE OLIVEIRA',
      testemunha1: {
        nome: '',
        cpf: '',
      },
      testemunha2: {
        nome: '',
        cpf: '',
      },
      codigoVerificacaoDoc: generateVerificationCode(),
      tipoAssinatura: 'digital_desenho',
    },
  };
}
