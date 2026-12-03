"use client";

import { useActionState } from "react";
import { createProgramAction, ProgramFormState } from "@/app/(dashboard)/programs/new/actions";
import { Input } from "../form-ui/Input";
import { SubmitButton } from "../form-ui/SubmitButton";

// TODO Reto 3: Client Component con useActionState ligado a createProgramAction.
// Los campos deben llamarse: name, code, credits

const initialState: ProgramFormState = {};

export const ProgramForm = () => {
  const [state, formAction, pending] = useActionState(createProgramAction, initialState);

  return (
    <form action={formAction} className="grid max-w-md gap-4">
      <Input label="Nombre" name="name" required minLength={3} />
      <Input label="Codigo(3 a 6 letras mayusculas)" name="code" required />
      <Input label="Creditos" name="credits" type="number" min={1} required />

      {state.error && (
        <p role="alert" className="text-sm text-red-500">
          {state.error}
        </p>
      )}

      <SubmitButton pending={pending} pendingText="Creando programa...">
        Crear programa
      </SubmitButton>
    </form>
  );
};
