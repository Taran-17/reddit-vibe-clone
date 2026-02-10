import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export type AuthToken = {
  sub: string;
  email: string;
  username: string;
};

const JWT_SECRET = process.env.JWT_SECRET ?? "dev-secret";
const JWT_EXPIRES_IN = "7d";

export function signAuthToken(payload: AuthToken) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

export function verifyAuthToken(token: string): AuthToken | null {
  try {
    return jwt.verify(token, JWT_SECRET) as AuthToken;
  } catch {
    return null;
  }
}

export async function getAuthTokenFromCookies() {
  const store = await cookies();
  return store.get("rv_token")?.value ?? null;
}

export async function getAuthUser() {
  const token = await getAuthTokenFromCookies();
  if (!token) return null;
  return verifyAuthToken(token);
}
