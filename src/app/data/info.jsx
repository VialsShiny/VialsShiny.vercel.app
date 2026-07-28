import { FaDocker, FaGitAlt, FaReact } from 'react-icons/fa';
import { GrMysql } from 'react-icons/gr';
import {
    SiJavascript,
    SiLaravel,
    SiSymfony,
    SiNextdotjs,
    SiExpress,
    SiNodedotjs,
    SiMongodb,
    SiNginx,
} from 'react-icons/si';

export const portfolioData = {
    prenom: 'Thibault',
    nom: 'Vialatou',
    pseudo: 'VialsShiny',
    age: 18,
    titre: 'Développeur Full Stack',
    localisation: 'Paris, France',
    email: 'vialscorp@hotmail.com',
    github: 'github.com/VialsShiny',
    linkedin: 'linkedin.com/in/thibault-vialatou-44baa8307',
    bio: "Passionnée par le développement web et la création d'expériences utilisateur exceptionnelles. Diplômée d'un bac + 2 et à la recherche d'une alternance, je me spécialise en React et Symfony.",
    competences: [
        { nom: 'React', icon: <FaReact /> },
        { nom: 'Javascript', icon: <SiJavascript /> },
        { nom: 'Laravel', icon: <SiLaravel /> },
        { nom: 'Symfony', icon: <SiSymfony /> },
        { nom: 'Next.js', icon: <SiNextdotjs /> },
        { nom: 'MySql', icon: <GrMysql /> },
        { nom: 'Docker', icon: <FaDocker /> },
        { nom: 'Git', icon: <FaGitAlt /> },
        { nom: 'Express.js', icon: <SiExpress /> },
        { nom: 'Node.js', icon: <SiNodedotjs /> },
        { nom: 'MongoDB', icon: <SiMongodb /> },
        { nom: 'Nginx', icon: <SiNginx /> },
    ],
    projets: [
        {
            titre: 'MovImpact',
            description:
                'Application web dédiée à l\'engagement citoyen, aux actions locales et au suivi de l\'impact.',
            link: 'https://movimpact.vercel.app/',
            tags: ['react', 'symfony', 'mysql', 'docker'],
        },
        {
            titre: "Pep's your fête",
            description:
                'Pep’s Your Fête transforme vos événements en souvenirs inoubliables grâce à des formules déco entièrement personnalisables.',
            link: 'https://pepsyourfete.fr',
            tags: ['php', 'javascript', 'html', 'css'],
        },
        {
            titre: 'GreenMarket',
            description:
                'Marché responsable dédié aux produits durables, locaux et écologiques. Consommez mieux, soutenez l’économie locale et protégez la planète.',
            link: 'https://green-market-v1.vercel.app/',
            tags: ['react', 'symfony', 'mysql', 'nginx', 'docker'],
        }
    ],
};
