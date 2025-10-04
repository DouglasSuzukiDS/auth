import { Router } from "express";
import { authRoutes } from "./auth";
import { userRoutes } from "./user";
import { pingRoutes } from "./ping";

export const mainRoutes = Router()

mainRoutes.use(authRoutes)

mainRoutes.use(userRoutes)

mainRoutes.use(pingRoutes)