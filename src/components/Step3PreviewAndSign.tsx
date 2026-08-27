import React, { useState } from 'react';
import { 
  Download, 
  Printer, 
  Copy, 
  Check, 
  Save, 
  ArrowLeft, 
  FileCheck, 
  ShieldCheck, 
  Calendar,
  MapPin,
  CheckCircle2,
  Building2,
  User
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { FullContract } from '../types';
import { 
  downloadContractPDF, 
  interpolateVariables, 
  getContractTitle,
  formatarDataExtensa
} from '../utils/contractFormatter';

interface Step3PreviewAndSignProps {
  contract: FullContract;
  onChangeContract: (updated: FullContract) => void;
  onPrevStep: () => void;
  onSaveContractToStorage: () => void;
}

export const Step3PreviewAndSign: React.FC<Step3PreviewAndSignProps> = ({
  contract,
  onChangeContract,
  onPrevStep,
  onSaveContractToStorage,
}) => {
  const [copied, setCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [savedToast, setSavedToast] = useState(false);

  const activeClauses = contract.clausulas.filter((c) => c.enabled);
  const title = getContractTitle(contract.detalhes.tipo);

  const updateAssinaturas = (field: string, value: any) => {
    onChangeContract({
      ...contract,
      assinaturas: {
        ...contract.assinaturas,
        [field]: value,
      },
    });
  };

  const handleDownloadPDF = async () => {
    try {
      setIsDownloading(true);
      await downloadContractPDF(contract);
      
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch {
        // ignore
      }
    } catch (err) {
      console.error('Erro ao gerar PDF:', err);
    } finally {
      setIsDownloading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    let text = `${title}\n\n`;
    text += `1. Da qualificação das partes\n\n`;
    text += `1.1. Empregador\n`;
    text += `${contract.empresa.razaoSocial || 'TM MÁQUINAS LTDA.'}, pessoa jurídica de direito privado, inscrita sob o CNPJ nº ${contract.empresa.cnpj || '10.394.100/0001-01'}, com sede em ${contract.empresa.endereco || ''}, ${contract.empresa.numero || ''}${contract.empresa.complemento ? ' - ' + contract.empresa.complemento : ''}, ${contract.empresa.bairro || ''}, ${contract.empresa.cidade || ''}/${contract.empresa.uf || ''}, CEP ${contract.empresa.cep || ''}.\n\n`;
    
    text += `1.2. Empregado\n`;
    text += `${contract.colaborador.nome || 'RONAN BUENO DE OLIVEIRA'}, pessoa física, inscrita sob o CPF sob o nº ${contract.colaborador.cpf || '032.891.609-98'}, ${contract.colaborador.estadoCivil || 'casado(a)'}, residente em ${contract.colaborador.endereco || ''}, ${contract.colaborador.numero || ''}${contract.colaborador.complemento ? ' - ' + contract.colaborador.complemento : ''}, ${contract.colaborador.bairro || ''}, ${contract.colaborador.cidade || ''}, ${contract.colaborador.uf || ''}, CEP ${contract.colaborador.cep || ''}.\n\n`;

    activeClauses.forEach((c, idx) => {
      text += `${idx + 2}. ${c.title}\n`;
      text += `${interpolateVariables(c.content, contract)}\n\n`;
    });

    text += `Por estarem em pleno acordo, as partes contratantes assinam o presente Contrato em duas vias.\n\n`;
    text += `${contract.assinaturas.cidadeAssinatura || contract.empresa.cidade || 'Rio Negrinho'}, ${formatarDataExtensa(contract.assinaturas.dataAssinatura)}.\n\n`;
    text += `Empregado: ____________________________________\n${contract.colaborador.nome || 'RONAN BUENO DE OLIVEIRA'}\nCPF: ${contract.colaborador.cpf || '032.891.609-98'}\n\n`;
    text += `Empregador: ___________________________________\n${contract.empresa.razaoSocial || 'TM MÁQUINAS LTDA.'}\nCNPJ: ${contract.empresa.cnpj || '10.394.100/0001-01'}\n`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSaveDraft = () => {
    onSaveContractToStorage();
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      
      {/* Action Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 rounded-2xl p-6 text-white shadow-xl flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 print:hidden">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-400 text-xs font-semibold uppercase tracking-wider flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Contrato Pronto para Emissão
            </span>
            <span className="text-slate-400 text-xs font-mono">
              | Doc ID: {contract.assinaturas.codigoVerificacaoDoc}
            </span>
          </div>
          <h2 className="text-xl font-bold mt-1 text-white">
            Visualização do Contrato
          </h2>
          <p className="text-sm text-slate-300 mt-1 max-w-2xl">
            Revise a redação completa com as {activeClauses.length} cláusulas selecionadas e adaptadas, confira o local e data de emissão e gere o arquivo PDF para impressão e assinatura.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5 flex-wrap shrink-0">
          <button
            onClick={onPrevStep}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl transition-all cursor-pointer border border-slate-700"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Editar Cláusulas</span>
          </button>

          <button
            onClick={handleSaveDraft}
            id="btn-save-contract-draft"
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl transition-all cursor-pointer border border-slate-700"
          >
            <Save className="w-4 h-4 text-amber-400" />
            <span>{savedToast ? 'Salvo!' : 'Salvar no Histórico'}</span>
          </button>

          <button
            onClick={handleCopyText}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl transition-all cursor-pointer border border-slate-700"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copiado!' : 'Copiar Texto'}</span>
          </button>

          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl transition-all cursor-pointer border border-slate-700"
          >
            <Printer className="w-4 h-4 text-sky-400" />
            <span>Imprimir</span>
          </button>

          <button
            onClick={handleDownloadPDF}
            id="btn-download-pdf-official"
            disabled={isDownloading}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-sm font-bold rounded-xl transition-all shadow-lg shadow-emerald-700/30 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>{isDownloading ? 'Gerando PDF...' : 'Baixar PDF Oficial'}</span>
          </button>
        </div>
      </div>

      {/* Grid Layout: Config Emissão & A4 Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Painel de Controle de Emissão (4 cols) */}
        <div className="lg:col-span-4 space-y-6 print:hidden">
          
          {/* Dados de Local & Data da Emissão */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 space-y-4">
            <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100">
              <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center">
                <FileCheck className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900">
                  Data & Local da Emissão
                </h3>
                <p className="text-[11px] text-slate-500">
                  Definição do foro e fechamento contratual
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  Cidade da Assinatura
                </label>
                <input
                  type="text"
                  value={contract.assinaturas.cidadeAssinatura}
                  onChange={(e) => updateAssinaturas('cidadeAssinatura', e.target.value)}
                  placeholder="Rio Negrinho"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  Data da Assinatura
                </label>
                <input
                  type="date"
                  value={contract.assinaturas.dataAssinatura}
                  onChange={(e) => updateAssinaturas('dataAssinatura', e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Resumo das Partes */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 space-y-3">
            <h4 className="font-bold text-xs text-slate-800 uppercase tracking-wider">
              Partes Contratantes
            </h4>
            
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                <Building2 className="w-3.5 h-3.5 text-blue-600" />
                <span>Empregador:</span>
              </div>
              <p className="text-xs text-slate-700 font-medium">{contract.empresa.razaoSocial || 'TM MÁQUINAS LTDA.'}</p>
              <p className="text-[11px] text-slate-500 font-mono">CNPJ: {contract.empresa.cnpj || '10.394.100/0001-01'}</p>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                <User className="w-3.5 h-3.5 text-emerald-600" />
                <span>Empregado:</span>
              </div>
              <p className="text-xs text-slate-700 font-medium">{contract.colaborador.nome || 'RONAN BUENO DE OLIVEIRA'}</p>
              <p className="text-[11px] text-slate-500 font-mono">CPF: {contract.colaborador.cpf || '032.891.609-98'}</p>
            </div>
          </div>

          {/* Quick Checklist */}
          <div className="bg-emerald-50 rounded-2xl border border-emerald-200/80 p-4 space-y-2">
            <div className="flex items-center gap-2 text-emerald-800 text-xs font-bold">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Conformidade do Documento</span>
            </div>
            <ul className="text-[11px] text-emerald-700 space-y-1 pl-1">
              <li className="flex items-center gap-1.5">
                <Check className="w-3 h-3 text-emerald-600" /> Cláusulas adaptadas conforme modelo da empresa
              </li>
              <li className="flex items-center gap-1.5">
                <Check className="w-3 h-3 text-emerald-600" /> Qualificação completa de empregador e empregado
              </li>
              <li className="flex items-center gap-1.5">
                <Check className="w-3 h-3 text-emerald-600" /> Jornada com compensação diária e almoço de 30 min
              </li>
              <li className="flex items-center gap-1.5">
                <Check className="w-3 h-3 text-emerald-600" /> Disposições de sigilo, EPIs, LGPD e regras internas
              </li>
            </ul>
          </div>
        </div>

        {/* Right Side: Documento A4 Timbrado Profissional (8 cols) */}
        <div className="lg:col-span-8">
          
          <div className="bg-white rounded-2xl shadow-xl border border-slate-300 p-8 sm:p-12 text-slate-900 font-serif leading-relaxed text-sm space-y-6 select-text max-w-4xl mx-auto print:shadow-none print:border-none print:p-0">
            
            {/* Header Documento Timbrado */}
            <div className="border-b-2 border-slate-800 pb-4 text-center space-y-1">
              <h1 className="text-base sm:text-lg font-bold font-sans tracking-wide text-slate-900 uppercase">
                {title}
              </h1>
              <div className="text-[11px] font-sans text-slate-500 flex items-center justify-center gap-3 pt-1">
                <span>Doc ID: #{contract.assinaturas.codigoVerificacaoDoc}</span>
                <span>•</span>
                <span>Emitido em: {formatarDataExtensa(contract.assinaturas.dataAssinatura)}</span>
              </div>
            </div>

            {/* 1. Da qualificação das partes */}
            <div className="space-y-3 text-justify text-xs sm:text-[13px] leading-relaxed">
              <h2 className="font-sans font-bold text-sm text-slate-900">
                1. Da qualificação das partes
              </h2>

              <div className="space-y-1">
                <h3 className="font-sans font-bold text-xs text-slate-800">
                  1.1. Empregador
                </h3>
                <p className="text-slate-800">
                  <strong>{contract.empresa.razaoSocial || 'TM MÁQUINAS LTDA.'}</strong>, pessoa jurídica de direito privado, inscrita sob o CNPJ nº <strong>{contract.empresa.cnpj || '10.394.100/0001-01'}</strong>, com sede em {contract.empresa.endereco || 'AVENIDA KLAUS SCHUMACHER'}, {contract.empresa.numero || '492'}{contract.empresa.complemento ? ' - ' + contract.empresa.complemento : ''}, {contract.empresa.bairro || 'INDUSTRIAL SUL'}, {contract.empresa.cidade || 'RIO NEGRINHO'}/{contract.empresa.uf || 'SC'}, CEP {contract.empresa.cep || '89295-752'}.
                </p>
              </div>

              <div className="space-y-1 pt-1">
                <h3 className="font-sans font-bold text-xs text-slate-800">
                  1.2. Empregado
                </h3>
                <p className="text-slate-800">
                  <strong>{contract.colaborador.nome || 'RONAN BUENO DE OLIVEIRA'}</strong>, pessoa física, inscrita sob o CPF sob o nº <strong>{contract.colaborador.cpf || '032.891.609-98'}</strong>, {contract.colaborador.estadoCivil || 'casado(a)'}, residente em {contract.colaborador.endereco || 'RUA MICHALINA ORIBKA GOMES'}, {contract.colaborador.numero || '145'}{contract.colaborador.complemento ? ' - ' + contract.colaborador.complemento : ''}, {contract.colaborador.bairro || 'CRUZEIRO'}, {contract.colaborador.cidade || 'RIO NEGRINHO'}, {contract.colaborador.uf || 'SC'}, CEP {contract.colaborador.cep || '89296-614'}.
                </p>
              </div>
            </div>

            {/* Cláusulas Numeradas */}
            <div className="space-y-5 pt-2">
              {activeClauses.map((clause, idx) => {
                const parsedContent = interpolateVariables(clause.content, contract);
                const paragraphs = parsedContent.split('\n\n');

                return (
                  <div key={clause.id} className="space-y-1.5 text-justify text-xs sm:text-[13px] leading-relaxed">
                    <h3 className="font-sans font-bold text-xs sm:text-[13px] text-slate-900">
                      {idx + 2}. {clause.title}
                    </h3>
                    {paragraphs.map((p, pIdx) => (
                      <p key={pIdx} className="text-slate-800 whitespace-pre-wrap">
                        {p}
                      </p>
                    ))}
                  </div>
                );
              })}
            </div>

            {/* Fecho */}
            <div className="pt-4 text-xs sm:text-[13px] text-slate-800">
              <p>
                Por estarem em pleno acordo, as partes contratantes assinam o presente Contrato em duas vias.
              </p>
            </div>

            {/* Local e Data */}
            <div className="pt-4 text-right font-sans text-xs sm:text-sm text-slate-800">
              {contract.assinaturas.cidadeAssinatura || contract.empresa.cidade || 'Rio Negrinho'}, {formatarDataExtensa(contract.assinaturas.dataAssinatura)}.
            </div>

            {/* Assinaturas Principais */}
            <div className="pt-10 grid grid-cols-2 gap-10 text-center font-sans text-xs">
              
              {/* Empregado */}
              <div className="space-y-2 flex flex-col items-center">
                <div className="h-10 w-full"></div>
                <div className="border-t border-slate-800 pt-2 w-full">
                  <div className="font-bold text-slate-900">
                    Empregado: {contract.colaborador.nome || 'RONAN BUENO DE OLIVEIRA'}
                  </div>
                  <div className="text-[11px] text-slate-600">
                    CPF: {contract.colaborador.cpf || '032.891.609-98'}
                  </div>
                </div>
              </div>

              {/* Empregador */}
              <div className="space-y-2 flex flex-col items-center">
                <div className="h-10 w-full"></div>
                <div className="border-t border-slate-800 pt-2 w-full">
                  <div className="font-bold text-slate-900">
                    Empregador: {contract.empresa.razaoSocial || 'TM MÁQUINAS LTDA.'}
                  </div>
                  <div className="text-[11px] text-slate-600">
                    CNPJ: {contract.empresa.cnpj || '10.394.100/0001-01'}
                  </div>
                </div>
              </div>

            </div>

            {/* Rodapé Verificação */}
            <div className="pt-8 border-t border-slate-200 text-center text-[10px] font-sans text-slate-400 flex items-center justify-between">
              <span>Plataforma de Contratos de Trabalho • Modelo TM Máquinas</span>
              <span className="font-mono">Código de Autenticidade: {contract.assinaturas.codigoVerificacaoDoc}</span>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
