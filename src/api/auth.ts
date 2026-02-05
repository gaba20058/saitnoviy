import express, { Request, Response } from "express";
import {prisma} from "../db";

interface RegisterBody {
  username: string;
  email: string;
  password: string;
}

const router = express.Router();

router.post("/login", async function (req, res) {
  res.status(501).json({ error: "Not implemented" });
});

router.post("/logout", async function (req, res) {
  res.status(501).json({ error: "Not implemented" });
});

router.post(
  "/register",
  async function (req: Request<{}, {}, RegisterBody>, res: Response) {
    try {
      const { username, email, password } = req.body;
      
      if (!email || !password || !username) {
        throw new Error("Email or password error1");
      }

      const newUser = await prisma.user.create({
        data: {
          username,
          email,
          password
        }
      });

      return res.status(200).json({ text: newUser });
    } catch (e: any) {
      return res.status(400).json({ error: e.message });
    }
  }
);

export default router;