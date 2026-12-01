// Fonte única do conteúdo do currículo e dos projetos. Para mudar texto, edite aqui e rode `npm run gerar`.

export const perfil = {
  nome: "Luiz Ricardo",
  nomeCompleto: "Luiz Ricardo Carvalho",
  titulo: "Analista e Desenvolvedor de Tecnologia e IA",
  papeis: ["Business Intelligence", "Microsoft Fabric", "Automação de Processos", "Desenvolvimento de Sistemas", "Agentes de IA"],
  resumo:
    "Analista e desenvolvedor que une tecnologia e operação: transforma dados em decisão com Power BI e Microsoft Fabric, automatiza processos e constrói sistemas e agentes de IA que trabalham junto do time. Vivência real no agronegócio, do campo ao painel de indicadores, com foco em resultado, organização e entrega.",
  idade: 24,
  cnh: "CNH categoria D",
  cidade: "Catanduva – SP",
  mobilidade: "Disponível para mudanças",
  contato: {
    telefone: "(17) 9970-8869",
    whatsapp: "551799708869",
    email: "luizricardocarvalho2@hotmail.com",
    linkedin: "linkedin.com/in/luiz-ricardo-carvalho-143324122",
    site: "lrinnovation.com.br",
  },
  modelos: ["CLT", "PJ", "Remoto", "Híbrido", "Presencial"],
};

export const formacao = [
  { curso: "Pós-graduação em Orquestração de Agentes e IA", escola: "Uninter" },
  { curso: "Pós-graduação em Engenharia de Software", escola: "Uninter" },
  { curso: "Análise e Desenvolvimento de Sistemas", escola: "UNIP" },
];

export const certificacoes = [
  { nome: "Microsoft Fabric · Engenharia de Analytics com Power BI", emissor: "Microsoft" },
  { nome: "Oracle Cloud Infrastructure · Infraestrutura em nuvem", emissor: "Oracle" },
];

export const cursos = [
  "B7Web Completo · desenvolvimento de sistemas",
  "Code N3 · Agentes de IA",
  "JavaScript completo · Alura",
];

export const experiencias = [
  {
    empresa: "Colombo Agroindústria S.A.",
    periodo: "09/2023 – Atual",
    cargos: [
      {
        cargo: "Analista de Logística Inteligente",
        periodo: "04/2026 – Atual",
        atual: true,
        itens: [
          "Dashboards e relatórios gerenciais em <b>Power BI</b> com indicadores operacionais da logística agroindustrial.",
          "<b>Automações</b> de processos e coleta de dados (Solinftec, planilhas e sistemas internos), com menos retrabalho e mais confiabilidade.",
          "<b>Desenvolvimento de sistemas</b> internos de apoio à operação e propostas de melhoria de eficiência e produtividade.",
        ],
      },
      {
        cargo: "Tratorista Agrícola (Tratos)",
        periodo: "09/2023 – 06/2025",
        itens: [
          "Operação de tratores e maquinários de alta potência com <b>tecnologia embarcada</b> e agricultura de precisão.",
          "Preparo de solo, plantio, tratos culturais e manutenção preventiva básica dos equipamentos.",
        ],
      },
    ],
  },
  {
    empresa: "Vettai Agência",
    periodo: "11/2024 – 06/2026",
    cargos: [
      {
        cargo: "Analista de Sistemas",
        periodo: "11/2024 – 06/2026",
        itens: [
          "Painéis de <b>BI</b> e planilhas automatizadas para controle de processos e produtividade.",
          "Administração, configuração e monitoramento de sistemas, garantindo <b>integridade dos dados</b>.",
          "Suporte aos usuários, análise de requisitos e <b>melhorias tecnológicas</b> em processos e infraestrutura de TI.",
        ],
      },
    ],
  },
  {
    empresa: "VSELG",
    periodo: "06/2025 – 06/2026",
    cargos: [
      {
        cargo: "Suporte Técnico Remoto",
        periodo: "06/2025 – 06/2026",
        itens: [
          "Atendimento a clientes de provedores de internet com foco em <b>resolução rápida de chamados</b>.",
          "Diagnóstico de falhas de conexão, configuração de roteadores e suporte em <b>redes, hardware e software</b>.",
        ],
      },
    ],
  },
];

export const destaques = [
  ["5+ anos", "de experiência, da operação no campo à tecnologia"],
  ["2 pós", "Engenharia de Software e Orquestração de Agentes e IA"],
  ["Fabric + OCI", "certificações Microsoft e Oracle em dados e nuvem"],
  ["5 projetos", "autorais de dados, automação e IA"],
];

export const habilidades = [
  { grupo: "Dados & BI", itens: ["Power BI", "DAX", "Power Query", "Microsoft Fabric", "SQL", "Python", "Excel avançado", "ETL"] },
  { grupo: "Desenvolvimento", itens: ["JavaScript", "TypeScript", "React", "Node.js", "HTML e CSS", "Git e GitHub"] },
  { grupo: "IA & Automação", itens: ["Agentes de IA", "Orquestração multiagente", "LLMs", "RAG", "Power Automate", "APIs REST"] },
  { grupo: "Banco & Nuvem", itens: ["PostgreSQL", "SQL Server", "Oracle Database", "Oracle Cloud (OCI)", "Azure", "Supabase"] },
  { grupo: "Negócio", itens: ["Solinftec", "Agricultura de precisão", "Power Apps", "Scrum e Kanban", "Levantamento de requisitos"] },
];

// Projetos autorais. Cada um tem uma capa em projetos/<slug>/capa.png (gerada de src/capas.mjs).
export const projetos = [
  {
    slug: "torre-cct",
    categoria: "Dados · Fabric",
    nome: "Torre de Controle CCT",
    resumo:
      "Painel em tempo real de corte, carregamento e transporte da cana: frota em rota, fila na moenda e toneladas por hora, com alerta antes da usina parar por falta de matéria-prima.",
    stack: ["Microsoft Fabric", "Real-Time Intelligence", "Power BI", "KQL"],
  },
  {
    slug: "orquestra-ia",
    categoria: "IA · Multiagente",
    nome: "Orquestra: pergunte aos seus dados",
    resumo:
      "Vários agentes de IA trabalhando juntos: um planeja, outro escreve e confere o SQL, outro monta o gráfico e a resposta. O gestor pergunta em português e recebe o número com a fonte.",
    stack: ["Orquestração de agentes", "LLMs", "Text-to-SQL", "Python"],
  },
  {
    slug: "frota-preditiva",
    categoria: "IA · Manutenção",
    nome: "Frota Preditiva",
    resumo:
      "Lê a telemetria de tratores e caminhões, prevê falhas antes da quebra e abre a ordem de serviço sozinho, avisando o mecânico no WhatsApp.",
    stack: ["Python", "Machine Learning", "Node.js", "WhatsApp API"],
  },
  {
    slug: "rota-certa",
    categoria: "Sistema · Logística",
    nome: "RotaCerta",
    resumo:
      "Planejador de rotas e janelas de entrega: distribui as cargas entre os veículos, desenha o trajeto no mapa e mostra o custo por quilômetro de cada viagem.",
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL"],
  },
  {
    slug: "helpdesk-ia",
    categoria: "Sistema · IA",
    nome: "Helpdesk IA",
    resumo:
      "Central de chamados que classifica e prioriza cada pedido com IA e já sugere a solução a partir da base de conhecimento. Hospedada na Oracle Cloud.",
    stack: ["Next.js", "RAG", "Oracle Cloud (OCI)", "PostgreSQL"],
  },
];
