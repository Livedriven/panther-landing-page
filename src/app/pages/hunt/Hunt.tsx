import { useNavigate } from "react-router"

export default function Hunt() {
    const navigate = useNavigate();

    return (
        <main className="hunt__main page-transition">
            <section className="hunt__intro">
                <h2 className="hunt__intro-title">Técnicas de Caça Ocultas</h2>
                <p className="hunt__intro-description">
                    A pantera negra é um predador de topo de cadeia, mestre na arte do mimetismo noturno.
                    A ausência de reflexos em sua pelagem melanística confere uma vantagem tática absoluta nas sombras da selva profunda.
                </p>
            </section>
            <section className="hunt__techniques">
                <div className="hunt__techniques-list">
                    <article className={`hunt__technique hunt__technique-1`}>
                        <div className="hunt__technique-index">
                            01
                        </div>
                        <div className="hunt__technique-body">
                            <h3 className="hunt__technique-title">Silêncio</h3>
                            <p className="hunt__technique-description">
                                Almofadas plantares especializadas em absoverem o impacto,
                                permitindo movimentos sem emissão de ruído detectável pelas presas.
                            </p>
                        </div>
                    </article>
                    <article className={`hunt__technique hunt__technique-2`} >
                        <div className="hunt__technique-index">
                            02
                        </div>
                        <div className="hunt__technique-body">
                            <h3 className="hunt__technique-title">Aproximação</h3>
                            <p className="hunt__technique-description">
                                Utiliza a densidade da vegetação rasteira e a ausência de luz lunar,
                                mantendo o corpo rebaixado em stealth mode anatômico.
                            </p>
                        </div>
                    </article>
                    <article className={`hunt__technique hunt__technique-3`}>
                        <div className="hunt__technique-index">
                            03
                        </div>
                        <div className="hunt__technique-body">
                            <h3 className="hunt__technique-title">Emboscada</h3>
                            <p className="hunt__technique-description">
                                Posicionamento estratégico em pontos cegos ou elevações (galhos baixos),
                                aguardando o momento biomecânico ideal de tração.
                            </p>
                        </div>
                    </article>
                    <article className={`hunt__technique hunt__technique-4`}>
                        <div className="hunt__technique-index">
                            04
                        </div>
                        <div className="hunt__technique-body">
                            <h3 className="hunt__technique-title">Ataque Preciso</h3>
                            <p className="hunt__technique-description">
                                Explosão cinética focalizada no sistema nervoso central da presa,
                                executada em milissegundos com eficiência letal.
                            </p>
                        </div>
                    </article>
                </div>
            </section>
            <section className="hunt__navigation">
                <nav className="nav-bottom" aria-label="Navegação entre capítulos">
                    <button
                        className="button button--previous"
                        onClick={() => navigate('/evolucao', {viewTransition:true})}
                    >Evolução</button>
                    <button
                        className="button button--next"
                        onClick={() => navigate('/conservacao',{viewTransition:true})}
                    >Conservação</button>
                </nav>
            </section>
        </main>
    )
}
