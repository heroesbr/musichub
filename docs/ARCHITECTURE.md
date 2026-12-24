# Arquitetura atual

## Visão geral

MusicHub 0.5.0 é uma aplicação estática: HTML, CSS e JavaScript no cliente, sem servidor de aplicação e sem dependências externas.

- `index.html`: interface, estilos e lógica da aplicação.
- `manifest.webmanifest`: metadados da PWA.
- `sw.js`: cache do app shell para uso offline.
- `assets/icon.svg`: ícone vetorial.
- `.github/workflows/pages.yml`: publicação no GitHub Pages.

## Armazenamento

O navegador mantém os dados em `localStorage`, usando as chaves:

- `mhx_songs`: músicas do Songbook.
- `mhx_sessions`: sessões de prática.
- `mhx_sets`: setlists.
- `mhx_goal`: meta diária.

O app possui uma rotina simples de migração de chaves antigas. A exportação JSON é o mecanismo atual de backup e transferência entre dispositivos.

## Áudio

- Afinador: `getUserMedia`, Web Audio API e análise de frequência.
- Metrônomo: osciladores Web Audio API e temporização no navegador.

O acesso ao microfone exige contexto seguro (HTTPS ou localhost) e permissão do usuário.

## PWA e cache

O service worker pré-armazena o app shell e guarda respostas GET bem-sucedidas. Ao publicar uma versão que altere os arquivos do app shell, atualize o identificador do cache em `sw.js` para forçar a substituição do cache anterior.

## Limites intencionais

Não há API privada do Cifra Club, coleta de credenciais ou raspagem de conteúdo. Links externos abrem os serviços oficiais.
