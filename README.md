# Helena Video

> Studio de vídeo com IA para briefing, módulos criativos, timeline, assets, áudio, legendas e publicação.

[![Portfolio](https://img.shields.io/badge/portfolio-online-0f766e)](https://www.portfolio.felpamusic.com.br)
[![Live](https://img.shields.io/badge/produto-online-2563eb)](https://www.helena-video.felpamusic.com.br)
[![Code](https://img.shields.io/badge/source-private-111827)](#codigo-fonte)

## Sobre este repositório

Este é um **repositório público de apresentação para recrutadores**.  
O código-fonte oficial do projeto é privado para proteger arquitetura, integrações, segredos, dados e decisões proprietárias.

## Resumo

| Campo | Informação |
|---|---|
| Projeto | Helena Video |
| Categoria | AI Video Studio |
| Status | Produto publicado com APIs e fluxos auditados |
| Produto publicado | https://www.helena-video.felpamusic.com.br |
| Autor | Felipe Fernandes Prates |

## Stack e ferramentas

`React 19` `TypeScript` `Vite` `TanStack Router/Start` `Supabase` `PostgreSQL/pg` `Serverless APIs` `Playwright` `Lighthouse`

## Minha atuação

- Integração do frontend correto com o projeto oficial.
- Auditoria full stack de rotas, autenticação, backend, APIs e botões.
- Conexão de jobs/módulos de vídeo com endpoints e estados de fallback honestos.
- Validação de login, studio, chat, ajustes, publicação e páginas internas.

## Fluxo principal do produto

- Usuário autentica e acessa o Studio.
- Briefing ou prompt aciona módulo de geração/job.
- Backend/API registra ou encaminha o job para serviço externo.
- UI exibe estados de running, complete, erro ou indisponibilidade honesta.

## Destaques técnicos

- Produto independente de vídeo, separado dos demais projetos.
- Auditoria completa para remover botões fake e fluxos sem backend.
- Validação com Playwright, Lighthouse e checagens estáticas.

## Documentação neste repo

- [Estudo de caso](./docs/CASE-STUDY.md)
- [Arquitetura](./docs/ARCHITECTURE.md)
- [Notas para entrevista](./docs/INTERVIEW-NOTES.md)
- [Segurança e privacidade](./docs/SECURITY-AND-PRIVACY.md)
- [Evidências públicas](./docs/PUBLIC-EVIDENCE.md)

## Código-fonte

O código-fonte real não está neste repositório. Ele é mantido privado por segurança e organização profissional.

## Contato

- Portfolio: https://www.portfolio.felpamusic.com.br
- GitHub: https://github.com/felpacontato
- Produto: https://www.helena-video.felpamusic.com.br

## Exemplo de código

[Veja um exemplo independente em `examples/job-view.ts`](./examples/job-view.ts). Ele ilustra um conceito técnico do domínio; não é uma cópia do código de produção. O repositório oficial, as integrações e as configurações privadas não são publicados aqui.
