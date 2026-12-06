// https://developers.openai.com/api/reference/typescript/resources/completions/methods/create
// https://developers.openai.com/api/reference/typescript/resources/chat/subresources/completions/methods/create

import OpenAI from 'openai'

export default async function getCompletion(req) {
  const client = new OpenAI({
    apiKey: process.env['OPENAI_API_KEY'], // This is the default and can be omitted
  })

  const messages = [
    {
      role:"developer",
      content:"Make these suggestions thoughtful and practical. Your response must be under 100 words. Skip intros and conclusions. Only output gift suggestions."
    },

    {
      role:"user",
      content:"Suggest a gift for someone who loves to dance."
    }


  ] 


  const completion = await client.chat.completions.create({
    model: 'gpt-5.5',
    messages 
  });

  // console.log(completion.choices[0].message.content)

  console.log(completion.choices[0].message)
  return completion.choices[0].message
}