import User from "../models/user.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

export const signup = (req, res, next) => {
    bcrypt.hash(req.body.password, 10)
            .then(hash => {
                const user = new User({
                    email: req.body.email,
                    password: hash,
                })
                user.save()
                    .then(() => res.status(201).json({ message: 'Utilisateur cree!' }))
                    .catch(error => {
                        console.log('Une erreur est survenue ', error)
                        res.status(400).json({
                            error: error.message,
                            details: error.errors,
                        })
                    })
            })
            .catch(error => {
                console.log('Une erreur serveur est survenue ', error)
                res.status(500).json({
                    error: error.message,
                    details: error.errors
                })
            })
}


export const login = (req, res, next) => {
    User.findOne({ email: req.body.email })
        .then(user => {
            if (user === null) {
                res.status(401).json({ message: "Email ou Mot de passe incorrect" })
            } else {
                bcrypt.compare(req.body.password, user.password)
                        .then(valid => {
                            if (!valid) {
                                res.status(401).json({ message: "Email ou Mot de passe incorrect" })
                            } else {
                                res.status(200).json({
                                    message: 'Content de vous revoir !',
                                    userId: user._id,
                                    token: jwt.sign(
                                        { userId: user._id },
                                        'RANDOM_SECRET_TOKEN',
                                        { expiresIn: '24h' },
                                    )
                                })
                            }
                        })
                        .catch(error => {
                            console.log('Une erreur serveur est survenue ', error)
                            res.status(500).json({
                                error: error.message,
                                details: error.errors,
                            })
                        })
            }
        })
        .catch(error => {
            console.log('Une erreur serveur est survenue')
            res.status(500).json({
                error: error.message,
                details: error.errors
            })
        })
}