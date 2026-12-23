type Projects = {
    id: number,
    name: string,
    description: string,
    linkGithub: string,
    linkWebsite?: string,
    linkApp?: string,
    logo: string,
    imgs: string[],
    techs: string[] // Adicionado para as tags da imagem
};

import "../../styles/projects.scss";

import LogoOgeorus from "/Ogeorus/logod.png";
import HomeOgeorus from "/Ogeorus/home.jpg";
import PasswordOgeorus from "/Ogeorus/password.jpg"
import SupportOgeorus from "/Ogeorus/support.jpg";
import UpdateOgeorus from "/Ogeorus/updates.jpeg";
import LoginOgeorus from "/Ogeorus/login.jpg";

import MgsDownloader from "/MgsDownloader/MgsDownloader.jpeg"

import Weather1 from "/WeatherApp/City1.png";
import Weather2 from "/WeatherApp/City2.png";

import HomeShop from "/ShopSmart/home.png"
import LimitAddShop from "/ShopSmart/limitAdd.png"
import HomeItensShop from "/ShopSmart/homeItens.png"
import DeleteShop from "/ShopSmart/delete.png"
import EditShop from "/ShopSmart/edit.png"

import HomeLicoes from "/LicoesMgs/licoesHome.jpg"
import AddLicoes from "/LicoesMgs/licoesAdd.jpg"
import PageLicoes from "/LicoesMgs/licoesPage.jpg"

import RenderImgs from "./renderCarrossel.tsx"
import { GitHubIcon, FrontendIcon, MobileIcon } from "../components/icons"

const myProjects: Projects[] = [
    {
        id: 0,
        name: "Ogeorus Security",
        description: "Plataforma completa de cibersegurança web. Um ecossistema desenvolvido para proteger usuários contra ameaças digitais, incluindo verificador de links maliciosos em tempo real, gerador de senhas de alta segurança com análise de força, verificação de arquivos suspeitos e guia educativo contra vírus e phishing.",
        linkGithub: "https://github.com/MgsTop13/Tcc",
        logo: LogoOgeorus,
        imgs: [HomeOgeorus, PasswordOgeorus, UpdateOgeorus, SupportOgeorus, LoginOgeorus],
        techs: ["React.js", "Node.js", "Express.js", "APIs Rest", "Cybersecurity", "Gemini Api", "MySQL"]
    },
    
    {
        id: 1,
        name: "Mgs Downloader",
        description: "Simples projeto que instala música e vídeos pelo yt-dlp usando JavaScript",
        linkGithub: "https://github.com/MgsTop13/MgsDownloader",
        logo: "TemNao",
        imgs: [MgsDownloader],
        techs: ["React.js", "Node.js", "Express.js", "APIs Rest", "yt-dlp"]
    },
    
    {
        id: 2,
        name: "Weather",
        description: "Simples projeto de clima com 3 formas de se utilizar (backend terminal, frontend e app), tendo 3 cidades como escolha (Embu-Guaçu, Taboão da Serra e Itapecirica da Serra)",
        linkGithub: "https://github.com/MgsTop13/Weather",
        linkApp: "https://github.com/MgsTop13/Weather/releases/latest/download/app-release.apk",
        logo: "TemNao",
        imgs: [Weather1, Weather2],
        techs: ["Javascript", "Html", "Scss", "APIs Rest", "React Native"]
    },
    
    {
        id: 3,
        name: "Shop-Smart",
        description: "Simples projeto de compras que você pode utilizar em super-mercados e em shopping, o usuário pode adicionar, remover e editar seu itens podendo adicionar limites para o app avisar se passou do valor desejado",
        linkGithub: "https://github.com/MgsTop13/Shop-Smart",
        linkWebsite: "https://shopsmart-mocha.vercel.app",
        linkApp: "https://github.com/MgsTop13/Shop-Smart/releases/latest/download/Shop-Smart.apk",
        logo: "TemNao",
        imgs: [HomeShop, LimitAddShop, HomeItensShop, DeleteShop, EditShop],
        techs: ["React Native", "React.Js", "Scss"]
    },
    
    {
        id: 4,
        name: "Mgs Licoes",
        description: "Website para ajudar a resolver atividades que o aluno salvou separado por escolas",
        linkGithub: "https://github.com/MgsTop13/Mgs-Licoes",
        linkWebsite: "https://mgslicoes.onrender.com",
        logo: "TemNao",
        imgs: [HomeLicoes, AddLicoes, PageLicoes],
        techs: ["Node.Js", "React.Js", "Express", "API Rest", "Scss", "Supabase", "MySQL"]
    },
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
                            <a
                                href={project.linkWebsite}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={project.linkWebsite ? "btnPrimary" : "btnPrimaryFalse"}
                                title={project.linkWebsite ? "Abrir website do projeto" : "Site não disponível"}
                            >
                                {project.linkWebsite && <FrontendIcon size={18} />}
                                {project.linkWebsite ? "Acessar website" : "Site não disponível"}
                            </a>

                            <a
                                href={project.linkApp}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={project.linkApp ? "btnDownload" : "btnPrimaryFalse"}
                                title={project.linkApp ? "Baixar APK para Android" : "App não disponível para download"}
                            >
                                {project.linkApp && <MobileIcon size={18} />}
                                {project.linkApp ? "Baixar APK" : "App não disponível para download"}
                            </a>

                            <a
                                href={project.linkGithub}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btnSecondary"
                            >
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