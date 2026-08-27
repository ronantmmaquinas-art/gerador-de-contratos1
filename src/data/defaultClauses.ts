import { ContractClause, ContractType, ClauseCategory } from '../types';

export const DEFAULT_CLAUSES: ContractClause[] = [
  // 2. DA FUNÇÃO
  {
    id: 'da_funcao',
    title: 'Da Função, Atribuições e Remuneração',
    category: 'objeto',
    enabled: true,
    isRequired: true,
    applicableTypes: ['clt_indeterminado', 'clt_experiencia'],
    content: `2.1. Fica o EMPREGADO(A) admitido no quadro de funcionários do EMPREGADOR a partir da data de assinatura do presente contrato.

2.2. Fica o empregado admitido para exercer o cargo: {{cargo}}
Sumário do cargo: {{departamento}}
Atribuições: {{atribuicoes}}

2.2.1. As atribuições relacionadas no referido Quadro não são restritas, de forma que o EMPREGADO é obrigado a realizar tudo que for compatível com sua função e condição pessoal.

2.3. Obriga-se o(a) EMPREGADO(A) a realizar o que vier a ser objeto de cartas, avisos ou ordens, dentro da natureza do seu cargo e também o que dispensa especificações por estar naturalmente compreendido, subentendido ou relacionado ao seu cargo.

2.3.1. A recusa à realização de qualquer das obrigações elencadas em cláusula 2.3 é passível de sanção disciplinar.

2.4. A circunstância de ser a função especificada não importa na impossibilidade do(a) EMPREGADO(A) ser manejado para outro setor ou serviço que demonstre melhor capacidade de adaptação, desde que compatível com sua função e condição pessoal.

2.5. Para tanto, perceberá remuneração no importe de {{salario_formatado}} ({{salario_extenso}}).`,
  },

  // 3. DO HORÁRIO DE TRABALHO
  {
    id: 'do_horario_trabalho',
    title: 'Do Horário de Trabalho e Intervalos',
    category: 'jornada',
    enabled: true,
    isRequired: true,
    applicableTypes: ['clt_indeterminado', 'clt_experiencia'],
    content: `3.1. A jornada de trabalho será {{horario_trabalho}}, totalizando {{jornada_semanal}}.

3.2. Observações: {{observacoes_jornada}}`,
  },

  // 4. DAS CLÁUSULAS ESPECÍFICAS (4.1 a 4.24)
  {
    id: 'sigilo',
    title: 'Sigilo e Confidencialidade',
    category: 'confidencialidade',
    enabled: true,
    isRequired: true,
    applicableTypes: ['clt_indeterminado', 'clt_experiencia'],
    content: `O(A) EMPREGADO(A) deverá manter em sigilo, durante a vigência do presente termo e mesmo após sua extinção, sobre qualquer informação relativa aos negócios, políticas, segredos comerciais, organização, criação, lista de clientes, quadro de funcionários, bem como outras informações relativas ao(à) EMPREGADOR(A). A violação da obrigação de confidencialidade pode causar a rescisão imediata deste contrato por justa causa, conforme o artigo 482, alínea g da CLT.`,
  },
  {
    id: 'exclusividade_vinculo',
    title: 'Exclusividade do Vínculo',
    category: 'nao_concorrencia',
    enabled: true,
    isRequired: false,
    applicableTypes: ['clt_indeterminado', 'clt_experiencia'],
    content: `Durante a vigência do presente instrumento, O(A) EMPREGADO(A) se compromete a manter a exclusividade do vínculo empregatício com o(a) EMPREGADOR(A), sendo-lhe vedada prestar serviços ou constituir quaisquer outros contratos de natureza trabalhista. É vedado ao EMPREGADO(A) constituir empresa que preste os mesmos serviços ou venda os mesmos produtos, na mesma área geográfica. Essa obrigação perdurará pelo prazo de vigência do contrato se estendendo a 06 meses após a extinção. O descumprimento poderá gerar a rescisão contratual com multa de R$ 10.000,00.`,
  },
  {
    id: 'protecao_dados_seguranca',
    title: 'Proteção de Dados e Segurança da Informação',
    category: 'lgpd',
    enabled: true,
    isRequired: true,
    applicableTypes: ['clt_indeterminado', 'clt_experiencia'],
    content: `O(A) EMPREGADO(A) compromete-se a utilizar os sistemas, equipamentos e informações da empresa exclusivamente para fins profissionais, sendo vedada qualquer forma de compartilhamento não autorizado.`,
  },
  {
    id: 'jornada_gerente',
    title: 'Jornada do Gerente (Cargo de Confiança)',
    category: 'jornada',
    enabled: false,
    isRequired: false,
    applicableTypes: ['clt_indeterminado', 'clt_experiencia'],
    content: `Em se tratando de cargo de confiança, valendo-se do que dispõe a CLT no que tange à jornada de trabalho, não haverá controle de jornada, não fazendo jus o colaborador ao percebimento de: adicional de horas extras; adicional noturno; intervalo interjornada.`,
  },
  {
    id: 'propriedade_intelectual',
    title: 'Propriedade Intelectual',
    category: 'propriedade_intelectual',
    enabled: true,
    isRequired: false,
    applicableTypes: ['clt_indeterminado', 'clt_experiencia'],
    content: `O(A) EMPREGADO(A) declara estar ciente de que todo e qualquer direito advindo ou relacionado ao trabalho por ele(a) desempenhado, direta ou indiretamente, pertencerão exclusivamente ao(à) EMPREGADOR(A), nos termos da legislação vigente. O disposto tem validade por todo o tempo em que a Obra estiver protegida por direitos autorais.`,
  },
  {
    id: 'filmagem_captacao_audio',
    title: 'Filmagem e Captação de Áudio',
    category: 'imagem',
    enabled: true,
    isRequired: false,
    applicableTypes: ['clt_indeterminado', 'clt_experiencia'],
    content: `O EMPREGADO está ciente da realização de filmagem e captação de áudio no seu ambiente de trabalho, durante a sua jornada laboral, visando lhe trazer uma maior segurança. A EMPREGADORA não pagará nenhum valor pecuniário ao EMPREGADO pelo uso da sua imagem, sendo essa dentro da legislação civil, respeitados os locais íntimos.`,
  },
  {
    id: 'monitoramento_equipamentos',
    title: 'Monitoramento de Equipamentos de TI',
    category: 'equipamentos',
    enabled: true,
    isRequired: false,
    applicableTypes: ['clt_indeterminado', 'clt_experiencia'],
    content: `Considerando que a EMPREGADORA disponibiliza para o EMPREGADO os equipamentos de tecnologia da informação, e que estes são concedidos exclusivamente para atividades laborativas, poderá a EMPREGADORA fiscalizar e ter acesso a qualquer informação constante no referido equipamento, desde que armazenado no mesmo e independentemente da sua origem.`,
  },
  {
    id: 'desconto_danos',
    title: 'Desconto de Danos',
    category: 'remuneracao',
    enabled: true,
    isRequired: false,
    applicableTypes: ['clt_indeterminado', 'clt_experiencia'],
    content: `O empregado neste ato consente que poderão lhe ser descontados danos causados por condutas culposas, quais sejam: negligência, imprudência ou imperícia. A condição do desconto é a que melhor resguardar os interesses da EMPREGADORA, podendo a mesma, por mera liberalidade, ofertar parcelamento.`,
  },
  {
    id: 'compensacao_jornada',
    title: 'Compensação de Jornada',
    category: 'jornada',
    enabled: true,
    isRequired: false,
    applicableTypes: ['clt_indeterminado', 'clt_experiencia'],
    content: `A compensação de jornada se dará pela compensação dos débitos e créditos havidos dentro do mesmo mês de trabalho. A presença desta cláusula não permite ao empregado faltar ao serviço injustificadamente, sem prévia combinação com o empregador.`,
  },
  {
    id: 'local_trabalho_presencial',
    title: 'Local de Trabalho (Presencial)',
    category: 'teletrabalho',
    enabled: true,
    isRequired: false,
    applicableTypes: ['clt_indeterminado', 'clt_experiencia'],
    content: `O EMPREGADO(A) desempenhará suas funções na modalidade presencial. O empregador poderá transferir o empregado entre filiais, unidades do mesmo grupo econômico ou caso haja mudança de endereço da empresa, sem pagamento de qualquer adicional, desde que a mudança não importe a alteração do domicílio do EMPREGADO(A).`,
  },
  {
    id: 'local_trabalho_confianca',
    title: 'Local de Trabalho (Cargo de Confiança)',
    category: 'teletrabalho',
    enabled: false,
    isRequired: false,
    applicableTypes: ['clt_indeterminado', 'clt_experiencia'],
    content: `O empregador poderá transferir o empregado entre filiais, unidades do mesmo grupo econômico ou caso haja mudança de endereço da empresa, sem pagamento de qualquer adicional, tendo em vista a natureza do cargo.`,
  },
  {
    id: 'prazo_vigencia_especifico',
    title: 'Prazo de Vigência (Experiência)',
    category: 'rescisao',
    enabled: true,
    isRequired: false,
    applicableTypes: ['clt_experiencia'],
    content: `O presente contrato entrará em vigor a partir da sua assinatura, na condição de Contrato de Experiência, e terá vigência conforme definido, não excedendo o limite de 90 (noventa) dias. Ao final do prazo, o contrato poderá ser rescindido por qualquer das partes; caso contrário, será tacitamente convertido em contrato por tempo indeterminado.`,
  },
  {
    id: 'monitoramento_seguranca',
    title: 'Monitoramento e Segurança',
    category: 'equipamentos',
    enabled: true,
    isRequired: false,
    applicableTypes: ['clt_indeterminado', 'clt_experiencia'],
    content: `Fica o EMPREGADO comunicado e ciente que durante a permanência no local de trabalho está sendo monitorado por câmeras de segurança que possuem gravações de áudio e vídeo. A EMPREGADORA poderá fiscalizar e ter acesso a qualquer informação constante nos softwares utilizados no ambiente laborativo.`,
  },
  {
    id: 'uso_imagem',
    title: 'Uso da Imagem',
    category: 'imagem',
    enabled: true,
    isRequired: false,
    applicableTypes: ['clt_indeterminado', 'clt_experiencia'],
    content: `Fica o EMPREGADO comunicado e ciente que durante a permanência no local de trabalho está sendo monitorado por câmeras de segurança que possuem gravações de áudio e vídeo. A EMPREGADORA poderá fiscalizar e ter acesso a qualquer informação constante nos softwares utilizados.`,
  },
  {
    id: 'viagens',
    title: 'Viagens a Trabalho',
    category: 'disposicoes_gerais',
    enabled: true,
    isRequired: false,
    applicableTypes: ['clt_indeterminado', 'clt_experiencia'],
    content: `O EMPREGADO reconhece e concorda que pode ser solicitado a realizar viagens a trabalho. As despesas decorrentes serão custeadas pela Empresa mediante apresentação dos comprovantes pertinentes e de acordo com as políticas de reembolso vigentes.`,
  },
  {
    id: 'mobilidade_transferencia',
    title: 'Mobilidade e Transferência',
    category: 'disposicoes_gerais',
    enabled: true,
    isRequired: false,
    applicableTypes: ['clt_indeterminado', 'clt_experiencia'],
    content: `O(A) EMPREGADO(A) poderá ser transferido para outras unidades da empresa, dentro da mesma cidade ou em outra localidade, mediante aviso prévio.`,
  },
  {
    id: 'conflito_interesses',
    title: 'Proibição de Conflito de Interesses',
    category: 'nao_concorrencia',
    enabled: true,
    isRequired: false,
    applicableTypes: ['clt_indeterminado', 'clt_experiencia'],
    content: `O(A) EMPREGADO(A) compromete-se a não manter relações comerciais, diretas ou indiretas, com concorrentes, clientes ou fornecedores sem autorização da EMPREGADORA. O descumprimento pode ensejar rescisão por justa causa.`,
  },
  {
    id: 'uniforme_epis',
    title: 'Uso de Uniforme e EPIs',
    category: 'equipamentos',
    enabled: true,
    isRequired: false,
    applicableTypes: ['clt_indeterminado', 'clt_experiencia'],
    content: `O(A) EMPREGADO(A) deverá utilizar o uniforme e os Equipamentos de Proteção Individual (EPIs) fornecidos pela EMPREGADORA durante toda a jornada de trabalho. O não uso poderá gerar advertências e penalidades disciplinares.`,
  },
  {
    id: 'responsabilidade_ferramentas',
    title: 'Responsabilidade sobre Ferramentas e Materiais',
    category: 'equipamentos',
    enabled: true,
    isRequired: false,
    applicableTypes: ['clt_indeterminado', 'clt_experiencia'],
    content: `O(A) EMPREGADO(A) se responsabiliza pelo uso correto e conservação das ferramentas e materiais disponibilizados. Em caso de perda, extravio ou dano causado por negligência, poderá ser aplicada penalidade disciplinar além do desconto do valor correspondente.`,
  },
  {
    id: 'ambientes_risco',
    title: 'Regras para Trabalho em Ambientes de Risco',
    category: 'disposicoes_gerais',
    enabled: false,
    isRequired: false,
    applicableTypes: ['clt_indeterminado', 'clt_experiencia'],
    content: `O(A) EMPREGADO(A) reconhece que sua função pode exigir atividades em ambientes de risco. Compromete-se a seguir todas as normas de segurança e treinamentos oferecidos pela EMPREGADORA. O descumprimento estará sujeito a sanções disciplinares.`,
  },
  {
    id: 'controle_ponto',
    title: 'Controle de Ponto e Jornada',
    category: 'jornada',
    enabled: true,
    isRequired: false,
    applicableTypes: ['clt_indeterminado', 'clt_experiencia'],
    content: `O(A) EMPREGADO(A) deverá registrar sua jornada de trabalho pontualmente, utilizando sistema eletrônico definido pela empresa. A não realização do registro ou qualquer tentativa de fraude poderá resultar em sanções disciplinares.`,
  },
  {
    id: 'escalas_horas_extras',
    title: 'Escalas de Trabalho e Horas Extras',
    category: 'jornada',
    enabled: true,
    isRequired: false,
    applicableTypes: ['clt_indeterminado', 'clt_experiencia'],
    content: `O(A) EMPREGADO(A) poderá ser convocado para trabalhar em escalas diferenciadas, incluindo sábados, domingos e feriados. As horas extras serão remuneradas conforme previsto na CLT e poderão ser compensadas por folgas.`,
  },
  {
    id: 'politica_alimentacao',
    title: 'Política de Alimentação e Refeição',
    category: 'remuneracao',
    enabled: true,
    isRequired: false,
    applicableTypes: ['clt_indeterminado', 'clt_experiencia'],
    content: `A EMPREGADORA fornecerá vale-alimentação ou vale-refeição conforme política interna da empresa e/ou disposições da convenção coletiva de trabalho aplicável.`,
  },
  {
    id: 'higiene_saude',
    title: 'Política de Higiene e Saúde no Trabalho',
    category: 'disposicoes_gerais',
    enabled: true,
    isRequired: false,
    applicableTypes: ['clt_indeterminado', 'clt_experiencia'],
    content: `O(A) EMPREGADO(A) compromete-se a manter boas práticas de higiene pessoal e no ambiente de trabalho, respeitando as normas sanitárias estabelecidas pela EMPREGADORA.`,
  },

  // 5. DOS DESCONTOS
  {
    id: 'dos_descontos',
    title: 'Dos Descontos Salariais e Contribuições',
    category: 'remuneracao',
    enabled: true,
    isRequired: true,
    applicableTypes: ['clt_indeterminado', 'clt_experiencia'],
    content: `5.1. O(A) EMPREGADO(A) autoriza o(a) EMPREGADOR(A) a descontar de sua folha de pagamento a contribuição sindical/confederativa/assistencial de sua categoria econômica ou profissional.

5.1.1. Caso se oponha ao desconto, cabe ao EMPREGADO realizar sua manifestação nos moldes do instrumento coletivo, sendo que o desconto somente será suspenso após demonstrado que houve o cumprimento dos requisitos trazidos pela CCT.

5.2. O(A) EMPREGADO(A) autoriza o EMPREGADOR a efetuar todos os demais descontos previstos em Lei ou em instrumento coletivo.`,
  },

  // 6. DA VIGÊNCIA DO CONTRATO DE EXPERIÊNCIA
  {
    id: 'da_vigencia_experiencia',
    title: 'Da Vigência do Contrato de Experiência',
    category: 'rescisao',
    enabled: true,
    isRequired: false,
    applicableTypes: ['clt_experiencia'],
    content: `6.1. O presente contrato entrará em vigor a partir da sua assinatura, na condição de Contrato de Experiência, e terá vigência de 45 dias, podendo ser renovado por mais 45 dias, não ultrapassando o período máximo de 90 dias.

6.2. Ao final do prazo de vigência, o contrato poderá ser rescindido por qualquer das partes; caso contrário, será tacitamente convertido em contrato de trabalho por tempo indeterminado.`,
  },

  // 7. DAS DISPOSIÇÕES GERAIS E FORO
  {
    id: 'das_disposicoes_gerais',
    title: 'Das Disposições Gerais e Foro de Eleição',
    category: 'disposicoes_gerais',
    enabled: true,
    isRequired: true,
    applicableTypes: ['clt_indeterminado', 'clt_experiencia'],
    content: `7.1. O presente contrato obedece às normas da Consolidação das Leis do Trabalho, legislação previdenciária e demais disposições legais aplicáveis.

7.2. As partes elegem o foro da comarca de {{foro_cidade}} para dirimir quaisquer questões oriundas do presente contrato.`,
  },
];

export const CONTRACT_PRESETS: Record<ContractType, { name: string; description: string; defaultClauseIds: string[] }> = {
  clt_experiencia: {
    name: 'Contrato de Experiência',
    description: 'Contrato de trabalho com período probatório de 45+45 (até 90 dias) e conversão automática por prazo indeterminado.',
    defaultClauseIds: [
      'da_funcao',
      'do_horario_trabalho',
      'sigilo',
      'exclusividade_vinculo',
      'protecao_dados_seguranca',
      'propriedade_intelectual',
      'filmagem_captacao_audio',
      'monitoramento_equipamentos',
      'desconto_danos',
      'compensacao_jornada',
      'local_trabalho_presencial',
      'prazo_vigencia_especifico',
      'monitoramento_seguranca',
      'uso_imagem',
      'viagens',
      'mobilidade_transferencia',
      'conflito_interesses',
      'uniforme_epis',
      'responsabilidade_ferramentas',
      'controle_ponto',
      'escalas_horas_extras',
      'politica_alimentacao',
      'higiene_saude',
      'dos_descontos',
      'da_vigencia_experiencia',
      'das_disposicoes_gerais',
    ],
  },
  clt_indeterminado: {
    name: 'Contrato por Prazo Indeterminado',
    description: 'Contrato de trabalho padrão por prazo indeterminado sob a CLT com todas as garantias e cláusulas específicas.',
    defaultClauseIds: [
      'da_funcao',
      'do_horario_trabalho',
      'sigilo',
      'exclusividade_vinculo',
      'protecao_dados_seguranca',
      'propriedade_intelectual',
      'filmagem_captacao_audio',
      'monitoramento_equipamentos',
      'desconto_danos',
      'compensacao_jornada',
      'local_trabalho_presencial',
      'monitoramento_seguranca',
      'uso_imagem',
      'viagens',
      'mobilidade_transferencia',
      'conflito_interesses',
      'uniforme_epis',
      'responsabilidade_ferramentas',
      'controle_ponto',
      'escalas_horas_extras',
      'politica_alimentacao',
      'higiene_saude',
      'dos_descontos',
      'das_disposicoes_gerais',
    ],
  },
};
