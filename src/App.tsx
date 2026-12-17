import ProjectsComponent from "../components/projects.tsx";
import ServicesC from "../components/services.tsx";

import "../styles/header.scss";
import "../styles/aboutMe.scss";
import "../styles/global.scss";
import "../styles/hability.scss";
import "../styles/social.scss";

import { InstagramIcon, FacebookIcon, WhatsappIcon, LinkedInIcon, GitHubIcon } from "./components/icons";

// Ícones placeholder para a Hero (substitua pelos seus)
const CheckIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg>;
const LinkIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>;
const MailIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>;

export default function App() {
  return (
    <main className="home">
      <header>
        <div className="logo">
          <span>Mgs</span> / Dev
        </div>

        <div className="pages">
          <h2 className="textHeader"><a href="#Project" className="link">Projetos</a></h2>
          <h2 className="textHeader"><a href="#service" className="link">Serviços</a></h2>
          <h2 className="textHeader"><a href="#contacts" className="link">Contato</a></h2>
          <a href="#contacts" className="btnHeader">Fale Comigo</a>
        </div>
      </header>

      <div className="aboutMe">
        <div className="textAboutMe">
          <h1 className="greeting">Olá, sou <span>Marcos G.</span></h1>
          <h2 className="role">Desenvolvedor Full-Stack & Técnico em TI</h2>
          <p className="description">
            Tenho 17 anos e transformo problemas complexos em soluções simples e eficientes — 
            desde o desenvolvimento web moderno até suporte técnico especializado e infraestrutura.
          </p>
          
          <div className="badges">
            <div className="badge">
              <span className="dot"></span>
              Disponível para Projetos & Freelance
            </div>
          </div>

          <div className="actions">
            <a href="#Project" className="btnPrimary">Ver Projetos</a>
            <a href="#contacts" className="btnSecondary">Entrar em Contato</a>
          </div>
        </div>

        <div className="cardMe">
          <img
            src="https://avatars.githubusercontent.com/u/204924784?v=4"
            alt="icon_Marcos"
          />
          <div className="text">
            <h1 className="titleRGB">Marcos G.</h1>
            <h3 className="textRGB">Dev Backend & Suporte</h3>
          </div>
        </div>
      </div>

      <div className="cardsHability">
        <h1 className="title">Habilidades</h1>

        <div className="cards">
          <div className="card">
            <div className="iconWrapper">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
            </div>
            <h1 className="cardTitle">FrontEnd</h1>
            <ul>
              <li>React</li>
              <li>HTML, CSS3</li>
              <li>JavaScript</li>
            </ul>
          </div>

          <div className="card">
            <div className="iconWrapper">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>
            </div>
            <h1 className="cardTitle">BackEnd</h1>
            <ul>
              <li>Node.js, Express.js</li>
              <li>APIs, MySQL, PostgreeSQL</li>
            </ul>
          </div>

          <div className="card">
            <div className="iconWrapper">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>
            </div>
            <h1 className="cardTitle">Infra & Hardware</h1>
            <ul>
              <li>Linux, Redes</li>
              <li>Manutenção, Hardware</li>
            </ul>
          </div>
          
          <div className="card">
            <div className="iconWrapper">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="6" y="2" width="12" height="20" rx="2" ry="2"/>
  <line x1="11" y1="18" x2="13" y2="18"/>
</svg>
            </div>
            <h1 className="cardTitle">Mobile</h1>
            <ul>
              <li>React Native</li>
            </ul>
          </div>
        </div>
      </div>

      <h1 className="title" id="Project">Projetos</h1>
      <div className="projects">
        <ProjectsComponent />
      </div>

      <div className="services" id="service">
        <h1 className="title">Serviços em Destaque</h1>
        <ServicesC />
      </div>

      <div className="social" id="contacts">
        <h1 className="title">Onde me Encontrar? / Contato</h1>
        <p className="subtitle">Estou disponível para novos projetos de desenvolvimento web e suporte técnico.</p>

        <div className="socialCards">
          <a href="https://github.com/MgsTop13" target="_blank" rel="noopener noreferrer" className="socialCard github">
            <div className="iconWrapper"><GitHubIcon size={24} /></div>
            <div className="info">
              <span className="socialName">Repositórios & Código</span>
              <span className="socialDesc">github.com/MgsTop13</span>
            </div>
          </a>

          <a href="https://www.linkedin.com/in/marcos-santos-62722238b" target="_blank" rel="noopener noreferrer" className="socialCard linkedin">
            <div className="iconWrapper"><LinkedInIcon size={24} /></div>
            <div className="info">
              <span className="socialName">Rede Profissional</span>
              <span className="socialDesc">linkedin.com/in/Marcos-Santos</span>
            </div>
          </a>

          <a href="https://www.instagram.com/mgs.dev13?bqrl=aW4wbjJhZWcwandv" target="_blank" rel="noopener noreferrer" className="socialCard instagram">
            <div className="iconWrapper"><InstagramIcon size={24} /></div>
            <div className="info">
              <span className="socialName">Dia a Dia & Dicas</span>
              <span className="socialDesc">@mgs.dev13</span>
            </div>
          </a>
          
          <a href="" target="_blank" rel="noopener noreferrer" className="socialCard instagram">
            <div className="iconWrapper"><FacebookIcon size={24} /></div>
            <div className="info">
              <span className="socialName">Dia a Dia & Dicas</span>
              <span className="socialDesc">@mgs.dev13</span>
            </div>
          </a>
          
          </div>
          
        

        {/* Card de Email extra (opcional, como na imagem) */}
        <div className="emailCard">
          <div className="iconWrapper"><MailIcon /></div>
          <div className="info">
            <span className="socialName">Email</span>
            <span className="socialDesc">mgs.dev13@gmail.com</span>
          </div>
        </div>
      </div>
    </main>
  );
}