import express from 'express'
import cors from 'cors'
import generateV1, {generateV2} from './script.js'


const app = express()

app.use(cors())


// Middleware to leverage OpenAI models
app.get('/generate/v1',(req,res) => {
        // console.log('Request received at /openai endpoint= ', req.query)
        generateV1(req.query).then((result)=>{
            // console.log('LLM Response received at /openai endpoint= ', result)
            res.send(result)
        })
    })


app.get('/generate/v2', generateV2)



app.listen(3000, ()=>{
        // console.log('Http Server receives requests and queries, http://localhost:3000/openai?content=HelloWorld')
    })
