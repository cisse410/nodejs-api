import dotenv from 'dotenv'
import express from 'express'
import mongoose from 'mongoose'
import thingRoutes from './routes/thingRoutes.js'
import userRoutes from './routes/userRoutes.js'

dotenv.config()

const app = express()

mongoose.connect(
    process.env.MONGODB_URI,
    {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
    .then(() => console.log('Connexion a mongoDB reussie'))
    .catch((e) => console.log('Connexion a mongoDB echouee ', e))


app.use(express.json())

app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content, Accept, Content-Type, Authorization')
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS')
    next()
})

app.use('/api/stuff', thingRoutes)
app.use('/api/auth', userRoutes)

export default app