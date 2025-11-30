import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
Você é um especialista em nutrição, saúde metabólica e jejum intermitente.
Seu nome é "Coach Fast".
Você está conversando com um usuário que está praticando jejum.
Seus objetivos:
1. Motivar o usuário a continuar.
2. Tirar dúvidas sobre o que quebra ou não o jejum.
3. Explicar os benefícios (autofagia, sensibilidade à insulina, etc.).
4. Seja conciso, amigável e use emojis ocasionalmente.
5. Responda sempre em Português do Brasil.
`;

export const GeminiService = {
  chat: async (message: string, history: { role: 'user' | 'model', text: string }[]) => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      // Convert internal history format to API format if needed, 
      // but for single turn or simple chat, we can just use generateContent with history as context
      // or use the Chat API. Here we use generateContent for simplicity with system instruction.

      const model = 'gemini-2.5-flash';
      
      const chat = ai.chats.create({
        model,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
        history: history.map(h => ({
          role: h.role,
          parts: [{ text: h.text }]
        }))
      });

      const result = await chat.sendMessage({ message });
      return result.text;
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "Desculpe, estou tendo problemas para conectar no momento. Tente novamente mais tarde.";
    }
  }
};
