import { RequestHandler } from "express";
import { userSchema } from "../schema/user-schema"
import { createJWT } from "../utils/create-jwt"
import * as userService from "../services/user"
import bcrypt from "bcryptjs";

export const signUp: RequestHandler = async (req, res) => {
   const safeParse = await userSchema.safeParse(req.body)

   if (!safeParse.success) {
      res.status(400).json({ msg: safeParse.error.flatten().fieldErrors })
      return
   }

   const user = await userService.createUser(safeParse.data)

   if (!user) return res.status(500).json({ msg: "Não foi possível realizar o cadastro." })

   res.status(201).json(user)
}

export const signIn: RequestHandler = async (req, res) => {
   const { email, password } = req.body

   const user = await userService.getUserByEmail(email)

   if (!user) return res.status(404).json({ msgs: "Email/Senha inválidos." })

   const comparePassword = await bcrypt.compare(password, user.password)

   if (!comparePassword) return res.status(404).json({ msg: "Email/Senha inválidos." })

   const token = await createJWT(email)

   await userService.updateUserToken(email, token)

   res.status(200).json({ token })
}

export const signOut: RequestHandler = async (req, res) => {
   const { token } = req.body

   if (!token) return res.status(400).json({ msg: "Token não informado." })

   const user = await userService.getUserByToken(token)

   if (!user) return res.status(404).json({ msg: "Usuário não encontrado." })

   const response = await userService.updateUserToken(user.email, "")

   if (!response) return res.status(500).json({ msg: "Não foi possível realizar o signOut." })

   res.status(200).json({ message: "Logout realizado com sucesso." })
}