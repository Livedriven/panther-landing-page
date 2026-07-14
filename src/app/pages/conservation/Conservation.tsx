import { useNavigate } from "react-router"
export default function Conservation() {
    const navigate = useNavigate()

    return (
        <main className="conservation__main page-transition">
            <section className="conservation__section conservation__section--intro">
                <h2 className="conservation__title">Estado de Conservação e Ameaças</h2>
                <p className="conservation__description">
                    Apesar de sua adaptabilidade notável,
                    as populações de leopardos e onças-pintadas enfrentam pressões extremas.
                    O melanismo, embora ofereça vantagens táticas de camuflagem, não os protege das ameaças sistêmicas
                    que reduzem seu alcance global ano após ano.
                </p>
            </section>
            <section className="conservation__section conservation__section--threats">
                <article className="conservation__card">
                    <header className="conservation__card-header">
                        <h3 className="conservation__card-title">Perda de Habitat</h3>
                        <figure className="conservation__card-image">
                            <span className="material-symbols-outlined">
                                forest
                            </span>
                        </figure>
                    </header>
                    <div className="conservation__card-content">
                        <p className="conservation__card-description">
                            A expansão agrícola e o desenvolvimento urbano fracionam florestas densas,
                            isolando populações e limitando o intercâmbio genético crucial para a diversidade.
                        </p>
                    </div>
                    <div className="conservation__card-stats">
                        <p className="conservation__card-stat-label">Reprodução do território</p>
                        <p className="conservation__card-stat-value">-40% no século xx</p>
                    </div>
                </article>
                <article className="conservation__card">
                    <header className="conservation__card-header">
                        <h3 className="conservation__card-title">Caça Ilegal</h3>
                        <figure className="conservation__card-image">
                            <span className="material-symbols-outlined">
                                my_location
                            </span>
                        </figure>
                    </header>
                    <div className="conservation__card-content">
                        <p className="conservation__card-description">
                            A caça furtiva para o comércio de peles exóticas,
                            partes do corpo para a medicina tradicional e retaliação
                            preventiva continuam dizimando indivíduos vituais para o ecossistema.
                        </p>
                    </div>
                    <div className="conservation__card-stats">
                        <p className="conservation__card-stat-label">Status iucn</p>
                        <p className="conservation__card-stat-value">Vulnerável</p>
                    </div>
                </article>
                <article className="conservation__card">
                    <header className="conservation__card-header">
                        <h3 className="conservation__card-title">Conflito Humano</h3>
                        <figure className="conservation__card-image">
                            <span className="material-symbols-outlined">
                                agriculture
                            </span>
                        </figure>
                    </header>
                    <div className="conservation__card-content">
                        <p className="conservation__card-description">
                            A proximidade forçada com assentamentos humanos aumenta a predação de gado,
                            resultando em retaliação letal por parte de fazendeiros e comunidades locais em áreas de borda.
                        </p>
                    </div>
                </article>
                <article className="conservation__card">
                    <header className="conservation__card-header">
                        <h3 className="conservation__card-title">Mudanças Ambientais</h3>
                        <figure className="conservation__card-image">
                            <span className="material-symbols-outlined">
                                thermostat
                            </span>
                        </figure>
                    </header>
                    <div className="conservation__card-content">
                        <p className="conservation__card-description">
                            Alterações nos padrões climáticos afetam a distribuição de presas primarias,
                            forçando os predadores de topo a percorrer distâncias maiores e se arriscar em áreas povoadas.
                        </p>
                    </div>
                </article>
            </section>
            <section className="conservation__section conservation__section--navigation">
                <nav className="nav-bottom" aria-label="Navegação entre capítulos">
                    <button
                        className="button button--previous"
                        onClick={() => navigate('/caça', {viewTransition:true})}
                    >Caça</button>
                    <button
                        className="button button--next"
                        onClick={() => navigate('/curiosidades', {viewTransition:true})}
                    >Curiosidades</button>
                </nav>
            </section>
        </main>
    )
}