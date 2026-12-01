import './BarraAgenda.css'


export default function BarraAgenda()
{
    return(
        <section className="barraAgenda">
            <div className="barraAgenda_encabezado">
                <p className="barraAgenda_antetitulo">Disponibilidad en tiempo real</p>

                <h1 className="barraAgenda_titulo">¿Cuándo querés jugar?</h1>
                <p className="barraAgenda_descripcion">Seleccioná fecha, tipo de cancha y horario para asegurar tu turno sin esperas.</p>
            </div>

            <div className="barraAgenda_formulario">
                <div className="barraAgenda_campo">
                    <label className="barraAgenda_etiqueta" htmlFor="fecha-reserva">
                        Fecha del partido
                    </label>
                    <input
                        className="barraAgenda_fecha"
                        type="date"
                        id="fecha-reserva"
                        name="fechaReserva"
                        required
                    />
                </div>

                <div className="barraAgenda_campo">
                    <span className="barraAgenda_etiqueta">
                        Cancha seleccionada
                    </span>
                    <span className="barraAgenda_valor barraAgenda_valor--desplegable">Cancha 1</span>
                </div>

                <div className="barraAgenda_campo">
                    <span className="barraAgenda_etiqueta">
                        Horario sugerido
                    </span>
                    <span className="barraAgenda_valor barraAgenda_valor--desplegable">19:30 hs</span>
                </div>

                <button className="barraAgenda_consultar" type="button">
                    Consultar turno
                </button>
            </div>
        </section>
    )
}
