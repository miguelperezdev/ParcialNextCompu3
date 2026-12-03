import { Student } from "./student.interface";

export interface Program {
    id: string;
    name: string;
    code: string;
    credits: number;
    /** Only returned by GET /program/:id */
    students?: Student[];
}

export type NewProgram = Pick<Program, "name" | "code" | "credits">;
