import { useNavigate } from "react-router";
import { animate } from 'animejs';
import { useEffect } from "react";
import { useRef } from "react";

export default function Evolution() {
    const navigate = useNavigate();

    const yellowRef = useRef<HTMLDivElement>(null);
    const blueRef = useRef<HTMLDivElement>(null);

    useEffect(() => {

        if (!yellowRef.current || !blueRef.current) return;

        const yellow = animate(yellowRef.current, {
            rotate: "1turn",
            duration: 10000,
            ease: "linear",
            loop: true,
        });

        const blue = animate(blueRef.current, {
            rotate: "-1turn",
            duration: 5000,
            ease: "linear",
            loop: true,
        });

        return () => {
            yellow.cancel();
            blue.cancel();
        };

    }, []);

    return (
        <main className="evolution__main">
            <section className="section_introduction">
                <h2 className="title_introduction">A Vantagem Evolutiva</h2>
                <p>
                    O melanismo não é uma mera anomalia genética,
                    mas uma poderosa ferramenta de sobrevivencia.
                    Em ambientes de floresta densa, a pelagem escura oferece uma vantagem tática inigualável,
                    moldando o comportamento e o sucesso reprodutivo da espécie ao longo de milênios.
                </p>
            </section>
            <section className="section_containers">
                <article className="container1 container_evolution">
                    <header>
                        <div>
                            <h3 className="container_evolution-title">Camuflagem</h3>
                            <h4 className="subtitulo_maiusculo">índice de detecção: -78%</h4>
                        </div>
                        <figure>
                            <span className="material-symbols-outlined cinza-icon">
                                visibility_off
                            </span>
                        </figure>
                    </header>
                    <div>
                        <p>
                            A ausência de reflexão de luz na pelagem negra torna a pantera virtualmente invisível no sub-bosque florestal,
                            especialmente durante os períodos crepusculares.
                        </p>
                    </div>
                </article>
                <article className="container2 container_evolution">
                    <header>
                        <div>
                            <h3 className="container_evolution-title">Sobrevivência</h3>
                            <h4 className="subtitulo_maiusculo">Taxa de sucesso: +42%</h4>
                        </div>
                        <figure>
                            <span className="material-symbols-outlined cinza-icon">
                                health_and_safety
                            </span>
                        </figure>
                    </header>
                    <div>
                        <p>
                            Indivíduos melanísticos demonstram maior resiliência térmica em climas úmidos,
                            possivelmente ligada a funções secundárias do gene MC1R.
                        </p>
                    </div>
                </article>
                <article className="container3 container_evolution">
                    <header>
                        <div>
                            <h3 className="container_evolution-title">Adaptação</h3>
                            <h4 className="subtitulo_maiusculo">Evolução convergente</h4>
                        </div>
                    </header>
                    <div className="container3__content">
                        <div className="container3__content-text">
                            <p>
                                A mutação ocorreu de forma independente em pelo menos 14 espécies de felinos selvagens,
                                indicando uma forte pressão seletiva favorecendo este traço em biomas especifícos.
                            </p>
                        </div>
                        <div className="container3__content-animation">

                            <div ref={yellowRef} className="rotate-yellow">
                                <div ref={blueRef} className="rotate-blue" />
                            </div>

                            <div className="container3__content-no-animation">
                                <h3>MC1R</h3>
                            </div>

                        </div>
                    </div>
                </article>
            </section>
            <section>
                <nav className="nav-bottom" aria-label="Navegação entre capítulos">
                    <button
                        className="button button--previous"
                        onClick={() => navigate('/anatomia',{viewTransition:true})}
                    >Anatomia</button>
                    <button
                        className="button button--next"
                        onClick={() => navigate('/caça',{viewTransition:true})}
                    >Caça</button>
                </nav>
            </section>
        </main>
    )
}
