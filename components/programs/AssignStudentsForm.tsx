"use client";

// TODO Reto 4: Client Component con un checkbox por estudiante disponible (name="studentIds")


import { useActionState } from "react";
import { assignStudentsAction } from "@/app/(dashboard)/programs/[id]/actions";
import { SubmitButton } from "../form-ui/SubmitButton";

const initialState: { error?: string } = {};

export const AssignStudentsForm = ({ programId }: { programId: string }) => {
  const [state, formAction, pending] = useActionState(
    assignStudentsAction.bind(null, programId),
    initialState,
  );

  return (
    <form action={formAction} className="grid max-w-xl gap-4">
      <label htmlFor="studentIds" className="flex flex-col gap-1 text-sm">
        <span className="opacity-80">IDs de estudiantes (separados por comas)</span>
        <textarea
          id="studentIds"
          name="studentIds"
          rows={3}
          className="w-full rounded border border-gray-500 bg-slate-200 px-3 py-2 text-sm text-slate-900"
        />
      </label>

      {state.error && (
        <p role="alert" className="text-sm text-red-500">
          {state.error}
        </p>
      )}

      <SubmitButton pending={pending} pendingText="Asignando...">
        Asignar estudiantes
      </SubmitButton>
    </form>
  );
};

