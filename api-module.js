import express from 'express'
import cors from 'cors'

const app = express()

app.use(cors())

app.get('/',(req,res,next) => {
        res.send({ message: 'Hello World' })
    })
 
app.listen(3000, ()=>{
        console.log('Http Server is running on http://localhost:3000')
    })
