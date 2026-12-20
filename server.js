import express from 'express'
import cors from 'cors'
import invokeOpenAI from './openai.js'

const app = express()

app.use(cors())

// Middleware to test the API
app.get('/',(req,res) => {
        res.send({ message: 'Hello World' })

    })

// Middleware to leverage OpenAI models
app.get('/openai',(req,res) => {
        // console.log('Request received at /openai endpoint= ', req.query)
        invokeOpenAI(req.query).then((result)=>{
            // console.log('LLM Response received at /openai endpoint= ', result)
            res.send(result)
        })
    })

app.listen(3000, ()=>{
        // console.log('Http Server receives requests and queries, http://localhost:3000/openai?content=HelloWorld')
    })
