import { useNavigate } from "react-router";


export default function Anatomy() {
    const navigate = useNavigate()
    return (
        <main className="anatomy__main">
            <section className="comparative_anatomy">
                <h2 className="section_title">Anatomia Comparada</h2>
                <p className="text_introduction">
                    Embora frequentemente confundidos sob o termo coloquial "pantera negra",
                    leopardos e onças-pintadas melanísticas exibem adaptações morfológicas distintas.
                    Esta seção analisa a engenharia biológica subjacente a essas duas espécies alfa,
                    revelando como a geografia moldou suas estruturas físicas para domínio em diferentes biomas.
                </p>
            </section>
            <section className="comparative__cards">
                <div className="grid_container">
                    <article className="card jaguar">
                        <header className="article_header_flex">
                            <div>
                                <h2 className="card_title">Jaguar</h2>
                                <h4 className="card_subtitle">Panthera onca</h4>
                            </div>
                            <figure>
                                <span className="material-symbols-outlined" aria-hidden='true'>
                                    public
                                </span>
                            </figure>
                        </header>
                        <div className="article_div_jaguar">
                            <h3 className="article_h3">Estrutura</h3>
                            <p>Corpo robusto e atarracado. Peito largo construído para força pura.</p>
                        </div>
                        <div className="article_div_jaguar">
                            <h3 className="article_h3">Força da Mandíbula</h3>
                            <p>Mordica perfurante excepcional (capaz de quebrar cascos de tartarugas).</p>
                        </div>
                        <div className="article_div_jaguar">
                            <h3 className="article_h3">Habitat </h3>
                            <p>Américas (Florestas neotropicais densas e pântanos).</p>
                        </div>
                    </article>
                    <article className="card metricas">
                        <h2 className="metricas_title" >Métricas Comparativas</h2>
                        <div className="metricas_div">
                            <p><span>56 - 96kg</span></p>
                            <h3 className="article_h3"><strong>Peso Médio</strong></h3>
                            <p><span>31 - 60kg</span></p>
                        </div>
                        <div className="metricas_div sob-luz">
                            <p>Rosetas Grandes (com manchas centrais)</p>
                            <div>
                                <h3 className="article_h3">Padrão</h3>
                                <h3 className="article_h3">(Sobre a luz)</h3>
                            </div>
                            <p>Rosetas Menores (Sem manchas centrais)</p>
                        </div>
                        <div className="metricas_div">
                            <p>Cranio Largo</p>
                            <h3 className="article_h3"><strong>Morfologia</strong></h3>
                            <p>Cranio Alongado</p>
                        </div>
                        <div className="metricas_div">
                            <p>Poder</p>
                            <h3 className="article_h3"><strong>Estratégia</strong></h3>
                            <p>Agilidade</p>
                        </div>
                    </article>
                    <article className="card leopard">
                        <header className="article_header_flex">
                            <figure>
                                <span className="material-symbols-outlined" aria-hidden='true'>
                                    landscape
                                </span>
                            </figure>
                            <div>
                                <h2 className="card_title">Leopard</h2>
                                <h4 className="card_subtitle">Panthera pardus</h4>
                            </div>
                        </header>
                        <div className="article_div_leopard">
                            <h3 className="article_h3">Estrutura</h3>
                            <p>Corpo esguio e ágil. Membros longos para a velocidade e escalada.</p>
                        </div>
                        <div className="article_div_leopard">
                            <h3 className="article_h3">Especialidade</h3>
                            <p>Escalador excepcional(capaz de içar presas pesadas em árvores).</p>
                        </div>
                        <div className="article_div_leopard">
                            <h3 className="article_h3">Habitat</h3>
                            <p>África e Ásia (Savanas, montanhas e florestas variadas).</p>
                        </div>
                    </article>
                </div>
            </section>
            <section className="buttons_navigation">
                <nav className="nav-bottom" aria-label="Navegação entre capítulos">
                    <button
                        className="button button--previous"
                        type="button"
                        onClick={() => navigate("/melanismo",{viewTransition: true})}
                    >Melanismo</button>
                    <button
                        className="button button--next"
                        type="button"
                        onClick={() => navigate('/evolucao', {viewTransition:true})}
                    >Evolução</button>
                </nav>

            </section>
        </main>
    )
}
