import { SignJWT, jwtVerify } from "jose";

const enc = new TextEncoder();

export type Role = "student" | "reviewer" | "admin";
export type AuthUser = { userId: string; role: Role; email: string };

function secretKey() {
  const s = process.env.JWT_SECRET;
  if (!s) throw new Error("Missing JWT_SECRET");
  return enc.encode(s);
}

export async function signAuthToken(user: AuthUser) {
  return new SignJWT({ ...user })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secretKey());
}

export async function verifyAuthToken(token: string): Promise<AuthUser> {
  const { payload } = await jwtVerify(token, secretKey());
  return payload as unknown as AuthUser;
}

export function getBearerToken(req: Request) {
  const h = req.headers.get("authorization");
  if (!h?.startsWith("Bearer ")) return null;
  return h.slice("Bearer ".length);
}
