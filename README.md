# MusicHub

**Versão atual:** 0.5.0 — Deep Blue Edition  
**Formato:** Progressive Web App (PWA), estático e local-first.

MusicHub é uma estação musical pessoal para Android e desktop. Reúne ferramentas de violão, prática e organização de repertório em uma interface mobile-first.

## O que já existe

- Afinador cromático pelo microfone (Web Audio API).
- Transpositor de cifras, incluindo acordes com baixo alternativo.
- Biblioteca de diagramas de acordes.
- Gerador de progressões diatônicas em tonalidades maiores e menores.
- Calculadora de capotraste.
- Practice Studio com cronômetro, metas, metrônomo, compassos, subdivisões e tap tempo.
- Estatísticas e histórico de prática.
- Songbook com busca, edição, favoritos, anotações e links de referência.
- Setlists e exportação de listas.
- Exportação e restauração de backup JSON.
- PWA instalável e cache offline.

## Executar localmente

É necessário servir os arquivos por HTTP para que o afinador e o service worker funcionem corretamente.

### Android (Termux)

```bash
pkg update
pkg install python -y
cd ~/MusicHub
python -m http.server 8080
```

Abra `http://localhost:8080` no Chrome e permita o acesso ao microfone quando usar o afinador.

### Desktop

Com Python instalado:

```bash
python -m http.server 8080
```

Depois, abra `http://localhost:8080` no navegador.

## Instalar como aplicativo

No Chrome para Android ou desktop compatível, abra o menu e escolha **Instalar app** ou **Adicionar à tela inicial**.

## Publicação

O workflow `.github/workflows/pages.yml` publica o conteúdo da branch `main` no GitHub Pages.

1. No repositório, abra **Settings → Pages**.
2. Em **Build and deployment**, selecione **GitHub Actions**.
3. Faça push na branch `main` ou execute manualmente o workflow.

O endereço esperado é `https://heroesbr.github.io/musichub/`.

## Cifra Club e direitos autorais

O MusicHub pode guardar metadados, anotações criadas pelo usuário e links para páginas oficiais. Ele não deve copiar ou redistribuir em massa letras, cifras, tablaturas, gravações, videoaulas ou conteúdo PRO/Academy. Uma integração mais profunda depende de API/documentação ou autorização da Studio Sol e deve respeitar os termos e direitos aplicáveis.

## Dados e privacidade

Songbook, setlists, metas e histórico ficam no `localStorage` do navegador. Não existe conta, sincronização em nuvem, telemetria ou backend nesta versão. Limpar os dados do site pode apagar essas informações; exporte backups regularmente.

**Não faça commit de backups JSON pessoais** nem de tokens, senhas, cookies ou outros dados privados.

## Limitações conhecidas

- Esta versão é uma PWA, não um APK nativo.
- O Songbook não sincroniza automaticamente entre dispositivos.
- O afinador depende da permissão e da qualidade do microfone.
- A afinação personalizada ainda não está implementada; os presets disponíveis são referências prontas.
