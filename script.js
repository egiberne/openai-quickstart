// https://developers.openai.com/api/reference/typescript/resources/completions/methods/create
// https://developers.openai.com/api/reference/typescript/resources/chat/subresources/completions/methods/create

import OpenAI from 'openai'

const client = new OpenAI({
    apiKey: process.env['OPENAI_API_KEY'], // This is the default and can be omitted
  })

export default async function generateV1(userInput) {
  // console.log('User input received at invokeOpenAI function= ', userInput.content)
  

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


export async function generateV2(req, res) {
 

  
  const messages = [
    {
      role:"developer",
      content:"Your are a helpful assistant."
    },

    {
      role:"user",
      content: req.query.content
    }


  ] 


  const completion = await client.chat.completions.create({
    model: 'gpt-5.5',
    messages 
  });

  // console.log('LLM Response received at /generate/v2 endpoint= ', result)
  res.send(result)
  
}