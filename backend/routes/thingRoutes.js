import express from 'express'
import { createThing, deleteThing, getAllThings, getOneThing, modifyThing } from '../controllers/thingController.js'
import { auth } from '../middleware/auth.js'
import multerConfig from '../middleware/multer-config.js'

const thingRoutes = express.Router()

thingRoutes.get('/', auth, getAllThings)
thingRoutes.post('/', auth, multerConfig, createThing)
thingRoutes.get('/:id', auth, getOneThing)
thingRoutes.put('/:id', auth, multerConfig, modifyThing)
thingRoutes.delete('/:id', auth, deleteThing)


export default thingRoutes