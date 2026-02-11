
import { GoogleGenAI, Type } from "@google/genai";
import { SongData } from "./types";

export async function generateAndyLauSong(userRequest: string, preferences: { pitch: string, era: string }): Promise<SongData> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `你是一位华语乐坛传奇制作人，专门创作“华式”苦情歌（刘德华风格）。
    
    用户创作背景: ${userRequest}
    声音偏好: ${preferences.pitch}
    时代风格: ${preferences.era}
    
    【核心艺术要求】：
    1. 歌词：必须有典型的华式“深情男人的无奈”，押韵自然，句式工整。
    2. 旋律感：副歌（Chorus）部分必须有明显的记忆点。
    3. Suno AI 指令：
       - Style: 必须包含 "Baritone, male vocal, 1990s C-pop, emotional ballad, subtle vibrato, melancholic".
       - Description: 必须详细描述器乐（如：孤单的钢琴开头，副歌加入浓郁的管弦乐和萨克斯）。
    
    返回 JSON 格式数据。`;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          lyrics: { type: Type.STRING, description: "包含 [Verse], [Chorus] 等标签的歌词" },
          sunoPrompt: {
            type: Type.OBJECT,
            properties: {
              style: { type: Type.STRING },
              description: { type: Type.STRING }
            },
            required: ["style", "description"]
          },
          singingTips: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          musicalAnalysis: { type: Type.STRING }
        },
        required: ["title", "lyrics", "sunoPrompt", "singingTips", "musicalAnalysis"]
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    throw new Error("解析歌词数据失败，请重试");
  }
}
