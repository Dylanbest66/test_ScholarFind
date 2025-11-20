import { GoogleGenAI } from "@google/genai";
import { SearchResult, Journal, GroundingSource } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const searchSSCIJournals = async (query: string): Promise<SearchResult> => {
  const modelId = 'gemini-2.5-flash';
  
  const prompt = `
    Task: Find high-quality SSCI (Social Sciences Citation Index) journals related to the topic: "${query}".
    
    MANDATORY SEARCH INSTRUCTIONS:
    1. **VERIFY PARTITIONS**: You MUST use the 'googleSearch' tool to explicitly find the current **JCR Quartile (Q1-Q4)** for each journal in the SSCI category. Search for queries like "[Journal Name] JCR quartile 2024" or "[Journal Name] SSCI partition". Accuracy here is critical.
    2. **VERIFY WEBSITE**: Use Google Search to find the official journal website.
    3. **VERIFY IMPACT**: Use Google Search to find the latest Impact Factor.

    Output Requirements:
    1. Provide a helpful summary text explaining the landscape of journals for this topic.
    2. CRITICALLY: After the summary, strictly output a JSON code block (wrapped in \`\`\`json ... \`\`\`) containing a list of the top 5-8 recommended journals.
    
    The JSON structure for each journal in the list must be:
    {
      "title": "Journal Name",
      "publisher": "Publisher Name",
      "impactFactor": "e.g. 4.5",
      "quartile": "e.g. Q1", 
      "description": "A brief 1-sentence description of scope.",
      "issn": "ISSN if available",
      "tags": ["tag1", "tag2"],
      "website": "The official website URL. If strictly not found, return an empty string \"\"."
    }

    Ensure the JSON is valid. The 'quartile' field should ideally be 'Q1', 'Q2', 'Q3', or 'Q4'.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        temperature: 0.5, // Lower temperature for more factual grounding
      },
    });

    const text = response.text || "";
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    // Extract Grounding Sources
    const sources: GroundingSource[] = groundingChunks
      .filter((c: any) => c.web?.uri && c.web?.title)
      .map((c: any) => ({
        title: c.web.title,
        uri: c.web.uri
      }));

    // Extract JSON block
    const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/) || text.match(/```\n([\s\S]*?)\n```/);
    let journals: Journal[] = [];
    let summary = text;

    if (jsonMatch && jsonMatch[1]) {
      try {
        const rawJournals = JSON.parse(jsonMatch[1]);
        journals = rawJournals.map((j: any, index: number) => ({
          id: `gen-${index}-${Date.now()}`,
          title: j.title || "Unknown Title",
          publisher: j.publisher || "Unknown Publisher",
          impactFactor: j.impactFactor || "N/A",
          quartile: j.quartile || "N/A",
          description: j.description || "No description available.",
          issn: j.issn,
          tags: j.tags || [],
          website: j.website
        }));
        // Remove the JSON block from the summary for cleaner display
        summary = text.replace(jsonMatch[0], '').trim();
      } catch (e) {
        console.error("Failed to parse JSON from AI response", e);
        // Fallback: if parsing fails, we still show the text summary.
      }
    }

    return {
      journals,
      summary,
      groundingSources: sources
    };

  } catch (error) {
    console.error("Error searching journals:", error);
    throw error;
  }
};

export const chatWithAssistant = async (history: {role: string, parts: [{text: string}]}[], message: string) => {
  // Using a chat session for follow-up questions
  const chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    history: history,
    config: {
       systemInstruction: "You are a helpful academic research assistant skilled in bibliometrics and SSCI journals. Keep answers concise and professional."
    }
  });

  const result = await chat.sendMessage({ message });
  return result.text;
};