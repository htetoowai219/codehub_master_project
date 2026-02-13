interface User {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "customer";
  avatarUrl?: string;
}

export type UserInfo = User | null;
