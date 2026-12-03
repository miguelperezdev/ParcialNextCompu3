import Link from "next/link";

// TODO Reto 2: mensaje "Programa no encontrado" y un link para volver a /programs
export default function ProgramNotFound() {
  return (
    <section className="space-y-3">
      <h2 className="text-2xl font-bold">Programa no encontrado</h2>
      <Link href="/programs" className="text-blue-600 hover:underline">
        Volver a programas
      </Link>
    </section>
  );
}

