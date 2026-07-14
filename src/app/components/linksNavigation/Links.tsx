import { NavLink } from "react-router";

type PropsLink = {
    nome:string;
    caminho:string;
    exato?:boolean;
};

export default function Link({links}:{links:PropsLink[]}) {
    return (
        <ul className="nav-links">
            {links.map((link) => (
                <li key={link.caminho}>
                    <NavLink
                        to={link.caminho}
                        end={link.exato}
                        viewTransition
                        className={({isActive}) => (isActive ? 'link-ativo':'link-padrao')}
                    >
                        {link.nome}
                    </NavLink>
                </li>
            ))}
        </ul>
    );
}
