import { config } from 'dotenv'
import app from './app.js'
import ratelimiter from 'express-rate-limit'
config()
const port = process.env.PORT || 3000
const host = process.env.HOST || 'localhost'
const limiter = ratelimiter({
    windowMs: 1 * 60 * 1000, // 1 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
    message: 'Too many requests, please try again later.'
})

app.use(limiter)

app.listen(port, host, () => {
    console.log(`Server is running at http://${host}:${port}`)
})

