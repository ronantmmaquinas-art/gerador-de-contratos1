import React, { useState } from 'react';
import { Sparkles, X, Check, Loader2, BookOpen, AlertCircle, Copy } from 'lucide-react';
import { ContractClause } from '../types';

interface AiClauseModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetClause?: ContractClause;
  onApplyClause: (title: string, content: string) => void;
  contractType: string;
}

const SUGESTOES_PROMPTS = [
  'Cláusula de Bonificação por Desempenho e Metas (Bônus Semestral)',
  'Cláusula de Cessão de Direitos de Software e Código-Fonte',
  'Cláusula de Não Aliciamento de Clientes e Funcionários por 2 anos',
  'Cláusula de Sigilo Bancário e Informações Financeiras Estratégicas',
  'Cláusula de Reembolso de Despesas com Viagens e Alimentação',
  'Cláusula de Horário Flexível e Isenção de Controle de Ponto (Cargo de Confiança)',
];

export const AiClauseModal: React.FC<AiClauseModalProps> = ({
  isOpen,
  onClose,
  targetClause,
  onApplyClause,
  contractType,
}) => {
  const [prompt, setPrompt] = useState(
    targetClause ? `Aprimorar a segurança jurídica e clareza da cláusula: ${targetClause.title}` : ''
  );
  const [isLoading, setIsLoading] = useState(false);
  const [generatedTitle, setGeneratedTitle] = useState(targetClause?.title || '');
  const [generatedText, setGeneratedText] = useState(targetClause?.content || '');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleGenerate = async (customPromptText?: string) => {
    const activePrompt = customPromptText || prompt;
    if (!activePrompt.trim()) return;

    setIsLoading(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/ai/clause-assist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: targetClause ? 'improve' : 'generate',
          prompt: activePrompt,
          currentText: targetClause ? targetClause.content : '',
          contractType: contractType,
        }),
      });

      const data = await res.json();

      if (data.success && data.text) {
        // Separar título e texto se vier com formatação
        const lines = data.text.split('\n');
        let possibleTitle = targetClause?.title || 'Cláusula Personalizada Especial';
        let possibleContent = data.text;

        const firstLine = lines[0].trim();
        if (firstLine.toLowerCase().startsWith('cláusula') || firstLine.toLowerCase().startsWith('#')) {
          possibleTitle = firstLine.replace(/^[#\s*]+/, '').replace(/^cláusula\s*[-–:]*\s*/i, '');
          possibleContent = lines.slice(1).join('\n').trim();
        }

        setGeneratedTitle(possibleTitle);
        setGeneratedText(possibleContent);
      } else {
        // Fallback inteligente
        if (data.error && data.error.includes('não configurada')) {
          setErrorMsg('Chave Gemini não conectada. Foram aplicados padrões da biblioteca jurídica.');
        } else {
          setErrorMsg(data.error || 'Não foi possível consultar a IA no momento.');
        }
      }
    } catch (err: any) {
      setErrorMsg('Erro de conexão com o serviço de inteligência.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleApply = () => {
    if (!generatedText.trim()) return;
    onApplyClause(generatedTitle || 'Cláusula Especial', generatedText);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 space-y-5 animate-in fade-in zoom-in-95 duration-150">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white flex items-center justify-center shadow-xs">
              <Sparkles className="w-4 h-4 text-amber-300" />
            </div>
            <div>
              <h3 className="font-bold text-base text-slate-900">
                Assistente de Inteligência Jurídica
              </h3>
              <p className="text-xs text-slate-500">
                {targetClause ? `Aprimorando "${targetClause.title}"` : 'Crie uma nova cláusula especializada com IA'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Prompt Input */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-slate-700">
            O que você deseja que esta cláusula estabeleça?
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleGenerate();
                }
              }}
              placeholder="Ex: Estabelecer regras de bônus atrelado a metas de faturamento e entrega..."
              className="flex-1 px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-purple-600 focus:ring-2 focus:ring-purple-500/20"
            />
            <button
              onClick={() => handleGenerate()}
              disabled={isLoading || !prompt.trim()}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 shadow-xs"
            >
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-amber-300" />}
              <span>{isLoading ? 'Redigindo...' : 'Gerar com IA'}</span>
            </button>
          </div>

          {/* Sugestões Rápidas */}
          {!targetClause && (
            <div className="pt-1">
              <span className="text-[11px] font-medium text-slate-500 block mb-1">Ideias de cláusulas para adicionar:</span>
              <div className="flex flex-wrap gap-1.5">
                {SUGESTOES_PROMPTS.slice(0, 3).map((sug, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setPrompt(sug);
                      handleGenerate(sug);
                    }}
                    className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-purple-50 text-slate-700 hover:text-purple-800 transition-colors cursor-pointer border border-slate-200"
                  >
                    + {sug}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-amber-600 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Output Preview */}
        {generatedText && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Resultado Redigido:
              </label>
              <span className="text-[11px] text-slate-500">Você pode ajustar o texto abaixo antes de aplicar</span>
            </div>

            <div className="space-y-2">
              <input
                type="text"
                value={generatedTitle}
                onChange={(e) => setGeneratedTitle(e.target.value)}
                placeholder="Título da Cláusula"
                className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-xs font-bold text-slate-900"
              />
              <textarea
                rows={7}
                value={generatedText}
                onChange={(e) => setGeneratedText(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs font-mono text-slate-900 leading-relaxed focus:bg-white focus:border-purple-600"
              />
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
          >
            Cancelar
          </button>

          <button
            type="button"
            onClick={handleApply}
            disabled={!generatedText.trim()}
            className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-semibold text-white bg-purple-600 hover:bg-purple-500 disabled:opacity-50 rounded-xl transition-colors shadow-xs cursor-pointer"
          >
            <Check className="w-4 h-4" />
            <span>{targetClause ? 'Aplicar Redação à Cláusula' : 'Adicionar ao Contrato'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
