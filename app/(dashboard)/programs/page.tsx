import { Section } from "@/components/Section";
import { SearchInput } from "@/components/SearchInput";
import { Paginator } from "@/components/Paginator";
import { ProgramTable } from "@/components/programs/ProgramTable";
import { getPrograms } from "@/lib/program-api";
import { filterPrograms } from "@/lib/program-list";
import { paginate } from "@/lib/student-list";
import { connection } from "next/server";
import { Suspense } from "react";

// TODO Reto 1: lista de programas con busqueda (?q=) y paginacion (?page=)
// Puedes reutilizar SearchInput, Paginator y paginate() de lib/student-list.ts

const PAGE_SIZE = 6;

async function ProgramResults({ searchParams }: Pick<PageProps<"/programs">, "searchParams">) {
  const { q, page } = await searchParams;
  const term = typeof q === "string"?q:"";

  const programs = await getPrograms();
  await connection();
  const refined = filterPrograms(programs, term);
  const {
    students: pagePrograms,
    current,
    totalPages,
    total,
  } = paginate(refined, Number(page)||1, PAGE_SIZE);

  return (
    <>
      {pagePrograms.length > 0 ? (
        <ProgramTable programs={pagePrograms} />
      ) : (
        <p className="rounded-lg bg-white p-6 text-center text-slate-500">
          No se encontraron programas
        </p>
      )}

      <footer className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-500">{total} programas</p>
        <Paginator
          basePath="/programs"
          page={current}
          totalPages={totalPages}
          params={term ?{q:term} :{}}
        />
      </footer>
    </>
  );
}

export default function ProgramsPage({ searchParams }: PageProps<"/programs">) {
  return (
    <Section id="programs" title="Programas">
      <Suspense>
        <SearchInput placeholder="Busca por nombre o codigo" label="Search programs" />
      </Suspense>
      <Suspense fallback={<p className="text-2xl text-gray-500">cargando programas...</p>}>
        <ProgramResults searchParams={searchParams} />
      </Suspense>
    </Section>
  );
}




