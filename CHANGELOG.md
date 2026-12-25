# Changelog

## 1.1.0 — AMOLED & Design Refresh

- Redesign visual com fundo AMOLED preto real, superfícies mais limpas e hierarquia de contraste mais clara.
- Azul profundo dedicado aos acordes no leitor de cifras, separado da cor dos demais elementos.
- Ajustes de espaçamento, cartões, botões, navegação inferior e estados de foco para facilitar o uso no celular.
- Importação por texto colado agora também reconhece JSON em array ou objeto, além de cifras em texto simples.
- Cache PWA, pacote Android e metadados de backup atualizados para 1.1.0.


## 1.0.0 — Importação de cifras em lote

- Novo importador local para múltiplos arquivos `.cho`, `.pro`, `.chordpro`, `.txt` e `.json`.
- Conversão básica de cifras com acordes em linhas separadas para ChordPro, preservando as linhas de letra.
- Importação de texto colado e exportação das cifras do Songbook em JSON compatível com o backup do app.
- Duplicatas são ignoradas; músicas existentes sem cifra recebem apenas o campo `chart`, preservando os demais dados.
- O processamento ocorre no aparelho e não envia arquivos para serviços externos.


## 0.9.0 — Leitor ChordPro integrado

- Novo leitor de cifras em tela dedicada, com acordes posicionados sobre a letra.
- Transposição por semitons, capotraste para ajustar as formas, controle de fonte e rolagem automática com velocidade regulável.
- Songbook salva e edita conteúdo ChordPro; botão Cifra disponível na lista e no Modo Palco.
- Importação reconhece `referenceUrl` como link e preserva campos `chart`/`chordpro` quando presentes.
- Leitor local e offline; o usuário adiciona conteúdo próprio, autorizado ou de domínio público.
- APK Android e cache PWA atualizados para 0.9.0.

## 0.8.0 — Importação inteligente & Android assinado

- Importação de backup agora oferece mesclagem com o Songbook existente, sem apagar músicas já cadastradas.
- Duplicatas são reconhecidas por título + artista; IDs das músicas e setlists importados são reconciliados.
- Histórico importado é mesclado sem duplicar sessões iguais.
- GitHub Actions agora suporta APK release assinado com uma chave persistente guardada em GitHub Actions Secrets.
- Sem os secrets de assinatura, o workflow continua gerando APK debug para testes.
- Versionamento do app e cache PWA atualizados para 0.8.0.

## 0.7.0 — Android & Setlist Stage Update

- GitHub Actions now builds an installable Android APK with Capacitor.
- The APK bundles the app locally; no Termux server or browser tab is required.
- Android build declares microphone/audio permissions for the chromatic tuner.
- Android launcher icon is generated from the MusicHub icon.
- Modo Palco now follows a selected setlist, with previous/next navigation in presentation order.
- Setlist songs can be reordered directly in the app.
- Backup JSON and PWA cache now identify version 0.7.0.
- PWA service worker is skipped inside the native Android app.

## 0.6.0 — Songbook & Stage Update

- Songbook agora aceita gênero/estilo e filtra por gênero além de busca e favoritos.
- Novo Modo Palco com seleção de música, tom, afinação, capo, notas pessoais e ajuste de fonte.
- Atalho de palco disponível diretamente em cada música.
- Backup JSON passa a identificar a versão 0.6.0.
- Cache PWA atualizado para invalidar a versão anterior.

## 0.5.0 — Deep Blue Edition

- Primeira edição consolidada do painel musical.
- Guitar Lab: afinador, transpositor, diagramas de acordes, progressões e capotraste.
- Practice Studio: cronômetro, metas, metrônomo, tap tempo e estatísticas.
- Songbook com edição, busca, favoritos, notas e links.
- Setlists, backup/restauração JSON e suporte PWA/offline.
- Documentação inicial e publicação automatizada via GitHub Pages.
