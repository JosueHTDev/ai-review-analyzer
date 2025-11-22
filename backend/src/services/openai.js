const OpenAI = require('openai');

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY || '' });

async function analyzeSentimentWithOpenAI(text){
  if(!process.env.OPENAI_API_KEY){
    // fallback to rule-based quick analysis
    const score = (text.match(/good|great|excelente|bueno|awesome|perfect/i) || []).length
                - (text.match(/bad|malo|terrible|horrible|pesimo|mal/i) || []).length;
    const label = score > 0 ? 'positive' : score < 0 ? 'negative' : 'neutral';
    return { sentiment_label: label, sentiment_score: score, model: 'fallback' };
  }

  // Example using a simple prompt for classification
  const prompt = `Clasifica el sentimiento del siguiente texto como "positive", "neutral" o "negative". Devuelve JSON con los campos: label y score (entre -1 y 1).
  Texto: \"${text.replace(/"/g,'\\"')}\"
  `;
  const response = await client.chat.completions.create({
    model: 'gpt-4o-mini', // ajusta según disponibilidad
    messages: [{ role: 'user', content: prompt}],
    max_tokens: 50,
    temperature: 0
  });

  const content = response.choices?.[0]?.message?.content || '';
  // Intento de parseo robusto:
  try{
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if(jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return { ...parsed, model: 'openai' };
    }
  }catch(e){
    // ignore parse error
  }

  // si no parsea, simple fallback
  return { sentiment_label: 'neutral', sentiment_score: 0, raw: content };
}

module.exports = { analyzeSentimentWithOpenAI };
