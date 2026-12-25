# Prompt para o Venice — catálogo MusicHub de 500 músicas

Prepare um arquivo chamado \`musichub-500-chordpro.json\` para o MusicHub 0.9.0 usando como entrada o JSON de catálogo das 500 músicas que vou fornecer.

## Preservação do catálogo
- Mantenha exatamente as mesmas 500 músicas, títulos, artistas, gêneros e links de referência do arquivo original.
- Preserve os IDs originais quando possível.
- Não invente, corrija por suposição ou substitua URLs. Se houver link em \`referenceUrl\`, mantenha-o e também preencha \`url\` com o mesmo endereço para compatibilidade.
- Não crie duplicatas por combinação de título + artista.

## Conteúdo de letra e cifra
O MusicHub tem um leitor interno que interpreta o campo \`chart\` no formato ChordPro.

- Só preencha \`chart\` com conteúdo original, fornecido por mim, em domínio público ou coberto por licença/autorização verificável que permita armazenar e usar a letra e a cifra no app.
- Não copie, extraia, raspe, reconstrua ou parafraseie letras, cifras ou tablaturas protegidas do Cifra Club ou de qualquer outro site sem autorização/licença explícita.
- Não contorne paywalls, proteções técnicas, limites de acesso ou termos de uso.
- Não invente letras, acordes, licenças ou permissões.
- Se não houver autorização clara, deixe \`chart\` como string vazia e preserve o link de referência original.
- Quando houver autorização, registre a URL da fonte em \`chartSource\` e a licença/termo aplicável em \`chartLicense\`.

## Sintaxe ChordPro
Use acordes entre colchetes imediatamente antes da palavra/sílaba em que mudam. Exemplo de estrutura (apenas ilustrativo, não é letra de música existente):

\`\`\`
{title: Título}
{artist: Artista}
{key: C}
{start_of_verse}
[C]Texto original autorizado [G]continua
[Am]Próxima linha [F]continua
{end_of_verse}
{start_of_chorus}
[F]Refrão autorizado [C]...
{end_of_chorus}
\`\`\`

Preserve as quebras de linha e identifique seções com diretivas ChordPro. Não inclua comentários ou explicações dentro do campo \`chart\`.

## Estrutura do arquivo
Entregue um backup JSON válido neste formato:

\`\`\`json
{
  "app": "MusicHub",
  "version": "0.9.0",
  "songs": [
    {
      "id": 1,
      "title": "Título original",
      "artist": "Artista original",
      "genre": "Gênero existente",
      "originalKey": "",
      "playKey": "",
      "tuning": "",
      "capo": 0,
      "url": "URL original preservada",
      "referenceUrl": "URL original preservada",
      "notes": "",
      "chart": "",
      "chartSource": "",
      "chartLicense": "",
      "favorite": false
    }
  ],
  "sessions": [],
  "sets": [],
  "goal": 30
}
\`\`\`

## Validação obrigatória
1. Confirmar exatamente 500 músicas.
2. Comparar título, artista e URL com o arquivo original, garantindo que nenhuma referência foi perdida ou trocada.
3. Validar que não há duplicatas por título + artista.
4. Validar o JSON em UTF-8.
5. Garantir que cada campo \`chart\` preenchido esteja em ChordPro e tenha fonte/licença verificável; os demais devem ficar vazios.
6. Informar no relatório quantas músicas têm cifra autorizada incluída e quantas permanecem apenas com link.
7. Não declarar que conteúdo está autorizado sem evidência.

Entregue o JSON final e um relatório curto de validação.