import express from 'express'
import { createThing, deleteThing, getAllThings, getOneThing, modifyThing } from '../controllers/thingController.js'

const router = express.Router()

router.post('/', createThing)
router.put('/:id', modifyThing)
router.delete('/:id', deleteThing)
router.get('/:id', getOneThing)
router.get('/', getAllThings)


export default router