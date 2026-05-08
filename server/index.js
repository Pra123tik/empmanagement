import express from 'express'
import cors from 'cors'
import connectToDatabase from './db/db.js'
import authRoutes from './routes/auth.js'
import authRouter from './routes/auth.js'
const app = express()
app.use(cors())
app.use(express.json())
app.use('/api/auth',authRouter)
const port = process.env.PORT || 3001;
app.listen(port, () => {
    console.log(`Server is Running on port ${port}`)
})
