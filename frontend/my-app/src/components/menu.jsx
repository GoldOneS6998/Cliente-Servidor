import Link from "next/link";

export const sections = [
    {
        "name": "Productos",
        "list": "/productos/mostrar",
        "add": "/productos/nuevo",
        "description": "Consulta precios y unidades en stock."
    },
    {
        "name": "Usuarios",
        "list": "/usuarios/mostrar",
        "add": "/usuarios/nuevo",
        "description": "Mantén al día el directorio de usuarios."
    },
    {
        "name": "Ventas",
        "list": "/ventas/mostrar",
        "add": "/ventas/nuevo",
        "description": "Revisa y modifica las operaciones de venta."
    }
];

export default function Menu() {
    return (
        <nav className="navbar navbar-dark bg-primary" aria-label="Principal">
            <div className="container gap-2">
                <Link className="navbar-brand fw-semibold" href="/">Panteras</Link>
                <ul className="nav gap-3">
                    {sections.map(({ name, list }) => (
                        <li key={list}><Link className="text-white" href={list}>{name}</Link></li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}
