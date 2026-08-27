import { FullContract } from '../types';
import jsPDF from 'jspdf';

// Extenso para valores monetários em Reais
export function numeroParaExtenso(valor: number): string {
  if (isNaN(valor) || valor <= 0) return 'zero reais';

  const unidades = ['', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove'];
  const dezenasEspeciais = ['dez', 'onze', 'doze', 'treze', 'quatorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove'];
  const dezenas = ['', '', 'vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta', 'oitenta', 'noventa'];
  const centenas = ['', 'cento', 'duzentos', 'trezentos', 'quatrocentos', 'quinhentos', 'seiscentos', 'setecentos', 'oitocentos', 'novecentos'];

  function converterCentena(n: number): string {
    if (n === 0) return '';
    if (n === 100) return 'cem';
    const c = Math.floor(n / 100);
    const d = Math.floor((n % 100) / 10);
    const u = n % 10;

    const partes: string[] = [];
    if (c > 0) partes.push(centenas[c]);

    if (d === 1) {
      partes.push(dezenasEspeciais[u]);
    } else {
      if (d > 1) partes.push(dezenas[d]);
      if (u > 0) partes.push(unidades[u]);
    }

    return partes.join(' e ');
  }

  const inteiro = Math.floor(valor);
  const centavos = Math.round((valor - inteiro) * 100);

  const partesInteiro: string[] = [];

  const milhoes = Math.floor(inteiro / 1000000);
  const milhares = Math.floor((inteiro % 1000000) / 1000);
  const resto = inteiro % 1000;

  if (milhoes > 0) {
    partesInteiro.push(`${converterCentena(milhoes)} ${milhoes === 1 ? 'milhão' : 'milhões'}`);
  }
  if (milhares > 0) {
    partesInteiro.push(`${converterCentena(milhares)} mil`);
  }
  if (resto > 0 || inteiro === 0) {
    if (inteiro === 0 && centavos > 0) {
      // apenas centavos
    } else {
      partesInteiro.push(converterCentena(resto));
    }
  }

  let textoFinal = '';
  if (inteiro > 0) {
    const textoReais = partesInteiro.join(' e ');
    textoFinal = `${textoReais} ${inteiro === 1 ? 'real' : 'reais'}`;
  }

  if (centavos > 0) {
    const textoCentavos = converterCentena(centavos);
    const sulfixoCentavos = centavos === 1 ? 'centavo' : 'centavos';
    if (textoFinal.length > 0) {
      textoFinal += ` e ${textoCentavos} ${sulfixoCentavos}`;
    } else {
      textoFinal = `${textoCentavos} ${sulfixoCentavos}`;
    }
  }

  return textoFinal;
}

export function formatarMoeda(valor: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(valor || 0);
}

export function formatarDataExtensa(dataIso?: string): string {
  if (!dataIso) {
    const hoje = new Date();
    return hoje.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
  }
  try {
    const [ano, mes, dia] = dataIso.split('-');
    if (ano && mes && dia) {
      const data = new Date(parseInt(ano), parseInt(mes) - 1, parseInt(dia));
      return data.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
    }
    return dataIso;
  } catch {
    return dataIso;
  }
}

export function formatarCpf(v: string): string {
  const digits = v.replace(/\D/g, '').slice(0, 11);
  return digits
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

export function formatarCnpj(v: string): string {
  const digits = v.replace(/\D/g, '').slice(0, 14);
  return digits
    .replace(/^(\d{2})(\d)/, '$1.$2')
    .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
    .replace(/\.(\d{3})(\d)/, '.$1/$2')
    .replace(/(\d{4})(\d)/, '$1-$2');
}

export function formatarCep(v: string): string {
  const digits = v.replace(/\D/g, '').slice(0, 8);
  return digits.replace(/(\d{5})(\d)/, '$1-$2');
}

export function formatarTelefone(v: string): string {
  const digits = v.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 10) {
    return digits.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
  }
  return digits.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
}

const ORDINAIS_EXTENSO = [
  'PRIMEIRA', 'SEGUNDA', 'TERCEIRA', 'QUARTA', 'QUINTA',
  'SEXTA', 'SÉTIMA', 'OITAVA', 'NONA', 'DÉCIMA',
  'DÉCIMA PRIMEIRA', 'DÉCIMA SEGUNDA', 'DÉCIMA TERCEIRA', 'DÉCIMA QUARTA',
  'DÉCIMA QUINTA', 'DÉCIMA SEXTA', 'DÉCIMA SÉTIMA', 'DÉCIMA OITAVA',
  'DÉCIMA NONA', 'VIGÉSIMA', 'VIGÉSIMA PRIMEIRA', 'VIGÉSIMA SEGUNDA',
  'VIGÉSIMA TERCEIRA', 'VIGÉSIMA QUARTA', 'VIGÉSIMA QUINTA', 'VIGÉSIMA SEXTA',
  'VIGÉSIMA SÉTIMA', 'VIGÉSIMA OITAVA', 'VIGÉSIMA NONA', 'TRIGÉSIMA',
];

export function obterNumeroOrdinalExtenso(indice: number): string {
  if (indice >= 0 && indice < ORDINAIS_EXTENSO.length) {
    return ORDINAIS_EXTENSO[indice];
  }
  return `${indice + 1}ª`;
}

export function formatarModalidadeTrabalho(m: string): string {
  switch (m) {
    case 'home_office':
    case 'remoto':
      return 'Home Office (trabalho não presencial / remoto)';
    case 'hibrido':
      return 'Híbrido (com alternância entre atividades presenciais e Home Office)';
    case 'presencial':
    default:
      return 'Presencial nas dependências da EMPREGADORA';
  }
}

export function formatarFrequencia(f: string): string {
  switch (f) {
    case 'quinzenal':
      return 'quinzenal';
    case 'horista':
      return 'por hora trabalhada';
    case 'por_projeto':
      return 'por marco / entrega de projeto';
    case 'mensal':
    default:
      return 'mensal';
  }
}

// Substitui variáveis dinâmicas nas cláusulas
export function interpolateVariables(template: string, contract: FullContract): string {
  const { empresa, colaborador, detalhes } = contract;

  const salarioFormatado = formatarMoeda(detalhes.salario);
  const salarioExtenso = detalhes.salarioExtenso || numeroParaExtenso(detalhes.salario);
  const modalidadeFormatada = formatarModalidadeTrabalho(detalhes.modalidade);
  const frequenciaFormatada = formatarFrequencia(detalhes.frequenciaPagamento);

  const dataInicioExtensa = formatarDataExtensa(detalhes.dataInicio);
  const dataFimExtensa = detalhes.dataFim ? formatarDataExtensa(detalhes.dataFim) : 'A definir';

  const observacoesJornada = detalhes.observacoes || 'INTERVALO DE 30 MINUTOS DE ALMOÇO, TENDO A COMPENSAÇÃO DIÁRIA\nSEGUNDA A QUINTA-FEIRA DAS 07:30 ÀS 17:00\nSEXTA-FEIRA DAS 07:30 ÀS 16:00';

  const replacements: Record<string, string> = {
    // Empresa
    '{{empresa}}': empresa.razaoSocial || 'TM MÁQUINAS LTDA.',
    '{{empresa_razao_social}}': empresa.razaoSocial || 'TM MÁQUINAS LTDA.',
    '{{empresa_nome_fantasia}}': empresa.nomeFantasia || empresa.razaoSocial || 'TM MÁQUINAS',
    '{{empresa_cnpj}}': empresa.cnpj || '10.394.100/0001-01',
    '{{empresa_endereco}}': `${empresa.endereco || ''}, nº ${empresa.numero || 'S/N'}${empresa.complemento ? ' - ' + empresa.complemento : ''}, ${empresa.bairro || ''}, ${empresa.cidade || ''}/${empresa.uf || ''}, CEP ${empresa.cep || ''}`,
    '{{empresa_representante}}': empresa.representanteNome || 'Representante Legal',
    '{{empresa_representante_cargo}}': empresa.representanteCargo || 'Diretor / Administrador',
    '{{empresa_representante_cpf}}': empresa.representanteCpf || '',

    // Colaborador
    '{{colaborador}}': colaborador.nome || 'RONAN BUENO DE OLIVEIRA',
    '{{colaborador_nome}}': colaborador.nome || 'RONAN BUENO DE OLIVEIRA',
    '{{colaborador_nacionalidade}}': colaborador.nacionalidade || 'brasileiro(a)',
    '{{colaborador_estado_civil}}': colaborador.estadoCivil || 'casado(a)',
    '{{colaborador_profissao}}': colaborador.profissao || detalhes.cargo || 'profissional',
    '{{colaborador_cpf}}': colaborador.cpf || '032.891.609-98',
    '{{colaborador_rg}}': `${colaborador.rg || ''} ${colaborador.rgOrgao ? `(${colaborador.rgOrgao})` : ''}`,
    '{{colaborador_ctps}}': colaborador.ctpsNumero ? `CTPS nº ${colaborador.ctpsNumero} série ${colaborador.ctpsSerie || '001'} ${colaborador.ctpsUf || ''}` : '',
    '{{colaborador_endereco}}': `${colaborador.endereco || ''}, nº ${colaborador.numero || 'S/N'}${colaborador.complemento ? ' - ' + colaborador.complemento : ''}, ${colaborador.bairro || ''}, ${colaborador.cidade || ''}/${colaborador.uf || ''}, CEP ${colaborador.cep || ''}`,
    '{{colaborador_email}}': colaborador.email || '',
    '{{colaborador_telefone}}': colaborador.telefone || '',

    // Detalhes do Contrato
    '{{cargo}}': detalhes.cargo || 'Operador(a) de Máquinas e Produção',
    '{{departamento}}': detalhes.departamento || 'Operações e Produção',
    '{{atribuicoes}}': detalhes.atribuicoes || 'as tarefas compatíveis com o cargo e as designadas pela liderança',
    '{{salario}}': salarioFormatado,
    '{{salario_formatado}}': salarioFormatado,
    '{{salario_extenso}}': salarioExtenso,
    '{{frequencia_pagamento}}': frequenciaFormatada,
    '{{dia_pagamento}}': detalhes.diaPagamento || '5º (quinto) dia útil do mês subsequente',
    '{{data_inicio}}': dataInicioExtensa,
    '{{data_fim}}': dataFimExtensa,
    '{{dias_experiencia}}': `${detalhes.diasExperiencia || 45}`,
    '{{dias_experiencia_renovacao}}': '45',
    '{{jornada_diaria}}': '8 (oito)',
    '{{jornada_semanal}}': detalhes.jornadaSemanal || '44 (quarenta e quatro) horas semanais',
    '{{horario_trabalho}}': detalhes.horarioTrabalho || 'das 08:00 às 18:00, de segunda a sexta-feira, totalizando 8 (oito) horas diárias e 44 (quarenta e quatro) horas semanais',
    '{{observacoes_jornada}}': observacoesJornada,
    '{{modalidade}}': modalidadeFormatada,
    '{{modalidade_trabalho}}': modalidadeFormatada,
    '{{foro_cidade}}': empresa.foroCidade || empresa.cidade || 'Rio Negrinho',
    '{{foro_uf}}': empresa.foroUf || empresa.uf || 'SC',
  };

  let result = template;
  for (const [key, val] of Object.entries(replacements)) {
    result = result.split(key).join(val);
  }

  // Fallbacks genéricos
  result = result.split('{{nome_colaborador}}').join(colaborador.nome || 'RONAN BUENO DE OLIVEIRA');
  result = result.split('{{salario}}').join(salarioFormatado);
  result = result.split('{{jornada}}').join(detalhes.jornadaSemanal || '44 horas semanais');

  return result;
}

export function getContractTitle(tipo: string): string {
  switch (tipo) {
    case 'clt_experiencia':
      return 'CONTRATO INDIVIDUAL DE TRABALHO';
    case 'clt_indeterminado':
    default:
      return 'CONTRATO INDIVIDUAL DE TRABALHO';
  }
}

export function generateVerificationCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let result = '';
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    if (i < 3) result += '-';
  }
  return result;
}

// Geração de PDF Oficial
export async function downloadContractPDF(contract: FullContract): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;
  let currentY = margin;

  const activeClauses = contract.clausulas.filter((c) => c.enabled);
  const title = getContractTitle(contract.detalhes.tipo);

  // Helper para quebra de página automática
  function checkPageBreak(requiredSpace: number) {
    if (currentY + requiredSpace > pageHeight - margin - 15) {
      doc.addPage();
      currentY = margin + 10;
      drawHeader();
    }
  }

  function drawHeader() {
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8);
    doc.setTextColor(130, 140, 150);
    doc.text(title, margin, 12);
    doc.text(`Doc ID: ${contract.assinaturas.codigoVerificacaoDoc}`, pageWidth - margin, 12, { align: 'right' });
    doc.setDrawColor(220, 225, 230);
    doc.line(margin, 14, pageWidth - margin, 14);
  }

  // Cabeçalho Inicial
  drawHeader();
  currentY = margin + 10;

  // Título Principal
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(20, 30, 45);
  const titleLines = doc.splitTextToSize(title, contentWidth);
  doc.text(titleLines, pageWidth / 2, currentY, { align: 'center' });
  currentY += titleLines.length * 6 + 6;

  // 1. Da qualificação das partes
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(20, 30, 45);
  doc.text('1. Da qualificação das partes', margin, currentY);
  currentY += 6;

  // 1.1. Empregador
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('1.1. Empregador', margin, currentY);
  currentY += 4.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(40, 45, 55);
  const empregadorTexto = `${contract.empresa.razaoSocial || 'TM MÁQUINAS LTDA.'}, pessoa jurídica de direito privado, inscrita sob o CNPJ nº ${contract.empresa.cnpj || '10.394.100/0001-01'}, com sede em ${contract.empresa.endereco || 'AVENIDA KLAUS SCHUMACHER'}, ${contract.empresa.numero || '492'}${contract.empresa.complemento ? ' - ' + contract.empresa.complemento : ''}, ${contract.empresa.bairro || 'INDUSTRIAL SUL'}, ${contract.empresa.cidade || 'RIO NEGRINHO'}/${contract.empresa.uf || 'SC'}, CEP ${contract.empresa.cep || '89295-752'}.`;
  const textEmpregadorLines = doc.splitTextToSize(empregadorTexto, contentWidth);
  checkPageBreak(textEmpregadorLines.length * 4.4);
  doc.text(textEmpregadorLines, margin, currentY, { align: 'justify', maxWidth: contentWidth });
  currentY += textEmpregadorLines.length * 4.4 + 4;

  // 1.2. Empregado
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(20, 30, 45);
  doc.text('1.2. Empregado', margin, currentY);
  currentY += 4.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(40, 45, 55);
  const empregadoTexto = `${contract.colaborador.nome || 'RONAN BUENO DE OLIVEIRA'}, pessoa física, inscrita sob o CPF sob o nº ${contract.colaborador.cpf || '032.891.609-98'}, ${contract.colaborador.estadoCivil || 'casado(a)'}, residente em ${contract.colaborador.endereco || 'RUA MICHALINA ORIBKA GOMES'}, ${contract.colaborador.numero || '145'}${contract.colaborador.complemento ? ' - ' + contract.colaborador.complemento : ''}, ${contract.colaborador.bairro || 'CRUZEIRO'}, ${contract.colaborador.cidade || 'RIO NEGRINHO'}, ${contract.colaborador.uf || 'SC'}, CEP ${contract.colaborador.cep || '89296-614'}.`;
  const textEmpregadoLines = doc.splitTextToSize(empregadoTexto, contentWidth);
  checkPageBreak(textEmpregadoLines.length * 4.4);
  doc.text(textEmpregadoLines, margin, currentY, { align: 'justify', maxWidth: contentWidth });
  currentY += textEmpregadoLines.length * 4.4 + 6;

  // Renderizar Cláusulas
  activeClauses.forEach((clause, index) => {
    const parsedContent = interpolateVariables(clause.content, contract);
    checkPageBreak(18);

    // Título da Seção / Cláusula
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(20, 30, 45);
    const headerTitle = `${index + 2}. ${clause.title}`;
    const headerLines = doc.splitTextToSize(headerTitle, contentWidth);
    doc.text(headerLines, margin, currentY);
    currentY += headerLines.length * 4.8 + 2;

    // Conteúdo da Cláusula
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(45, 50, 60);

    const paragraphs = parsedContent.split('\n\n');
    paragraphs.forEach((para) => {
      if (!para.trim()) return;
      const lines = doc.splitTextToSize(para.trim(), contentWidth);
      checkPageBreak(lines.length * 4.4 + 2);
      doc.text(lines, margin, currentY, { align: 'justify', maxWidth: contentWidth });
      currentY += lines.length * 4.4 + 3;
    });

    currentY += 2;
  });

  // Fecho das partes
  checkPageBreak(40);
  currentY += 4;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(40, 45, 55);
  const fechoTexto = `Por estarem em pleno acordo, as partes contratantes assinam o presente Contrato em duas vias.`;
  doc.text(fechoTexto, margin, currentY);
  currentY += 6;

  // Local e Data
  const localDataTexto = `${contract.assinaturas.cidadeAssinatura || contract.empresa.cidade || 'Rio Negrinho'}, ${formatarDataExtensa(contract.assinaturas.dataAssinatura)}.`;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text(localDataTexto, margin, currentY);
  currentY += 16;

  // Bloco de Assinaturas das Partes
  checkPageBreak(45);
  const colWidth = (contentWidth - 10) / 2;

  // Empregado
  doc.setDrawColor(80, 90, 100);
  doc.line(margin, currentY + 12, margin + colWidth, currentY + 12);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text(`Empregado: ${contract.colaborador.nome || 'RONAN BUENO DE OLIVEIRA'}`, margin + colWidth / 2, currentY + 16, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.text(`CPF: ${contract.colaborador.cpf || '032.891.609-98'}`, margin + colWidth / 2, currentY + 20, { align: 'center' });

  // Empregador
  const rightColX = margin + colWidth + 10;
  doc.line(rightColX, currentY + 12, rightColX + colWidth, currentY + 12);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text(`Empregador: ${contract.empresa.razaoSocial || 'TM MÁQUINAS LTDA.'}`, rightColX + colWidth / 2, currentY + 16, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.text(`CNPJ: ${contract.empresa.cnpj || '10.394.100/0001-01'}`, rightColX + colWidth / 2, currentY + 20, { align: 'center' });

  currentY += 28;

  // Rodapé em todas as páginas
  const totalPages = doc.internal.pages.length - 1;
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(140, 145, 155);
    doc.setDrawColor(220, 225, 230);
    doc.line(margin, pageHeight - 14, pageWidth - margin, pageHeight - 14);
    
    doc.text(`Contrato de Trabalho - ${contract.colaborador.nome || 'TM Máquinas'} | Hash: ${contract.assinaturas.codigoVerificacaoDoc}`, margin, pageHeight - 9);
    doc.text(`Página ${i} de ${totalPages}`, pageWidth - margin, pageHeight - 9, { align: 'right' });
  }

  // Sanitizar nome do arquivo
  const nomeSanitizado = (contract.colaborador.nome || 'Contrato')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]/g, '_')
    .toLowerCase();

  doc.save(`contrato_trabalho_${nomeSanitizado}.pdf`);
}
