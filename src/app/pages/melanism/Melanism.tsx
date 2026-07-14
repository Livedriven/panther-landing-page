import { useNavigate } from "react-router";
export default function Melanism() {
    const navigate = useNavigate();

    return (
        <main className="melanism__main page-transition">
                <h2 className="melanism__title">A Ciência do Melanismo</h2>

                <section className="melanism__section" aria-label="A genética do melanismo">
                    <article className="melanism__card">
                        <p>
                            O melanismo em leopardos não é uma espécie separada, mas uma
                            variação genética impressionante. Uma mutação recessiva no
                            gene Agouti (ASIP) resulta na superprodução de melanina, o
                            pigmento escuro que satura a pelagem, ocultando as tradicionais
                            rosetas sob um manto de ébano.
                        </p>
                    </article>

                    <div className="melanism__image-grid" aria-hidden="true">

                        <article className="melanism__image-item melanism__image-item--primary">
                            <header className="header-article">
                                <h3>01 // GENÉTICA</h3>
                                <figure>
                                    <span className="material-symbols-outlined icon-cinza" aria-hidden="true">
                                        genetics
                                    </span>
                                </figure>
                            </header>
                            <div className="container-cards">
                                <div className="container-card">
                                    <h2>A Mutação ASIP</h2>
                                    <p>
                                        Em leopardos (Panthera pardus), o melanismo é herdado como um traço autossômico recessivo.
                                        O gene Agouti Signali"ng Protein (ASIP) sofre uma mutação non-sense,
                                        interrompendo a produção normal de pigmento claro na haste do pelo.
                                    </p>
                                </div>
                                <div className="container-card">
                                    <p className="p_with-border-bottom"><span className="span-text">Tipo de Herança</span><span className="span-ambar">Recessiva</span></p>
                                    <p className="p_with-border-bottom"><span className="span-text">Locus Genético</span><span className="span-ambar">Agouti (A)</span></p>
                                </div>
                            </div>
                        </article>
                        <article className="melanism__image-item melanism__image-item--detail" >
                            <header>
                                <h3>2 // PIGMENTAÇÃO</h3>
                                <figure>
                                    <span className="material-symbols-outlined icon-cinza" aria-hidden="true">
                                        science
                                    </span>
                                </figure>
                            </header>
                            <h2>Eumelanina</h2>
                            <p>
                                A ausência do sinal Agouti faz com que os melanócitos produzam exclusivamente eumelanina
                                (pigmento negro/marrom escuro) em vez de feomelanina (pigmento amarelo/avermelhado).
                            </p>
                            <label className="melanism__pigment-scale">
                                <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    value="30"
                                    disabled
                                    className="barrinha-de-demonstracao"
                                    aria-label="Proporção ilustrativa entre feomelanina e eumelanina"
                                />
                                <span className="span-cinza">Feomelanina</span>
                                <span className="span-ambar">Eumelanina</span>
                            </label>
                        </article>
                        <article className="melanism__image-item melanism__image-item--texture">
                            <header>
                                <h3>03 // FENÓTIPO</h3>
                                <figure>
                                    <span className="material-symbols-outlined icon-cinza" aria-hidden="true">
                                        visibility_off
                                    </span>
                                </figure>
                            </header>
                            <h2>Rosetas Fantasmas</h2>
                            <p>
                                Apesar da pelagem escura, o padrão original do leopardo não é perdido.
                                Sob certas condições de iluminação infravermelha ou solar oblíqua,
                                as "rosetas fantasmas" tornam-se visíveis na pelagem.
                            </p>
                        </article>
                    </div>
                </section>

                <section>
                    <nav className="nav-bottom" aria-label="Navegação entre capítulos">
                        <button
                            className="button button--previous"
                            type="button"
                            onClick={() => navigate("/",{viewTransition:true})}
                        >
                            Introdução
                        </button>
                        <button
                            className="button button--next"
                            type="button"
                            title="Capítulo em breve"
                            onClick={() => navigate("/anatomia",{viewTransition:true})}
                        >
                            Anatomia
                        </button>
                    </nav>
                </section>
        </main>
    );
}
