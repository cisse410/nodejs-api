import Thing from '../models/thing.js'

export const createThing = (req, res, next) => {
    delete req.body._id
    const thing = new Thing({
        title: req.body.title,
        description: req.body.description,
        imageUrl: req.body.imageUrl,
        price: req.body.price,
        userId: req.body.userId,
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
}

export const modifyThing = (req, res, next) => {
    const id = req.params.id
    const thing = new Thing({
        _id: id,
        title: req.body.title,
        description: req.body.description,
        imageUrl: req.body.imageUrl,
        price: req.body.price,
        userId: req.body.userId
    })
    Thing.updateOne({ _id: id }, thing)
            .then(() => res.status(200).json({ message: 'Objet modifie' }))
            .catch(error => {
                console.log('Une erreur est survenue: ', error)
                res.status(400).json({ 
                    error: error.message,
                    details: error.errors,
                })
            })
}

export const deleteThing = (req, res, next) => {
    const id = req.params.id
    Thing.deleteOne({ _id: id })
            .then(() => res.status(200).json({ message: 'Objet supprime avec succes'}))
            .catch(error => {
                console.log('Une erreur est survenue: ', error)
                res.status(400).json({
                    error: error.message,
                    details: error.errors,
                })
            })
}

export const getOneThing = (req, res, next) => {
    const id = req.params.id
    Thing.findOne({_id: id})
        .then(thing => {
            res.status(200).json(thing)
        })
        .catch(error => {
            console.log('Une erreur est survenue lors de la recuperation de l\'objet ', error)
            res.status(404).json({ 
                error: error.message,
                details: error.errors,
            })
        })
}

export const getAllThings = (req, res, next) => {
    Thing.find()
    .then(things => {
        res.status(200).json(things)
        })
        .catch(error => {
            console.log('Une erreur est survenue: ', error)
            res.status(400).json({
                error: error.message,
                details: error.errors,
            })
        })
}