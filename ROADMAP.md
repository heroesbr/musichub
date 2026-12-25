# Roadmap

## 0.9.0 — entregue

- [x] Leitor ChordPro interno com letra e acordes alinhados.
- [x] Transposição, capotraste, fonte ajustável e rolagem automática.
- [x] Integração com Songbook e Modo Palco.
- [x] Importação reconhece links `referenceUrl` e preserva conteúdo ChordPro.


Este roadmap é uma direção de trabalho, não uma promessa de prazo.

## 0.8.0 — entregue

- [x] Importar catálogo/backup mesclando com o Songbook existente.
- [x] Evitar duplicatas por título + artista durante a mesclagem.
- [x] Preservar e reconciliar setlists e histórico ao mesclar.
- [x] Workflow Android com opção de APK release assinado via GitHub Actions Secrets.
- [x] Continuar gerando APK debug quando a chave persistente ainda não estiver configurada.

## 0.7.0 — entregue

- [x] APK Android gerado automaticamente pelo GitHub Actions com Capacitor.
- [x] Aplicativo Android empacota os arquivos localmente e abre sem servidor Termux.
- [x] Permissões nativas de microfone para o afinador.
- [x] Modo palco integrado à ordem de uma setlist, com próxima/anterior.
- [x] Reordenação de músicas dentro de setlists.
- [x] Backup e restauração mantidos nas versões web e Android.

## Próximas melhorias — 0.10.x

- [ ] Catálogo de repertório com metadados e links para fontes oficiais, sem copiar conteúdo protegido.
- [ ] Testes automatizados para transposição, progressões, capotraste e importação/mesclagem de backup.
- [ ] Revisão do afinador: estabilidade de leitura, ruído e presets.
- [ ] Editor de afinação personalizada com validação de frequências.
- [ ] Melhorias de acessibilidade, navegação por teclado e estados vazios.
- [ ] Revisar exportação de backup e compartilhamento de arquivos no Android.

## Depois

- [ ] Sincronização opcional, somente após definir backend, autenticação e modelo de privacidade.
- [ ] Integrações oficiais, somente com APIs ou autorização dos provedores.

## Princípios

- Local-first por padrão.
- Sem coleta desnecessária de dados.
- Sem copiar ou redistribuir conteúdo protegido de terceiros.
- Compatibilidade com Android e desktop.
- Mudanças pequenas, testáveis e documentadas.
