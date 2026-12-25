# MusicHub

**Versão:** 1.0.0 — Deep Blue Edition  
**Tipo:** PWA + aplicativo Android (Capacitor), local-first.

MusicHub é uma estação musical pessoal para estudar, organizar repertório e acompanhar a prática. A versão Android é empacotada dentro de um APK e não precisa de Termux, servidor local ou aba do navegador.

## Recursos

- Afinador cromático pelo microfone, com presets de afinação.
- Transpositor de cifras, acordes com baixo alternativo, diagramas, progressões diatônicas e calculadora de capotraste.
- Practice Studio com cronômetro, metas, metrônomo, compassos, subdivisões e tap tempo.
- Estatísticas de prática e histórico de sessões.
- Songbook com busca, favoritos, tom original, tom de execução, afinação, gênero/estilo, links, anotações e cifras em ChordPro.
- Leitor de cifras integrado com acordes sobre a letra, transposição, capotraste, ajuste de fonte e rolagem automática.
- Importador local em lote para arquivos ChordPro, TXT com acordes em linhas separadas e JSON; também aceita texto colado.
- Exportação das cifras do Songbook em JSON compatível com a restauração do MusicHub.
- Importador de cifras em lote: arquivos ChordPro, TXT com acordes em linhas separadas e JSON; também aceita texto colado.
- Exportação de cifras do Songbook em JSON compatível com a restauração do MusicHub.
- Abertura de cifras pelo Songbook e pelo Modo Palco.
- Filtro por gênero e favoritos.
- Modo palco com leitura simplificada, metadados, ajuste de fonte e navegação na ordem de uma setlist.
- Setlists com reordenação de músicas e abertura direta no Modo Palco.
- Backup e restauração em JSON, com opção de mesclar catálogos sem apagar teu Songbook.
- PWA com cache offline e APK Android com arquivos incluídos no aplicativo.

## Cifras no leitor integrado

O leitor usa o formato ChordPro. No cadastro de uma música, preencha **Letra e cifra (ChordPro)** ou use o importador em lote do Songbook. ou use o importador em lote do Songbook. usando acordes entre colchetes antes das palavras, por exemplo `[C]Trecho da letra [G]continua`. Diretivas como `{title: ...}` e `{start_of_chorus}` são aceitas. O importador processa os arquivos localmente, sem enviá-los a um servidor. Ele aceita arquivos que tu já possua e tenha direito de usar; não baixa nem copia cifras de sites. Catálogos com metadados e links continuam funcionando; sem o campo `chart`, a música aparece sem cifra interna.

## Instalar o APK Android

1. Abra a aba **Actions** do repositório.
2. Entre na execução mais recente de **Build MusicHub Android APK**.
3. Na seção **Artifacts**, baixe **MusicHub-1.0.0-debug-apk**.
4. Extraia o ZIP e instale app-debug.apk no Android.

Sem a chave persistente configurada, o workflow gera um APK debug para testes. Com os quatro secrets de assinatura configurados, gera um APK release assinado, que permite instalar atualizações futuras com a mesma chave. Ao migrar do APK debug 0.7.0 para o primeiro release assinado, será necessário desinstalar o debug; exporte um backup antes, pois os dados locais podem ser apagados.

## Gerar o APK

O workflow em `.github/workflows/android.yml` instala Node, Java e Android SDK, prepara os arquivos locais, gera o projeto Capacitor e compila o APK. Ele roda em pushes relevantes na `main` e também pode ser iniciado manualmente pela aba Actions.

### Configurar assinatura permanente (uma única vez)

Gere uma chave de assinatura em um computador confiável e guarde uma cópia segura offline. Não envie o arquivo da chave ao repositório nem compartilhe suas senhas:

```bash
keytool -genkeypair -v -keystore musichub-upload.jks -alias musichub -keyalg RSA -keysize 2048 -validity 10000
```

No PowerShell, copie a chave codificada em Base64:

```powershell
[Convert]::ToBase64String([IO.File]::ReadAllBytes("$PWD\\musichub-upload.jks")) | Set-Clipboard
```

No GitHub, abra **Settings → Secrets and variables → Actions → New repository secret** e crie estes quatro secrets:

- `ANDROID_KEYSTORE_BASE64`: conteúdo Base64 copiado.
- `ANDROID_KEYSTORE_PASSWORD`: senha do arquivo `.jks`.
- `ANDROID_KEY_ALIAS`: `musichub` (ou o alias escolhido ao gerar a chave).
- `ANDROID_KEY_PASSWORD`: senha da chave.

O workflow usa os secrets diretamente no ambiente de build e não grava a chave no repositório. Se os quatro estiverem presentes, compila `assembleRelease`; se não, compila `assembleDebug`. **Faça backup da chave e das senhas:** perder a chave impede assinar atualizações compatíveis com a instalação existente.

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

Songbook, setlists, metas e histórico ficam no armazenamento local do aplicativo/navegador. Não há conta, telemetria ou backend. A versão web e o APK têm armazenamentos separados; use **Exportar backup** na versão antiga e **Importar backup** na nova para transferir seus dados. Ao importar com músicas já cadastradas, confirme a mesclagem para adicionar as novas sem apagar as existentes; duplicatas são identificadas por título + artista.

Limpar os dados do app/site ou desinstalar o APK pode apagar os dados locais. Exporte backups regularmente e não publique arquivos JSON pessoais no repositório.

## Desenvolvimento

Execute `node scripts/check-app.mjs` para validar a estrutura, IDs, sintaxe JavaScript, metadados PWA e configuração Android.

O projeto não redistribui letras, cifras, tablaturas ou aulas protegidas de terceiros.
