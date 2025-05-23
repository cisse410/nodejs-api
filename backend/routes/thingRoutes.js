import express from 'express'
import { createThing, deleteThing, getAllThings, getOneThing, modifyThing } from '../controllers/thingController.js'
import { auth } from '../middleware/auth.js'

const thingRoutes = express.Router()

thingRoutes.post('/', auth, createThing)
thingRoutes.put('/:id', auth, modifyThing)
thingRoutes.delete('/:id', auth, deleteThing)
thingRoutes.get('/:id', auth, getOneThing)
thingRoutes.get('/', auth, getAllThings)


export default thingRoutes