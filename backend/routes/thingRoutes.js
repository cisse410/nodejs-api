import express from 'express'
import { createThing, deleteThing, getAllThings, getOneThing, modifyThing } from '../controllers/thingController.js'

const thingRoutes = express.Router()

thingRoutes.post('/', createThing)
thingRoutes.put('/:id', modifyThing)
thingRoutes.delete('/:id', deleteThing)
thingRoutes.get('/:id', getOneThing)
thingRoutes.get('/', getAllThings)


export default thingRoutes