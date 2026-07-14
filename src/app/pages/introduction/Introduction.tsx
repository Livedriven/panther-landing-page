import { useNavigate } from "react-router";

export default function Introduction() {
    const introductoryContent = "Explore o enigma gen\u00e9tico do melanismo. Um document\u00e1rio digital imersivo que desvenda a biologia, a anatomia e a sobreviv\u00eancia dos grandes felinos mais misteriosos e elegantes do nosso planeta, combinando rigor cient\u00edfico e est\u00e9tica cinematogr\u00e1fica.";
    const navigate = useNavigate()

    function handleNavigation(){
        navigate('/melanismo',{viewTransition:true})
    }

    return (
        <main className="introduction__main page-transition">
            <h2 className="title-introduction">On&ccedil;as e Leopardos:</h2>
            <h3 className="subtitle-introduction">A Ci&ecirc;ncia por Tr&aacute;s das Panteras Negras</h3>

            <section className="introduction__content" aria-label="Apresentacao">
                <p className="introductory-content">
                    {introductoryContent}
                </p>

                <button className="button-navigation" type="button" onClick={handleNavigation}>
                    Come&ccedil;ar explora&ccedil;&atilde;o
                </button>
            </section>
        </main>
    );
}
