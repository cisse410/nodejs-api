import express from 'express'

const app = express()

app.use((request, response, next) => {
    console.log('Requete recue !')
    next()
})

app.use((request, response, next) => {
    response.status(201)
    next()
})

app.use((request, response, next) => {
    response.json({message: "Votre requete a ete bien recue"})
    next()
})

app.use((req, res, next) => {
    console.log('Response enoyees avec succes')
})

export default app