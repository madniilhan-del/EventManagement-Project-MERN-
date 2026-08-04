import express from 'express'
import { Router } from 'express'
import * as eventController from '../controllers/event.Controller.js'
import { protect , isAdmin } from '../middlewares/auth.js'

const eventRouter  = Router()


eventRouter.get('/',eventController.getEvents)
eventRouter.get('/:id',eventController.geteventbyId)
eventRouter.post('/',protect,isAdmin,eventController.CreateEvent)
eventRouter.put('/:id',protect,isAdmin,eventController.updateEvent)
eventRouter.delete('/:id',protect,isAdmin,eventController.deleteEvents)



export default eventRouter





