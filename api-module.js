import express from 'express'
import cors from 'cors'
import getComplation from './ai-module.js'

const app = express()

app.use(cors())

// Middleware to test the API
app.get('/',(req,res) => {
        res.send({ message: 'Hello World' })

    })

// Middleware to test the AI module
app.get('/ai',(req,res) => {
        getComplation(req).then((result)=>{
            res.send(result)
        })
    })

app.listen(3000, ()=>{
        console.log('Http Server is running on http://localhost:3000')
    })
