# MusicHub

**Versão:** 0.7.0 — Deep Blue Edition  
**Tipo:** PWA + aplicativo Android (Capacitor), local-first.

MusicHub é uma estação musical pessoal para estudar, organizar repertório e acompanhar a prática. A versão Android é empacotada dentro de um APK e não precisa de Termux, servidor local ou aba do navegador.

## Recursos

- Afinador cromático pelo microfone, com presets de afinação.
- Transpositor de cifras, acordes com baixo alternativo, diagramas, progressões diatônicas e calculadora de capotraste.
- Practice Studio com cronômetro, metas, metrônomo, compassos, subdivisões e tap tempo.
- Estatísticas de prática e histórico de sessões.
- Songbook com busca, favoritos, tom original, tom de execução, afinação, gênero/estilo, links e anotações próprias.
- Filtro por gênero e favoritos.
- Modo palco com leitura simplificada, metadados, ajuste de fonte e navegação na ordem de uma setlist.
- Setlists com reordenação de músicas e abertura direta no Modo Palco.
- Backup e restauração em JSON.
- PWA com cache offline e APK Android com arquivos incluídos no aplicativo.

## Instalar o APK Android

1. Abra a aba **Actions** do repositório.
2. Entre na execução mais recente de **Build MusicHub Android APK**.
3. Na seção **Artifacts**, baixe **MusicHub-0.7.0-debug-apk**.
4. Extraia o ZIP e instale app-debug.apk no Android.

O APK atual é de desenvolvimento (debug), para instalação direta e testes. A assinatura estável para atualizações futuras sem reinstalar será configurada separadamente; antes de trocar uma instalação debug por outra, exporte um backup do MusicHub.

## Gerar o APK

O workflow em .github/workflows/android.yml instala Node, Java e Android SDK, prepara os arquivos locais, gera o projeto Capacitor e compila app-debug.apk. Ele roda em pushes relevantes na main e também pode ser iniciado manualmente pela aba Actions.

Dependências e configuração:
- Capacitor 8
- Android SDK 36
- Java 21
- npm install
- npm run android:prepare
- npx cap add android
- npm run android:configure
- npx cap sync android
- cd android && ./gradlew assembleDebug

## Executar a versão web

Abra o site publicado pelo GitHub Pages ou sirva os arquivos localmente:

```bash
pkg update
pkg install python -y
cd ~/MusicHub
python -m http.server 8080
```

Depois, abra http://localhost:8080 no Chrome. O servidor local só é necessário para esse modo manual; não é necessário no APK.

## Publicar no GitHub Pages

1. Abra **Settings → Pages**.
2. Em **Build and deployment**, escolha **GitHub Actions**.
3. O workflow em .github/workflows/pages.yml publica a branch main a cada push.

O endereço esperado é https://heroesbr.github.io/musichub/.

## Cifra Club e Academy

O MusicHub pode reunir atalhos e referências para os serviços oficiais, além de manter no Songbook os metadados da música, suas anotações próprias e o link de origem.

Este projeto não copia em massa letras, cifras, tablaturas, videoaulas ou conteúdo PRO/Academy. Uma integração profunda depende de API/documentação ou autorização da Studio Sol e deve respeitar os termos e direitos aplicáveis.

## Dados e privacidade

Songbook, setlists, metas e histórico ficam no armazenamento local do aplicativo/navegador. Não há conta, telemetria ou backend. A versão web e o APK têm armazenamentos separados; use **Exportar backup** na versão antiga e **Importar backup** na nova para transferir seus dados.

Limpar os dados do app/site ou desinstalar o APK pode apagar os dados locais. Exporte backups regularmente e não publique arquivos JSON pessoais no repositório.

## Desenvolvimento

Execute `node scripts/check-app.mjs` para validar a estrutura, IDs, sintaxe JavaScript, metadados PWA e configuração Android.

O projeto não redistribui letras, cifras, tablaturas ou aulas protegidas de terceiros.
