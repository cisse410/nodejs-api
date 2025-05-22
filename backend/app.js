import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import Thing from './models/thing.js'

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


// Route pour ajouter un objet a la base des donnees

app.post('/api/stuff', (req, res, next) => {
    console.log('Contenu recu: ', req.body)
    delete req.body._id
    const thing = new Thing({
        ...req.body
    })
    thing.save()
        .then(() => res.status(201).json({ message: 'Objet cree avec succes' }))
        .catch(error => {
            console.error('Erreur lors de la sauvegarde:', error)
            res.status(400).json({ 
                error: error.message,
                details: error.errors
            })
        })
})

// Route pour recuperer un objet

app.get('/api/stuff/:id', (req, res, next) => {
    const id = req.params.id
    Thing.findOne({_id: id})
        .then(thing => {
            console.log("L'objet recu: ", thing)
            res.status(200).json(thing)
        })
        .catch(error => {
            console.log('Une erreur est survenue lors de la recuperation de l\'objet ', error)
            res.status(404).json({ 
                error: error.message,
                details: error.errors,
            })
        })
})

// Route pour recuperer l'ensemble des objets

app.use('/api/stuff', (req, res, next) => {
    Thing.find()
        .then(things => {
            console.log('les objets recus ', things)
            res.status(200).json(things)
        })
        .catch(error => res.status(400).json({ error }))
})


export default app