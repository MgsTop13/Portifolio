import ProjectsComponent from "./components/projects.tsx";
import ServicesC from "./components/services.tsx";

import "../styles/header.scss";
import "../styles/aboutMe.scss";
import "../styles/global.scss";
import "../styles/hability.scss";
import "../styles/social.scss";

import { 
    InstagramIcon, 
    FacebookIcon, 
    LinkedInIcon, 
    GitHubIcon, 
    FrontendIcon,
    BackendIcon,
    InfraIcon,
    MobileIcon
} from "./components/icons";

const todayYear: date = new Date();
const birthday: date = new Date(2009, 09, 16);
const myAge: number = todayYear.getFullYear() - birthday.getFullYear();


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
            Tenho {myAge} anos e transformo problemas complexos em soluções simples e eficientes — 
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
                <FrontendIcon size={24}/>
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
                <BackendIcon size={24} />
            </div>
            <h1 className="cardTitle">BackEnd</h1>
            <ul>
              <li>Node.js, Express.js, API's Rest</li>
              <li>MySQL, Supabase</li>
            </ul>
          </div>

          <div className="card">
            <div className="iconWrapper">
                <InfraIcon size={24} />
            </div>
            <h1 className="cardTitle">Infra & Hardware</h1>
            <ul>
              <li>Linux, Redes</li>
              <li>Manutenção, Hardware</li>
            </ul>
          </div>
          
          <div className="card">
            <div className="iconWrapper">
                <MobileIcon size={24} />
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
          
          <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="socialCard instagram">
            <div className="iconWrapper"><FacebookIcon size={24} /></div>
            <div className="info">
              <span className="socialName">Dia a Dia & Dicas</span>
              <span className="socialDesc">@mgs.dev13</span>
            </div>
          </a>
          
          </div>
          
        

        {/* Card de Email extra (opcional, como na imagem) */}
        <div className="emailCard">
          <div className="iconWrapper"></div>
          <div className="info">
            <span className="socialName">Email</span>
            <span className="socialDesc">mgs.dev13@gmail.com</span>
          </div>
        </div>
      </div>
    </main>
  );
}