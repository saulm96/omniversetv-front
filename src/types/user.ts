export interface UserAttributes {
  id: number;
  username: string;
  firstName: string | null;
  lastName: string | null;
  email: string;
  preferred_language: string;
  profile_image_url: string | null;
  role: "user" | "admin";
  createdAt: string;
  updatedAt: string;
}
