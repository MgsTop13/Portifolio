type Projects = {
    id: number,
    name: string,
    description: string,
    link: string,
    logo: string,
    imgs: string[],
    techs: string[] // Adicionado para as tags da imagem
};

import "../styles/projects.scss";

import LogoOgeorus from "/logod.png";
import HomeOgeorus from "/home.jpg";
import PasswordOgeorus from "/password.jpg"

import RenderImgs from "./renderCarrossel.tsx"
import { GitHubIcon } from "../src/components/icons"

const myProjects: Projects[] = [
    {
        id: 0,
        name: "Ogeorus Security",
        description: "Plataforma completa de cibersegurança web. Um ecossistema desenvolvido para proteger usuários contra ameaças digitais, incluindo verificador de links maliciosos em tempo real, gerador de senhas de alta segurança com análise de força, verificação de arquivos suspeitos e guia educativo contra vírus e phishing.",
        link: "https://github.com/MgsTop13/Tcc",
        logo: LogoOgeorus,
        imgs: [HomeOgeorus, PasswordOgeorus],
        techs: ["React", "Node.js", "Express", "APIs", "Tailwind CSS", "Cybersecurity"]
    }
]

export default function ProjectsComponent(){
    return(
        <>
            {myProjects.map((project) => (
                <div key={project.id} className="card">
                    <div className="imgs">
                        <RenderImgs images={project.imgs} />
                    </div>
                    <div className="info">
                        <span className="tag">PROJETO EM DESTAQUE</span>
                        <h1 className="titleCard">{project.name}</h1>
                        <h3 className="descriptionCard">{project.description}</h3>
                        
                        <div className="techs">
                            {project.techs.map((tech, index) => (
                                <span key={index}>{tech}</span>
                            ))}
                        </div>

                        <div className="actions">
                            <a href={project.link} target="_blank" rel="noopener noreferrer" className="btnPrimary">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                                Acessar Projeto
                            </a>
                            <a href={project.link} target="_blank" rel="noopener noreferrer" className="btnSecondary">
                                <GitHubIcon size={18} />
                                Ver no GitHub
                            </a>
                        </div>
                    </div>
                </div>
            ))}
        </>
    )
}