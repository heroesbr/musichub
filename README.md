# MusicHub

**Versão:** 0.6.0 — Deep Blue Edition  
**Tipo:** PWA estático, local-first, sem dependências externas.

MusicHub é um painel musical pessoal para Android e desktop, com ferramentas para violão, prática e organização de repertório.

## Recursos

- Afinador cromático pelo microfone, com presets de afinação.
- Transpositor de cifras, acordes com baixo alternativo, diagramas, progressões diatônicas e calculadora de capotraste.
- Practice Studio com cronômetro, metas, metrônomo, compassos, subdivisões e tap tempo.
- Estatísticas de prática e histórico de sessões.
- Songbook com busca, favoritos, tom original, tom de execução, afinação, gênero/estilo, links e anotações próprias.
- Filtro por gênero e favoritos.
- Modo palco com leitura simplificada, metadados da música e ajuste de tamanho das anotações.
- Setlists e exportação.
- Backup e restauração em JSON.
- PWA instalável com cache offline.

## Executar no Android com Termux

```bash
pkg update
pkg install python -y
cd ~/MusicHub
python -m http.server 8080
```

Abra `http://localhost:8080` no Chrome. Permita o microfone para usar o afinador.

## Instalar como aplicativo

No Chrome Android, abra o menu e escolha **Instalar app** ou **Adicionar à tela inicial**.

## Publicar no GitHub

1. Abra **Settings → Pages**.
2. Em **Build and deployment**, escolha **GitHub Actions**.
3. O workflow em `.github/workflows/pages.yml` publica a branch `main` a cada push.

O endereço esperado é `https://heroesbr.github.io/musichub/`.

## Cifra Club e Academy

O MusicHub pode reunir atalhos e referências para os serviços oficiais, além de manter no Songbook os metadados da música, suas anotações próprias e o link de origem.

Este projeto não copia em massa letras, cifras, tablaturas, videoaulas ou conteúdo PRO/Academy. Uma integração profunda depende de API/documentação ou autorização da Studio Sol e deve respeitar os termos e direitos aplicáveis.

## Dados e privacidade

Songbook, setlists, metas e histórico ficam no `localStorage` do navegador. Limpar os dados do site pode apagar o conteúdo; exporte backups regularmente. Não há telemetria, conta ou backend nesta versão.

**Importante:** não publique backups JSON pessoais no repositório.

## APK

Esta versão é uma PWA instalável pelo Chrome, não um APK nativo. O empacotamento Android poderá ser feito numa etapa futura, com testes e assinatura próprios.
