/**
 * Example API Route - Auth/Verification
 * Demonstrates pattern for other protected API routes
 */

import { NextRequest, NextResponse } from "next/server";
import { adminAuth } from "@/lib/firebase/admin";
import { getUserProfileAdmin } from "@/lib/db/queries";
import { APIResponse } from "@/types/index";

interface VerifyResponse {
  valid: boolean;
  userId: string;
  email: string;
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const authHeader = request.headers.get("authorization");

    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json<APIResponse<null>>(
        { success: false, error: "Unauthorized", status: 401 },
        { status: 401 }
      );
    }

    const idToken = authHeader.substring(7);

    try {
      const decodedToken = await adminAuth.verifyIdToken(idToken);
      const userId = decodedToken.uid;

      // Optional: Fetch additional user data
      const userProfile = await getUserProfileAdmin(userId);

      const response: VerifyResponse = {
        valid: true,
        userId,
        email: userProfile?.email || decodedToken.email || "",
      };

      return NextResponse.json<APIResponse<VerifyResponse>>(
        { success: true, data: response, status: 200 },
        { status: 200 }
      );
    } catch (error) {
      return NextResponse.json<APIResponse<null>>(
        { success: false, error: "Invalid token", status: 401 },
        { status: 401 }
      );
    }
  } catch (error) {
    console.error("Verification API Error:", error);
    return NextResponse.json<APIResponse<null>>(
      {
        success: false,
        error: "Internal server error",
        status: 500,
      },
      { status: 500 }
    );
  }
}
