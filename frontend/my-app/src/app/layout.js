import "bootstrap/dist/css/bootstrap.min.css";
import Menu from "@/components/menu";

export const metadata = {
    title: "Panteras",
    description: "Inventario, directorio de usuarios y seguimiento de ventas.",
};

export default function RootLayout({ children }) {
    return (
        <html lang="es">
            <body className="bg-light">
                <Menu />
                <main className="container py-5">{children}</main>
            </body>
        </html>
    );
}
