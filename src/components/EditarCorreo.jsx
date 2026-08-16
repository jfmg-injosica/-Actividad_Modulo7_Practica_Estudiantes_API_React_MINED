import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { useNavigate, useParams } from "react-router"
import { getStudentById, editarCorreoEstudiante } from "../api/estudiantes"
import Swal from "sweetalert2"

export default function EditarCorreo() {
    // capturando el id del estudiante que viene del parametro de la ruta
    const { estudianteId } = useParams()
    const navigate = useNavigate()

    // estado donde guardamos la informacion del estudiante (para mostrar nombre y correo actual)
    const [estudiante, setEstudiante] = useState({})

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset
    } = useForm()

    // metodo para obtener los datos actuales del estudiante
    const obtenerEstudiante = async () => {
        const respuesta = await getStudentById(estudianteId)
        setEstudiante(respuesta)
        // precargamos el input con el correo actual
        reset({ correo: respuesta.correo })
    }

    useEffect(() => {
        obtenerEstudiante()
    }, [])

    // funcion que se ejecuta al enviar el formulario
    // "datos" es el objeto que entrega react-hook-form, ej: { correo: "nuevo@correo.com" }
    const actualizarCorreo = async (datos) => {
        const respuesta = await editarCorreoEstudiante(estudianteId, datos.correo)
        console.log(respuesta)

        Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Correo actualizado correctamente",
            showConfirmButton: false,
            timer: 1500
        })

        // regresamos a la pantalla de detalle del estudiante
        navigate(`/estudiantes/detalle/${estudianteId}`)
    }

    return (
        <section className="pagina">
            <section className="contenido contenido--angosto">
                <h1 className="titulo">Editar Correo</h1>
                <p className="subtitulo">
                    Actualiza el correo electrónico de <strong>{estudiante.nombre}</strong>.
                </p>

                <form className="tarjeta-formulario" onSubmit={handleSubmit(actualizarCorreo)}>
                    <div className="seccion">
                        <span className="seccion__icono" aria-hidden="true">✉️</span>
                        <h2 className="seccion__titulo">Correo Electrónico</h2>
                    </div>
                    <hr className="separador" />

                    <div className="campo">
                        <label htmlFor="correo" className="etiqueta">
                            Nuevo Correo <span className="requerido">*</span>
                        </label>
                        <input
                            id="correo"
                            type="email"
                            className="entrada"
                            placeholder="estudiante@ejemplo.com"
                            {...register("correo", {
                                required: "El campo es obligatorio",
                                pattern: {
                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                    message: "Ingresa un correo válido"
                                }
                            })}
                        />
                        {errors.correo && <span>{errors.correo.message}</span>}
                    </div>

                    <hr className="separador" />

                    <div className="acciones">
                        <button type="submit" className="boton boton--primario">
                            <span aria-hidden="true">💾</span> Guardar Correo
                        </button>
                        <button
                            type="button"
                            className="boton boton--secundario"
                            onClick={() => navigate(`/estudiantes/detalle/${estudianteId}`)}
                        >
                            Cancelar
                        </button>
                    </div>
                </form>
            </section>
        </section>
    )
}
