# Catálogos do MusicHub

O Songbook aceita arquivos de backup JSON com metadados de músicas. Para adicionar um catálogo sem apagar o repertório que já existe, use **Mais → Importar backup** e escolha **M** para mesclar.

## Formato mínimo

```json
{
  "app": "MusicHub",
  "version": "0.8.0",
  "songs": [
    {
      "id": 1,
      "title": "Nome da música",
      "artist": "Artista",
      "genre": "Rock",
      "originalKey": "",
      "playKey": "",
      "tuning": "",
      "capo": 0,
      "url": "https://endereco-oficial-da-referencia",
      "notes": "",
      "favorite": false
    }
  ],
  "sessions": [],
  "sets": [],
  "goal": 30
}
```

## Regras para catálogos distribuídos no repositório

- Incluir apenas título, artista, gênero e links para referências oficiais.
- Não incluir letras, cifras, tablaturas, capturas de tela ou transcrições de conteúdo de terceiros sem autorização/licença.
- Usar URLs de páginas oficiais verificadas; não inventar endereços.
- O importador mescla por título + artista, preserva as músicas atuais e reconcilia IDs de setlists.
- Anotações pessoais e conteúdo autoral podem ser adicionados pelo próprio usuário.

Este formato permite preparar repertórios grandes sem transformar o repositório em uma cópia não autorizada de bibliotecas de cifras.
