import { NextResponse } from "next/server";
import { getDemoSession, getTenantScope } from "@/lib/auth";
import { permissionMatrix, roleAccessNotes } from "@/lib/permissions";

export async function GET() {
  const session = getDemoSession();

  return NextResponse.json({
    session,
    scope: getTenantScope(session),
    permissions: permissionMatrix[session.role],
    accessNote: roleAccessNotes[session.role]
  });
}

