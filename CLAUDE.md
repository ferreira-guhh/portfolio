# Portfólio do Gustavo — contexto para o Claude

Site: https://portifolio-pessoal-lilac.vercel.app/ (deploy na Vercel a partir da branch `main`).
Stack: React 18 + Vite 5 + Tailwind 3. Todo o conteúdo fica em `src/data/portfolio.js`.
Idioma de trabalho: português. O Gustavo busca vaga de **full stack júnior / estágio**.

## Como trabalhamos
- Os projetos são corrigidos um por um, cada um no próprio repositório (`ferreira-guhh/<repo>`),
  muitas vezes em conversas separadas. Quando um projeto fica pronto, o card dele aqui no
  portfólio é atualizado (descrição, tags, liveUrl, prints).
- Antes de afirmar algo num card (tecnologia, banco, funcionalidade), confira no repositório do projeto.
- Nada de números inventados no site.

## Status dos projetos (atualize esta tabela ao terminar cada um)
| Projeto | Repo | Situação | Pendências |
|---|---|---|---|
| Financeiro (destaque) | financeiro | no ar, com demonstração | API no Render (plano grátis, dorme). |
| StoreCore | storecore-ecommerce + bazar-backend (privado) | no ar (demonstração) | Banco é **PostgreSQL**. Nasceu do site feito para a loja da mãe do Gustavo; **não** está em uso real. O login de recrutador só visualiza. |
| Agromoreli | agromoreli-site | no ar (cliente real) | — |
| Treino | treino | no ar | — |
| Vigia de Preço | vigilante-dashboard | só post no LinkedIn | Python/Flask. **Não tem IA.** O Mercado Livre bloqueia a leitura de preços. |

Fora do site por decisão do Gustavo (dez/2026), repositórios mantidos: Agendamento-online (barbearia, não chegou a ser entregue), Life-OS (congelado), Portal de Jogos, Game-Vault, Pyflix, Clone do Notion, pix-caixa.

## Sobre o Gustavo
- Busca vaga de **Desenvolvedor Full Stack Júnior ou estágio**, com foco em React.
- Em jan/2027 começa o 5º semestre de Ciência da Computação (UNIP).
- O estágio atual (desde jun/2026) **não é na área de informática**: não apresentar como experiência em TI.
- Desenvolve sistemas em dupla com um amigo: ele cuida das ideias, o Gustavo do front, back e banco.
- **Nunca** publicar dados pessoais (CPF, RG, endereço, bolsa).

## Convenções
- Um único projeto com `featured: true`. Prints em `public/projetos` (1200x750, WebP).
- `liveUrl` do LinkedIn vira botão "Ver post". Sem `repoUrl`, o botão de código some.
- Currículo: edite `curriculo/curriculo.html` e gere o PDF em `public/` com o mesmo nome.
- Verificar com `npm run build` e checar no celular (375px) sem rolagem lateral.
