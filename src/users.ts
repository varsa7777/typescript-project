export interface User {
  id: number;
  name: string;
  email: string;
}

export function getUser(id: number): User | undefined {
  return undefined;
}

export function createUser(user: User): User {
  return user;
}