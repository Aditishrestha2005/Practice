import { UserRepository } from "../repositories/user.repository";
import { CreateUserDTO, UpdateUserDTO } from "../dtos/user.dto";
import { User } from "../types/user.types";

const repo = new UserRepository();

export class UserService {
  getUsers() {
    return repo.getAll();
  }

  getUserById(id: string) {
    return repo.getById(id);
  }

  createUser(data: CreateUserDTO) {
    if (repo.getById(data.id)) throw new Error("User ID already exists");
    if (repo.findByEmail(data.email)) throw new Error("Email already exists");
    if (repo.findByUsername(data.username)) throw new Error("Username already exists");

    const newUser: User = { ...data, age: data.age || null };
    return repo.create(newUser);
  }

  updateUser(id: string, data: UpdateUserDTO) {
    const existing = repo.getById(id);
    if (!existing) throw new Error("User not found");

    if (repo.findByEmail(data.email) && repo.findByEmail(data.email)?.id !== id)
      throw new Error("Email already exists");

    if (repo.findByUsername(data.username) && repo.findByUsername(data.username)?.id !== id)
      throw new Error("Username already exists");

    return repo.update(id, { id, ...data, age: data.age || existing.age });
  }

  deleteUser(id: string) {
    const existing = repo.getById(id);
    if (!existing) throw new Error("User not found");
    repo.delete(id);
  }
}
