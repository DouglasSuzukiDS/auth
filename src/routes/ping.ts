import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware";

export const pingRoutes = Router()

pingRoutes.get('/ping', (req, res) => {
   res.status(200).json({ msg: "Pong" })
})

pingRoutes.get('/ping/private', authMiddleware, (req, res) => {
   res.status(200).json({ msg: "Pong Private" })
})