import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getProgram } from "@/lib/program-api";
import { AssignStudentsForm } from "@/components/programs/AssignStudentsForm";

// TODO Reto 2: detalle del programa con sus estudiantes, generateMetadata y notFound()

export async function generateMetadata({ params }: PageProps<"/programs/[id]">): Promise<Metadata> {
  const { id } = await params;
  const program = await getProgram(id);

  if (!program) return { title: "Programa no encontrado" };
  return { title: program.name, description: `Estudiantes de ${program.name}` };
}

async function ProgramDetail({ params }: Pick<PageProps<"/programs/[id]">, "params">) {
  const { id } = await params;
  const program = await getProgram(id);
  if (!program) notFound();

  const students = program.students ?? [];

  return (
    <article className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">{program.name}</h1>
        <p>Codigo: {program.code}</p>
        <p>Creditos: {program.credits}</p>
      </header>

      <section className="space-y-2">
        <h2 className="text-xl font-bold">Estudiantes</h2>
        {students.length === 0 ? (
          <p className="text-slate-500">Este programa no tiene estudiantes</p>
        ):(
          <ul className="space-y-1">
            {students.map((student) => (
              <li key={student.id}>
                {student.name} — {student.email}
              </li>
            ))}
          </ul>
        )}
      </section>

        
      <section className="space-y-2">
        <h2 className="text-xl font-bold">Asignar estudiantes</h2>
        <AssignStudentsForm programId={program.id} />
      </section>

      </article>

  );
}


export default function ProgramDetailPage({ params }: PageProps<"/programs/[id]">) {
  return (
    <Suspense fallback={<p>Cargando programa...</p>}>
      <ProgramDetail params={params} />
    </Suspense>
  );
}
