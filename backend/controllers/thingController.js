import Thing from '../models/thing.js'
import fs from 'fs'

export const createThing = (req, res, next) => {
    const thingObject = JSON.parse(req.body.thing)
    delete thingObject._id
    delete thingObject.userId
    const thing = new Thing({
        ...thingObject,
        userId: req.auth.userId,
        imageUrl: `${req.protocol}://${req.get('host')}/images/${req.file.filename}`
    })

    thing.save()
        .then(() => res.status(201).json({ message: 'Objet cree avec succes' }))
        .catch(error => {
            console.log('Une erreur est survenue')
            res.status(401).json({
                error: error.message,
                details: error.errors,
            })
        })
}

export const modifyThing = (req, res, next) => {
    const thingObject = req.file ? {
        ...JSON.parse(req.body.thing),
        imageUrl: `${req.protocol}://${req.get('host')}/images/${req.file.filename}`
    } : {...req.body}

    delete thingObject._userId;
    Thing.findOne({_id: req.params.id})
        .then((thing) => {
                if (thing.userId != req.auth.userId) {
                    res.status(401).json({ message : 'Vous n\'êtes pas autorisé'});
                } else {
                    Thing.updateOne({ _id: req.params.id}, { ...thingObject, _id: req.params.id})
                    .then(() => res.status(200).json({message : 'Objet modifié!'}))
                    .catch(error => res.status(401).json({ error }));
                }
            })
            .catch((error) => {
                res.status(400).json({ error });
        });
}

export const deleteThing = (req, res, next) => {
    Thing.findOne({ _id: req.params.id})
        .then(thing => {
                if (thing.userId != req.auth.userId) {
                    res.status(401).json({message: 'Vous n\'êtes pas autorisé'});
                } else {
                    const filename = thing.imageUrl.split('/images/')[1];
                    fs.unlink(`images/${filename}`, () => {
                        Thing.deleteOne({_id: req.params.id})
                            .then(() => { res.status(200).json({message: 'Objet supprimé !'})})
                            .catch(error => res.status(401).json({ error }));
                    });
                }
            })
            .catch( error => {
                res.status(500).json({ error });
        });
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