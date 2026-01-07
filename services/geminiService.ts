
import { GoogleGenAI, Type } from "@google/genai";
import { Company, Sector } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateLeadsFromAI = async (sector: Sector, city: string): Promise<Company[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Berikan 5 data perusahaan fiktif tapi realistis di bidang ${sector} yang berlokasi di ${city}, Jawa Timur. Pastikan alamatnya detail dan nomor teleponnya menyerupai format aslinya.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              name: { type: Type.STRING },
              fullAddress: { type: Type.STRING },
              city: { type: Type.STRING },
              phone: { type: Type.STRING },
              email: { type: Type.STRING },
              sector: { type: Type.STRING },
              picName: { type: Type.STRING },
              picPhone: { type: Type.STRING },
            },
            required: ["id", "name", "fullAddress", "city", "phone", "email", "sector", "picName", "picPhone"]
          }
        }
      }
    });

    if (response.text) {
      const data = JSON.parse(response.text.trim());
      return data.map((item: any) => ({ ...item, isUnlocked: false }));
    }
    return [];
  } catch (error) {
    console.error("Error generating leads:", error);
    return [];
  }
};
