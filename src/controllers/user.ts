import { userSchema } from "../schema/user-schema";
import * as userService from "../services/user"

import { RequestHandler } from "express";

export const getUsers: RequestHandler = async (req, res) => {
   const users = await userService.getUsers()

   return res.status(200).json(users)
}

export const getUser: RequestHandler = async (req, res) => {
   const { email } = req.body

   const user = await userService.getUserByEmail(email)

   if (!user) return res.status(404).json({ error: 'Usuário não encontrado.' })

   return res.status(200).json(user)
}

export const getUserById: RequestHandler = async (req, res) => {
   const { id } = req.params

   const user = await userService.getUserById(parseInt(id))

   if (!user) return res.status(404).json({ error: 'Usuário não encontrado.' })

   res.status(200).json(user)
}

export const getUserToken: RequestHandler = async (req, res) => {
   const { token } = req.body

   const user = await userService.getUserByToken(token)

   if (!user) return res.status(404).json({ error: 'Usuário não encontrado.' })

   return res.status(200).json(user)
}

export const createUser: RequestHandler = async (req, res) => {
   const { email, password, name } = req.body

   const safeParse = userSchema.safeParse({ email, password, name })

   if (!safeParse.success) {
      res.status(400).json({ error: safeParse.error.flatten().fieldErrors })
      return
   }

   const newUser = await userService.createUser({ email, password, name })

   if (!newUser) return res.status(400).json({ error: 'Erro ao criar usuário.' })
}

export const updateUser: RequestHandler = async (req, res) => {
   const { id } = req.params
   const { ...data } = req.body

   const updatedUser = await userService.updateUser(parseInt(id), data)

   if (!updatedUser) return res.status(404).json({ error: 'Usuário não encontrado.' })

   return res.status(200).json(updatedUser)
}

export const updateUserToken: RequestHandler = async (req, res) => {
   const { email, token } = req.body

   const updatedUser = await userService.updateUserToken(email, token)

   if (!updatedUser) return res.status(404).json({ error: 'Usuário não encontrado.' })

   return res.status(200).json(updatedUser)
}

export const deleteUser: RequestHandler = async (req, res) => {
   const { id } = req.params

   const deletedUser = await userService.deleteUser(parseInt(id))

   if (!deletedUser) return res.status(404).json({ error: 'Usuário não encontrado.' })

   res.status(200).json({ msg: "Usuário deletado com sucesso." })
}
