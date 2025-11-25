import { User } from "../types/user.types";

let users: User[] = [
  { id: "user1", username: "john_doe", email: "john@example.com", name: "John Doe", age: 30 },
  { id: "user2", username: "jane_smith", email: "jane@example.com", name: "Jane Smith", age: 25 },
];

export class UserRepository {
  getAll() {
    return users;
  }

  getById(id: string) {
    return users.find((u) => u.id === id);
  }

  create(user: User) {
    users.push(user);
    return user;
  }

  delete(id: string) {
    users = users.filter((u) => u.id !== id);
  }

  update(id: string, updatedUser: User) {
    const index = users.findIndex((u) => u.id === id);
    users[index] = updatedUser;
    return updatedUser;
  }

  findByEmail(email: string) {
    return users.find((u) => u.email === email);
  }

  findByUsername(username: string) {
    return users.find((u) => u.username === username);
  }
}
