// TODO Reto 1: tabla con name (link al detalle), code y credits
import Link from "next/link";
import { Program } from "@/interfaces/program.interface";

export const ProgramTable = ({ programs }: { programs: Program[] }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-800 text-white">
          <tr>
            <th className="p-3">Name</th>
            <th className="p-3">Code</th>
            <th className="p-3">Credits</th>
          </tr>
        </thead>
        <tbody>
          {programs.map((program) => (
            <tr key={program.id} className="border-b border-slate-200 bg-slate-600">
              <td className="p-3">
                <Link
                  href={`/programs/${program.id}`}
                  className="font-semibold text-blue-600 hover:underline"
                >
                  {program.name}
                </Link>
              </td>
              <td className="p-3">{program.code}</td>
              <td className="p-3">{program.credits}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
