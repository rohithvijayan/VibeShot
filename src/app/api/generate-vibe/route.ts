import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextRequest, NextResponse } from 'next/server';

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

// Default fallback vibe
const defaultVibe = {
    caption: "Built Different",
    captionColor: "#ffffff",
    backgroundType: "gradient",
    backgroundColors: ["#667eea", "#764ba2"]
};

// System prompt for Gemini
const systemPrompt = `You are an Expert UI Designer specializing in app marketing visuals. 
Your task is to generate styling for a screenshot marketing asset based on the user's description.

You must return ONLY valid JSON with this exact structure (no markdown, no explanation):
{
  "caption": "A punchy 3-5 word marketing headline",
  "captionColor": "#HexCode",
  "backgroundType": "gradient",
  "backgroundColors": ["#StartHex", "#EndHex"]
}

Guidelines:
- Caption should be catchy, memorable, and match the app's vibe
- Background colors should complement the described aesthetic
- For dark themes: use deep purples, blues, blacks
- For light themes: use soft pastels, whites, light blues
- For bold themes: use vibrant gradients
- For minimalist: use subtle, muted tones
- captionColor should contrast well with the background

Examples of good captions:
- "Built Different" (tech)
- "Simply Beautiful" (minimalist)
- "Your Data, Secured" (privacy)
- "Trade Smarter" (finance)`;

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { userPrompt, currentVibe } = body;

        if (!userPrompt || typeof userPrompt !== 'string') {
            return NextResponse.json(
                { error: 'Missing or invalid userPrompt' },
                { status: 400 }
            );
        }

        if (!process.env.GEMINI_API_KEY) {
            console.warn('GEMINI_API_KEY not set, returning default vibe');
            return NextResponse.json(defaultVibe);
        }

        // Create the model
        const model = genAI.getGenerativeModel({
            model: 'gemini-1.5-flash',
            generationConfig: {
                temperature: 0.7,
                topP: 0.8,
                maxOutputTokens: 256,
            }
        });

        // Build the prompt
        const prompt = `${systemPrompt}

User's app description: "${userPrompt}"
${currentVibe ? `Current style context: ${currentVibe}` : ''}

Generate the JSON now:`;

        // Generate content
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Parse JSON from response (handle potential markdown wrapper)
        let vibeData;
        try {
            // Try to extract JSON from the response
            const jsonMatch = text.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                vibeData = JSON.parse(jsonMatch[0]);
            } else {
                throw new Error('No JSON found in response');
            }

            // Validate required fields
            if (!vibeData.caption || !vibeData.backgroundColors || !Array.isArray(vibeData.backgroundColors)) {
                throw new Error('Invalid response structure');
            }

            // Ensure we have valid hex colors
            vibeData.captionColor = vibeData.captionColor || '#ffffff';
            vibeData.backgroundType = vibeData.backgroundType || 'gradient';

            if (vibeData.backgroundColors.length < 2) {
                vibeData.backgroundColors = [vibeData.backgroundColors[0] || '#667eea', '#764ba2'];
            }

        } catch (parseError) {
            console.error('Failed to parse Gemini response:', text, parseError);
            return NextResponse.json(defaultVibe);
        }

        return NextResponse.json(vibeData);

    } catch (error) {
        console.error('Error generating vibe:', error);
        return NextResponse.json(defaultVibe);
    }
}
