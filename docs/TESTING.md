# Checklist manual de testes

Execute em localhost ou HTTPS.

## Navegação e interface

- [ ] Abre a página inicial sem erros.
- [ ] Navegação inferior troca corretamente as seções.
- [ ] Layout funciona em tela estreita e desktop.
- [ ] Modal de detalhes abre e fecha.

## Guitar Lab

- [ ] Afinador solicita microfone e pode ser iniciado/parado.
- [ ] Presets de afinação atualizam as frequências de referência.
- [ ] Transposição mantém extensões e baixos alternativos.
- [ ] Busca e seleção de diagramas funcionam.
- [ ] Progressões maiores e menores são calculadas.
- [ ] Capotraste calcula a tonalidade resultante.

## Practice Studio

- [ ] Cronômetro inicia, pausa e salva sessão.
- [ ] Metrônomo inicia e para.
- [ ] BPM e subdivisão atualizam a batida.
- [ ] Tap tempo calcula um valor plausível.
- [ ] Meta diária e estatísticas refletem as sessões salvas.

## Songbook e dados

- [ ] Criar, editar, buscar, favoritar e excluir música.
- [ ] Link externo abre em nova aba.
- [ ] Criar, exportar e excluir setlist.
- [ ] Exportar backup JSON.
- [ ] Importar backup de teste restaura músicas, sessões, setlists e meta.
- [ ] Dados persistem após recarregar a página.

## PWA

- [ ] Manifesto é carregado.
- [ ] Service worker instala sem erro.
- [ ] App shell abre offline após primeiro carregamento.
- [ ] Nova versão atualiza o cache após mudança do identificador.
