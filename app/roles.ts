export type Role = "user" | "admin";
export function isAdmin(role: Role) {
  return role === "admin";
}