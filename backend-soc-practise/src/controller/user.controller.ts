import { Request, Response } from "express";
import { UserService } from "../services/user.service";

const service = new UserService();

export class UserController {
  getUsers(req: Request, res: Response) {
    return res.json(service.getUsers());
  }

  getUser(req: Request, res: Response) {
    const user = service.getUserById(req.params.id);
    if (!user) return res.status(404).json({ error: "User not found" });
    return res.json(user);
  }

  createUser(req: Request, res: Response) {
    try {
      const newUser = service.createUser(req.body);
      return res.status(201).json(newUser);
    } catch (err: any) {
      return res.status(409).json({ error: err.message });
    }
  }

  updateUser(req: Request, res: Response) {
    try {
      const updated = service.updateUser(req.params.id, req.body);
      return res.json(updated);
    } catch (err: any) {
      return res.status(err.message === "User not found" ? 404 : 409).json({ error: err.message });
    }
  }

  deleteUser(req: Request, res: Response) {
    try {
      service.deleteUser(req.params.id);
      return res.status(204).send();
    } catch {
      return res.status(404).json({ error: "User not found" });
    }
  }
}
