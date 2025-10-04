import { Router } from "express";
import * as userController from "../controllers/user"
import { authMiddleware } from "../middleware/authMiddleware";

export const userRoutes = Router()

userRoutes.get('/users', authMiddleware, userController.getUsers)
userRoutes.get('/user/:id', authMiddleware, userController.getUserById)

userRoutes.post('/user', userController.createUser)
userRoutes.post('/user/email', userController.getUser) // Usado para verificar se o email já está cadastrado
userRoutes.post('/user/token', authMiddleware, userController.getUserToken)

userRoutes.put('/user/:id', authMiddleware, userController.updateUser)
userRoutes.put('/user/:id/token', authMiddleware, userController.updateUserToken)

userRoutes.delete('/user/:id', authMiddleware, userController.deleteUser)