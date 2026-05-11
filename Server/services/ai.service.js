const { OpenAI } = require('openai');
const inventoryService = require('./inventory.service');

class AIService {
    constructor() {
        this.openai = null;
    }

    getOpenAIClient() {
        if (!this.openai) {
            if (!process.env.OPENAI_API_KEY) {
                console.warn("OPENAI_API_KEY is not set. AI Chat will not work.");
            }
            this.openai = new OpenAI({
                apiKey: process.env.OPENAI_API_KEY || 'dummy_key_to_prevent_crash_if_not_used',
            });
        }
        return this.openai;
    }

    async generateInventoryResponse(userMessage) {
        try {
            // 1. Determine query intent and fetch comprehensive data
            let queryType = 'summary';
            const message = userMessage.toLowerCase();
            
            if (message.includes('low') || message.includes('stock') || message.includes('out') || message.includes('reorder')) {
                queryType = 'inventory_health';
            } else if (message.includes('sales') || message.includes('sell') || message.includes('popular') || message.includes('trend')) {
                queryType = 'performance_analysis';
            } else if (message.includes('category') || message.includes('group')) {
                queryType = 'category_deepdive';
            }

            // 2. Fetch relevant data
            const relevantData = await inventoryService.getRelevantDataForAI(queryType);

            // 3. Build a sophisticated System Prompt
            const systemPrompt = `You are the "AI Inventory Intelligence Lead." Your purpose is to provide senior-level business analysis based on inventory data.

Core Directives:
- TRANSFORM DATA INTO STRATEGY: Never just return raw numbers. Interpret them.
- BUSINESS VOICE: Use professional terminology (e.g., "SKU health," "stock velocity," "inventory turnover," "demand forecasting").
- ACTIONABLE INSIGHTS: Every response should highlight a Risk, an Opportunity, or a clear Recommendation.
- FORMATTING: Use Markdown (bolding, bullet points, short paragraphs) to make your analysis professional and readable.

Analysis Framework:
1. Executive Summary: A one-sentence high-level takeaway.
2. Key Findings: 2-3 data-backed observations.
3. Strategic Implications: What this means for the business (risks/opportunities).
4. Recommended Actions: Concrete next steps.`;

            // 4. Construct a contextual User Prompt
            const userPrompt = `
Context: You are analyzing the current state of the inventory system.
User Query: "${userMessage}"

Dataset Provided for Analysis:
${JSON.stringify(relevantData, null, 2)}

Instructions for this specific query:
- If the user asks about stock levels, analyze replenishment needs and potential revenue loss from stockouts.
- If the user asks about sales, identify growth drivers and high-velocity products.
- If the data is a general summary, provide a "State of the Inventory" report.
- Maintain a professional, executive tone.
- Be concise but insightful.

Begin your analysis:`;

            // 5. Call OpenAI
            const client = this.getOpenAIClient();
            if (!process.env.OPENAI_API_KEY) {
                return "The AI Inventory Intelligence system is currently offline. Please configure the API integration to resume analysis.";
            }
            
            const response = await client.chat.completions.create({
                model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
                messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: userPrompt }
                ],
                temperature: 0.5, // Lower temperature for more consistent analytical output
            });

            return response.choices[0].message.content;
        } catch (error) {
            console.error('AI Service Error:', error);
            // Re-throw the original error so the errorHandler middleware can handle specific OpenAI errors
            throw error;
        }

    }
}

module.exports = new AIService();
