# Luiz Ricardo · Portfólio

**Analista e Desenvolvedor de Tecnologia e IA** · Catanduva – SP · [lrinnovation.com.br](https://lrinnovation.com.br) · [LinkedIn](https://www.linkedin.com/in/luiz-ricardo-carvalho-143324122)

🌐 **[Ver o site](https://luizrenatodc.github.io/luiz-ricardo-portfolio/)** · 📄 **[Baixar currículo em PDF](Curriculo-Luiz-Ricardo.pdf)**

Business Intelligence com Power BI e Microsoft Fabric, automação de processos, desenvolvimento de sistemas e agentes de IA, com vivência real na operação do agronegócio.

---

## Projetos

### 01 · Torre de Controle CCT
![Torre de Controle CCT](projetos/torre-cct/capa.png)
Painel em tempo real de corte, carregamento e transporte da cana: frota em rota, fila na moenda e toneladas por hora, com alerta antes da usina parar por falta de matéria-prima.
`Microsoft Fabric` `Real-Time Intelligence` `Power BI` `KQL`

### 02 · Orquestra: pergunte aos seus dados
![Orquestra](projetos/orquestra-ia/capa.png)
Vários agentes de IA trabalhando juntos: um planeja, outro escreve e confere o SQL, outro monta o gráfico e a resposta. O gestor pergunta em português e recebe o número com a fonte.
`Orquestração de agentes` `LLMs` `Text-to-SQL` `Python`

### 03 · Frota Preditiva
![Frota Preditiva](projetos/frota-preditiva/capa.png)
Lê a telemetria de tratores e caminhões, prevê falhas antes da quebra e abre a ordem de serviço sozinho, avisando o mecânico no WhatsApp.
`Python` `Machine Learning` `Node.js` `WhatsApp API`

### 04 · RotaCerta
![RotaCerta](projetos/rota-certa/capa.png)
Planejador de rotas e janelas de entrega: distribui as cargas entre os veículos, desenha o trajeto no mapa e mostra o custo por quilômetro de cada viagem.
`React` `TypeScript` `Node.js` `PostgreSQL`

### 05 · Helpdesk IA
![Helpdesk IA](projetos/helpdesk-ia/capa.png)
Central de chamados que classifica e prioriza cada pedido com IA e já sugere a solução a partir da base de conhecimento. Hospedada na Oracle Cloud.
`Next.js` `RAG` `Oracle Cloud (OCI)` `PostgreSQL`

> As telas usam dados fictícios de demonstração.

---

## Formação e certificações

- Pós-graduação em Orquestração de Agentes e IA · Uninter
- Pós-graduação em Engenharia de Software · Uninter
- Análise e Desenvolvimento de Sistemas · UNIP
- Microsoft Fabric · Engenharia de Analytics com Power BI
- Oracle Cloud Infrastructure · Infraestrutura em nuvem
- Cursos: B7Web Completo · Code N3 Agentes de IA · JavaScript completo (Alura)

---

## Como regerar o currículo e as capas

O conteúdo fica todo em [`src/dados.mjs`](src/dados.mjs). Depois de editar:

```bash
npm install
npm run gerar          # capas + currículo
npm run gerar -- cv    # só o currículo
```

Usa o Microsoft Edge instalado (ou o caminho em `CHROME=`) via `puppeteer-core`.
