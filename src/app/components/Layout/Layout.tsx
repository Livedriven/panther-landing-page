import { Outlet, useLocation } from "react-router";
import Link from "../linksNavigation/Links";
import '../../style/app.css';
import { useState } from "react";

type PropsLink = {
    nome: string;
    caminho: string;
    exato?: boolean;
};

export default function LayoutPage() {

    const [clicado, setClicado] = useState(false)

    const { pathname } = useLocation();

    const sections: PropsLink[] = [{ nome: "Introdução", caminho: "/", exato: true }, { nome: "Melanismo", caminho: "/melanismo" }, { nome: "Anatomia", caminho: '/anatomia' }, { nome: "Evolução", caminho: '/evolucao' }, { nome: "Caça", caminho: '/caça' }, { nome: "Conservação", caminho: '/conservacao' }, { nome: "Curiosidades", caminho: '/curiosidades' }];

    const pageClassNames = ["introduction", "melanism", "anatomy-page", "evolution", "hunt", "conservation", "curiosities"];

    const activeSectionIndex = sections.findIndex((section) =>
        section.exato ? pathname === section.caminho : pathname.startsWith(section.caminho)
    );

    const pageClassName = pageClassNames[activeSectionIndex] ?? "introduction";

    const title = "Panthera Science";

    function handleClick() {
        if(clicado === false){
            setClicado(true)
        }else{
            setClicado(false)
        }
    }

    return (
        <div className={pageClassName}>
            <header className="site-header">
                <h1 className="title-page">
                    {title}
                </h1>
                <div className="site-content-header">
                    <button className="button-menu" onClick={handleClick}>
                        <figure>
                            <span className="material-symbols-outlined">
                                menu
                            </span>
                        </figure>
                    </button>
                    <nav className={`site-nav ${clicado ? "ativo" : ""}`} aria-label="Principal">
                        <Link links={sections} />
                    </nav>
                </div>
            </header>
            <Outlet />
        </div>
    );
}
