import { Router } from "express";
import jwt from 'jsonwebtoken';
import { authMiddleware } from "../middlewares/auth/auth.middleware.js";

export const authRoute = Router();

authRoute.post('/token', authMiddleware)

