"use server"

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { ApiError } from "@/lib/api";
import { assignStudents } from "@/lib/program-api";
import { getToken } from "@/lib/session";

export type AssignStudentsState = { error?: string };

// TODO Reto 4: assignStudentsAction

export async function assignStudentsAction(
  programId: string,
  _prev: AssignStudentsState,
  formData: FormData,
): Promise<AssignStudentsState> {
  const token = await getToken();
  if (!token) redirect(`/login?from=/programs/${programId}`);

  const studentIds = String(formData.get("studentIds") ?? "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);

  if (studentIds.length === 0) return { error: "Selecciona al menos un estudiante" };

  try {
    await assignStudents(programId, studentIds, token);
  } catch (error) {
    if (error instanceof ApiError) {
      if (error.status === 401) redirect(`/login?from=/programs/${programId}`);
        if (error.status === 403) return { error: "Solo un administrador puede asignar estudiantes" };
             if (error.status === 400 || error.status === 404) return { error: error.message };
    }
    return { error: "Error inesperado, contacte a su admin" };
  }

  updateTag("programs");
  updateTag(`program-${programId}`);
  return {};
}
