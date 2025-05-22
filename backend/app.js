import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'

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

app.post('/api/stuff', (req, res, next) => {
    console.log(req.body)
    res.status(201).json({
        message: 'Objet cree avec succes',
    })
})

app.get('/api/stuff', (req, res, next) => {
    const stuff = [
        {
            _id: 'odewur',
            title: 'Mon premier objet',
            description: 'Les infos de mon premier objet',
            imageUrl: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg',
            price: 4900,
            userId: 'oiwrfd'
        },
        {
            _id: 'odewur',
            title: 'Mon deuxieme objet',
            description: 'Les infos de mon deuxieme objet',
            imageUrl: 'https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg',
            price: 2400,
            userId: 'oiwret'
        },
        {
            _id: 'odewur',
            title: 'Mon troisieme objet',
            description: 'Les infos de mon troisieme objet',
            imageUrl: 'https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg',
            price: 3500,
            userId: 'eeornd'
        },
    ]

    res.status(200).json(stuff)
})

export default app