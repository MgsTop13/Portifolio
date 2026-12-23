import "../../styles/services.scss";

interface Services {
    id: number,
    name: string;
    description: string;
    services: string[];
    logo: string;
    value: number[];
    img: string;
};


const myServices: Services[] = [
  {
    id: 0,
    name: "Computadores",
    description: "Manutenção em PCs e notebooks",
    services: [
      "Limpeza de hardware",
      "Troca de pasta térmica",
      "Upgrade de peças"
    ],
    logo: "ntenhokk",
    value: [49.99, 14.99, 74.99],
    img: "aaa"
  },
  {
    id: 1,
    name: "Celulares",
    description: "Manutenção em smartphones Android",
    services: [
      "Manutenção de tela/display",
      "Manutenção de conectores",
      "Troca de baterias",
      "Problemas de sistemas"
    ],
    logo: "ntenhokk",
    value: [249.99, 119.99, 179.99, 59.99],
    img: "aaa"
  },
  {
    id: 2,
    name: "Websites",
    description: "Desenvolvimento de sites e aplicações web",
    services: [
      "Site simples",
      "Site com integração a APIs e serviços",
      "Sites e sistemas complexos"
    ],
    logo: "ntenhokk",
    value: [599.99, 1199.99, 2499.99],
    img: "aaa"
  }
];


// Função para pegar o menor preço (para exibir "A partir de")
const getMinPrice = (values: number[]) => Math.min(...values).toFixed(2).replace('.', ',');

export default function ServicesC() {
    return (
        <div className="servicesGrid">
            {myServices.map((service) => (
                <div className="service" key={service.id}>
                    <div className="serviceHeader">
                        <div className="iconWrapper">
                            {/* Ícone genérico baseado no ID */}
                            {service.id === 0 && <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>}
                            {service.id === 1 && <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>}
                            {service.id === 2 && <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>}
                        </div>
                        <h1 className="title2">{service.name}</h1>
                    </div>
                    
                    <p className="desc1">{service.description}</p>
                    
                    <div className="price">
                        A partir de R$ {getMinPrice(service.value)}
                    </div>

                    <div className="products">
                        {service.services.map((item, index) => (
                            <div className="productItem" key={index}>
                                {item} <span className="itemValue">(R$ {service.value[index].toFixed(2).replace('.', ',')})</span>
                            </div>
                        ))}
                    </div>

                    <button className="btnService">
                        {service?.linkRepo ? "Fazer orçamento" : "Em manuntenção..."}
                    </button>
                </div>
            ))}
        </div>
    )
}