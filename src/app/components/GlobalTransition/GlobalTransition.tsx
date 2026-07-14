import { useEffect } from "react";
import { useNavigate } from "react-router";


export default function GlobalTransition() {
    const navigate = useNavigate()

    useEffect(() => {
        const handleGlobalClick = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const link = target.closest('a')

            if (link && link.href && link.host === window.location.host && !link.target) {
                e.preventDefault();
                const targetPath = link.pathname + link.search;

                if (!document.startViewTransition) {
                    navigate(targetPath);
                    return;
                }

                document.startViewTransition(() => {
                    navigate(targetPath);
                })
            }

        };

        document.addEventListener('click',handleGlobalClick);
        return () => document.removeEventListener('click',handleGlobalClick);
    }, [navigate]);

    return null
}