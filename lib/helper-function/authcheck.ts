import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "./auth";
import { cookies } from "next/headers";

type UserPayload = {
  username: string;
  role: string;
};

type AuthResult =
  | { success: true; payload: UserPayload }
  | { success: false; response: NextResponse };

export async function AuthorizeRole({
  request,
  role,
}: {
  request: NextRequest;
  role: string;
}): Promise<AuthResult> {
  const authHeader = request.headers.get("authorization");
  const token = authHeader?.split(" ")[1]; // Ambil token setelah "Bearer"

  if (!token) {
    return {
      success: false,
      response: NextResponse.json(
        { success: false, message: "Token tidak ditemukan" },
        { status: 401 }
      ),
    };
  }

  const payload = verifyToken(token);

  if (!payload || payload.role !== role) {
    return {
      success: false,
      response: NextResponse.json(
        { success: false, message: "Akses dilarang" },
        { status: 403 }
      ),
    };
  }

  return {
    success: true,
    payload,
  };
}

export async function getToken(){
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  return token
}
