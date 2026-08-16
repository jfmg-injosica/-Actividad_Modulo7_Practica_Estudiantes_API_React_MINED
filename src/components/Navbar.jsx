import { BrowserRouter, Routes, Route, Link } from "react-router";
import ListaEstudiantes from "./ListaEstudiantes";
import RegistroEstudiante from "./RegistroEstudiante";
import Bienvenido from "./Bienvenido";
import DetalleEstudiante from "./DetalleEstudiante";
import EditarCorreo from "./EditarCorreo";

export default function Navbar() {
    return (
        <BrowserRouter>
            {/** envolviendo toda la aplicacion en rutas de navegacion */}

            <header className="navbar">
                <div className="navbar__brand">
                    <span className="navbar__logo" aria-hidden="true">◆</span>
                    <span className="navbar__title">Gestión de Estudiantes</span>
                </div>
            
                <nav className="navbar__links">
                    {/** ocupamos Link para redireccionar a las rutas */}
                    <Link to="/" className="navbar__link">Dashboard</Link>
                    <Link to="/estudiantes/registro" className="navbar__link">Alumnos</Link>
                </nav>
            
                <div className="navbar__actions">
                    <button className="navbar__icon-btn" aria-label="Configuración">⚙️</button>
                    <button className="navbar__icon-btn" aria-label="Notificaciones">🔔</button>
                    <div className="navbar__avatar" aria-label="Perfil de usuario">👤</div>
                </div>
            </header>


            {/** caja donde se van a crear las rutas  */}
            <Routes>
                {/** creando una ruta */}
                <Route path="/" element={<ListaEstudiantes />} />
                <Route path="/estudiantes/registro" element={<RegistroEstudiante />} />
                <Route path="/bienvenido" element={<Bienvenido />} />
                {/** creando una ruta parametrizada */}
                <Route path="/estudiantes/detalle/:estudianteId" element={<DetalleEstudiante />} />
                {/** ruta para el formulario de editar correo */}
                <Route path="/estudiantes/editar-correo/:estudianteId" element={<EditarCorreo />} />
            </Routes>
        </BrowserRouter>
    )
}
