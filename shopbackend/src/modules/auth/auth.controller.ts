import { Request, Response } from "express";
import { loginUser, registerUser } from "./auth.service";

export const register = async (req: Request, res: Response) => {
  const { name, email, password, role } = req.body;

  const user = await registerUser(name, email, password, role);
  res.status(201).json(user);
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const data = await loginUser(email, password);
  res.json(data);
};

export const getMe = async (req: any, res: Response) => {
  res.json({
    user: req.user,
  });
};
