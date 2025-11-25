const { Configuration, OpenAIApi } = require('openai');
const config = new Configuration({ apiKey: process.env.OPENAI_KEY });
const openai = new OpenAIApi(config);

module.exports.processDump = async (content, type) => {
  const prompt = `Convert this into a ${type}:\n${content}`;
  const res = await openai.createCompletion({
    model: 'text-davinci-003',
    prompt,
    max_tokens: 1000,
  });
  return { type, data: res.data.choices[0].text.trim() };
};
