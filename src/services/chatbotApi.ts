import OpenAI from 'openai';

// Initialize OpenAI - you can get API key from https://platform.openai.com/api-keys
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY, // Store in .env file
  dangerouslyAllowBrowser: true // Only for frontend implementation
});

// For production, you should create a backend endpoint instead
export const getAIResponse = async (userMessage: string): Promise<string> => {
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo", // Use gpt-4 if you have access
      messages: [
        {
          role: "system",
          content: `You are a career guidance assistant for Indian students. Help them with:
          - Career options in Science, Commerce, Arts streams
          - College recommendations in India
          - Scholarship information
          - Aptitude test interpretation
          - Educational guidance
          Be friendly, supportive, and provide specific information about Indian education system.`
        },
        {
          role: "user",
          content: userMessage
        }
      ],
      max_tokens: 500,
      temperature: 0.7,
    });

    return completion.choices[0]?.message?.content || "I'm not sure how to help with that. Can you try asking differently?";
  } catch (error) {
    console.error("OpenAI API error:", error);
    return "I'm having trouble connecting right now. Please try again later.";
  }
};

// Fallback to rule-based if API fails
export const getFallbackResponse = (userInput: string): string => {
  const input = userInput.toLowerCase();
  
  if (input.includes('hello') || input.includes('hi')) {
    return "Hello! I'm here to help with career guidance. What would you like to know?";
  }
  
  if (input.includes('career') || input.includes('stream')) {
    return "Based on your aptitude test results, I can suggest careers in Science, Commerce, or Arts. Would you like to explore specific career paths?";
  }
  
  if (input.includes('science') || input.includes('engineering')) {
    return "Science stream offers great opportunities! Engineering, Medicine, Research, Data Science, or Architecture are popular choices. Want details on any specific field?";
  }
  
  if (input.includes('commerce') || input.includes('business')) {
    return "Commerce stream has diverse options: Chartered Accountancy, Business Management, Finance, Economics, or Entrepreneurship. Interested in any?";
  }
  
  if (input.includes('arts') || input.includes('humanities')) {
    return "Arts/Humanities offer paths like Psychology, Law, Journalism, Teaching, Civil Services, or Creative Arts. Want to know more?";
  }
  
  if (input.includes('college') || input.includes('university')) {
    return "I can help find colleges based on your stream and location. What are you interested in studying, and which location?";
  }
  
  return "I'm here to help with career guidance. You can ask about career options, streams, colleges, scholarships, or aptitude tests. How can I assist?";
};