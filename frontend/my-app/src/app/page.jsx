import Link from "next/link";
import { sections } from "@/components/menu";

export default function Inicio() {
    return (
        <>
            <h1 className="mb-4 fw-bold">Inventario y operaciones</h1>
            <div className="row g-3">
                {sections.map(({ name, description, list, add }) => (
                    <section key={list} className="col-md-4">
                        <div className="card h-100 shadow-sm border-0">
                            <div className="card-body d-flex flex-column p-4">
                                <h2 className="h4">{name}</h2>
                                <p className="text-secondary mb-4">{description}</p>
                                <div className="mt-auto d-flex flex-wrap gap-3 align-items-center">
                                    <Link className="btn btn-primary" href={list}>Ver {name.toLowerCase()}</Link>
                                    <Link href={add}>Agregar</Link>
                                </div>
                            </div>
                        </div>
                    </section>
                ))}
            </div>
        </>
    );
}
