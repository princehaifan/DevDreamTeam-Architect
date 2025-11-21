import { GoogleGenAI } from "@google/genai";
import { Developer } from "../types";

export const generateArchitecture = async (
  projectIdea: string,
  team: Developer[]
): Promise<string> => {
  
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  const teamDescriptions = team.map(dev => 
    `- ${dev.name} (${dev.tags.join(', ')}): ${dev.bio}. Known for ${dev.company || 'independent work'}.`
  ).join('\n');

  const prompt = `
    You are a virtual CTO composed of the following board of experts:
    ${teamDescriptions}

    The user wants to build the following application:
    "${projectIdea}"

    Based strictly on the philosophies, preferred stacks, and expertise of the selected board members, create a comprehensive technical architecture.
    
    If conflicting opinions might exist (e.g., DHH vs Guillermo Rauch), highlight the debate but recommend a path based on the "majority" or the most suitable fit for this specific idea.

    Format the response in Markdown. Structure the response exactly as follows:

    # Architectural Blueprint

    ## 1. Executive Summary
    A high-level pitch of the tech strategy and why this specific board recommends it.

    ## 2. The "Dream Team" Perspective
    Brief, stylistic advice or quotes attributed to specific members (e.g., "Guillermo emphasizes edge caching here...", "DHH argues for simplicity...").

    ## 3. Key Architectural Decisions
    Highlight 3-4 critical architectural choices (e.g., Monolith vs Microservices, SQL vs NoSQL, Rendering Strategy) and the rationale behind them.

    ## 4. Detailed Tech Stack Breakdown
    *   **Frontend**: Frameworks, State Management, Styling.
    *   **Backend**: Runtime, Frameworks, API Style (REST/GraphQL/RPC).
    *   **Database**: Primary Store, Caching, Blob Storage.
    *   **Infrastructure**: Hosting/Deployment, CI/CD, Monitoring.

    ## 5. Scalability Strategy
    Specific strategies to handle growth (e.g., Horizontal scaling, Database sharding, Caching layers, Serverless concurrency).

    ## 6. Architecture Data Flow
    A text-based description of the request lifecycle (e.g., User -> Edge -> Server -> DB).

    ## 7. Potential Pitfalls & Risks
    What would this specific team warn against?
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "No response generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};