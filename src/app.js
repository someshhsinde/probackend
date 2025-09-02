import express from 'express'
import cors from 'cors'
import approuter from './routes/app_routes.js'

const app = express()
app.use(cors())
app.use(express.json())

app.use('/api/v1/', approuter)



export default app