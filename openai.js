// https://developers.openai.com/api/reference/typescript/resources/completions/methods/create
// https://developers.openai.com/api/reference/typescript/resources/chat/subresources/completions/methods/create

import OpenAI from 'openai'

export default async function invokeOpenAI(userInput) {
  // console.log('User input received at invokeOpenAI function= ', userInput.content)
  const client = new OpenAI({
    apiKey: process.env['OPENAI_API_KEY'], // This is the default and can be omitted
  })

  const messages = [
    {
      role:"developer",
      content:"Your are a helpful assistant."
    },

    {
      role:"user",
      content: userInput.content
    }


  ] 


  const completion = await client.chat.completions.create({
    model: 'gpt-5.5',
    messages 
  });

  // console.log(completion.choices[0].message.content)

  // console.log('LLM Response: ', completion.choices[0].message)
  // Return message content 
  // return completion.choices[0].message.content
  // Return message object
  return completion.choices[0].message
}