"use server"

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { ApiError } from "@/lib/api";
import { createProgram, NewProgram } from "@/lib/program-api";
import { getToken } from "@/lib/session";

export type ProgramFormState = { error?: string };

// TODO Reto 3: createProgramAction

export async function createProgramAction(
  _prev: ProgramFormState,
  formData: FormData,
): Promise<ProgramFormState> {
  const token = await getToken();
  if (!token) redirect("/login?from=/programs/new");

  const program: NewProgram = {
    name: String(formData.get("name") ?? "").trim(),
    code: String(formData.get("code") ?? "").trim().toUpperCase(),
    credits: Number(formData.get("credits")),
  };

  let id: string;
  try {
    ({ id } = await createProgram(program, token));
  } catch (error) {
    if (error instanceof ApiError) {

    if (error.status === 409) return { error: "Ya existe un programa con ese nombre o codigo" };
     if (error.status === 403) return { error: "Solo un administrador puede crear programas" };
        if (error.status === 400) return { error: error.message };
             if (error.status === 401) redirect("/login?from=/programs/new");
    }
    return { error: "Error inesperado, contacte a su admin" };
  }
  updateTag("programs");
  redirect(`/programs/${id}`);
}



