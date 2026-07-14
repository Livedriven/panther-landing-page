import { useNavigate } from "react-router"

export default function Curiosities() {
    const navigate = useNavigate()

    return (
        <main className="curiosities__main page-transition">
            <section className="curiosities__section curiosities__section--intro">
                <h2 className="curiosities__title">Curiosidades Rápidas</h2>
                <p className="curiosities__description">Dados singulares e observações de campo sobre o comportamento adaptativo da panthera pardus e panthera onça melânicas</p>
            </section>
            <section className="curiosities__section curiosities__section--cards">
                <article className="curiosities__card">
                    <header className="curiosities__card-header">
                        <p className="curiosities__card-number">01</p>
                        <figure className="curiosities__card-image">
                            <span className="material-symbols-outlined">
                                visibility
                            </span>
                        </figure>
                    </header>
                    <div className="curiosities__card-content">
                        <h2 className="curiosities__card-title">Visão Noturna Superior</h2>
                        <p className="curiosities__card-description">O tapetum lucidum em panteras negras reflete a luz com maior eficiência devido à pigmentação circundante densa da íris.</p>
                    </div>
                </article>
                <article className="curiosities__card">
                    <header className="curiosities__card-header">
                        <p className="curiosities__card-number">02</p>
                        <figure className="curiosities__card-image">
                            <span className="material-symbols-outlined">
                                water_drop
                            </span>
                        </figure>
                    </header>
                    <div className="curiosities__card-content">
                        <h2 className="curiosities__card-title">Afinidade Aquática</h2>
                        <p className="curiosities__card-description">Especialmente em onças-pintadas melânicas, observa-se uma preferência acentuada por caça em ambientes ribeirinhos noturnos.</p>
                    </div>
                </article>
                <article className="curiosities__card">
                    <header className="curiosities__card-header">
                        <p className="curiosities__card-number">03</p>
                        <figure className="curiosities__card-image">
                            <span className="material-symbols-outlined">
                                genetics
                            </span>
                        </figure>
                    </header>
                    <div className="curiosities__card-content">
                        <h2 className="curiosities__card-title">Vantagem Térmica</h2>
                        <p className="curiosities__card-description">A pelagem escura absorve calor mais rapidamente durante o alvorecer, otimizando o gasto energético em selvas densas.</p>
                    </div>
                </article>
                <article className="curiosities__card">
                    <header className="curiosities__card-header">
                        <p className="curiosities__card-number">04</p>
                        <figure className="curiosities__card-image">
                            <span className="material-symbols-outlined">
                                sound_detection_dog_barking
                            </span>
                        </figure>
                    </header>
                    <div className="curiosities__card-content">
                        <h2 className="curiosities__card-title">Rosetas Fantasmas</h2>
                        <p className="curiosities__card-description">Sob luz infravermelha, as marcas características da espécie revelam-se perfeitamente através da densa pigmentação de melanina.</p>
                    </div>
                </article>
            </section>
            <section className="buttons_navigation">
                <nav className="nav-bottom--curiosities" aria-label="Navegação entre capítulos">
                    <button
                        className="button button--previous button--previous--curiosities"
                        type="button"
                        onClick={() => navigate("/", { viewTransition: true })}
                    >
                        <figure className="curiosities__button-icon">
                            <span className="material-symbols-outlined">
                                replay
                            </span>
                        </figure>
                        Explorar Novamente
                    </button>
                </nav>
            </section>
        </main>
    )
}