import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // AI Clause generation / improvement
  app.post('/api/ai/clause-assist', async (req, res) => {
    try {
      const { action, prompt, context, currentText, contractType } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return res.status(200).json({
          success: false,
          error: 'Chave de API Gemini não configurada no servidor. Usando modelos pré-definidos da biblioteca jurídica.',
        });
      }

      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      let systemPrompt = `Você é um advogado especialista em Direito do Trabalho e Direito Contratual no Brasil (CLT, Lei da Terceirização, Código Civil, LGPD).
Sua missão é redigir ou aprimorar cláusulas contratuais de trabalho e prestação de serviços com rigor técnico jurídico, clareza, proteção equilibrada para as partes e redação formal em português do Brasil.

Use formatação jurídica padrão:
- Título da Cláusula (ex: "CLÁUSULA - DA CONFIDENCIALIDADE")
- Caput da cláusula
- Parágrafos quando aplicável (ex: "Parágrafo Primeiro: ...", "Parágrafo Segundo: ...")

Use marcadores dinâmicos como {{nome_colaborador}}, {{empresa}}, {{salario}}, {{cargo}}, {{jornada}} quando fizer sentido para tornar o texto reutilizável.`;

      let userPrompt = '';
      if (action === 'improve') {
        userPrompt = `Revise e aprimore a seguinte cláusula para um contrato do tipo "${contractType || 'Trabalho'}":
Texto Atual:
${currentText}

Instruções adicionais: ${prompt || 'Melhore a segurança jurídica e clareza textual.'}`;
      } else if (action === 'generate') {
        userPrompt = `Crie uma cláusula jurídica completa e personalizada para um contrato do tipo "${contractType || 'CLT'}".
Objetivo da cláusula solicitada: ${prompt}
Contexto do contrato: ${context || 'Geral'}`;
      } else {
        userPrompt = prompt;
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: userPrompt,
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.3,
        },
      });

      const generatedText = response.text || '';
      return res.json({
        success: true,
        text: generatedText,
      });
    } catch (err: any) {
      console.error('Error in clause-assist API:', err);
      return res.status(500).json({
        success: false,
        error: err?.message || 'Erro ao processar solicitação de inteligência jurídica.',
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
