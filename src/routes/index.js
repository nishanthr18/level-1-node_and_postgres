import { Router } from "express";
import { authRoute } from "./auth.routes.js";
import { userRoutes } from "./user.routes.js";

export const apiRouter = Router();

apiRouter.use('/auth', authRoute);
apiRouter.use("/home", userRoutes)