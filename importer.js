/* MusicHub 1.0 — local batch chart importer. */
function chartImportStatus(message) {
  var node = document.getElementById('chartImportStatus');
  if (node) node.textContent = message;
}
function chartNorm(value) {
  return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLocaleLowerCase('pt-BR');
}
function isChordToken(token) {
  return /^(?:[A-G](?:#|b)?)(?:m|min|maj|dim|aug|sus|add|M|mM|°|ø|\+|-)?(?:\d{0,2})?(?:maj7|m7|M7|7M|sus2|sus4|add9|add11|add13|dim7|m7b5)?(?:\([^)]*\))?(?:\/[A-G](?:#|b)?)?$/.test(token);
}
function chordLineTokens(line) {
  var matches = [...line.matchAll(/\S+/g)];
  if (!matches.length || matches.length > 14) return null;
  var tokens = matches.map(function(m) { return { chord: m[0], index: m.index }; });
  return tokens.every(function(t) { return isChordToken(t.chord); }) ? tokens : null;
}
function attachChordLine(chords, lyric) {
  if (!lyric.trim()) return chords.map(function(x) { return '[' + x.chord + ']'; }).join(' ');
  var result = lyric;
  chords.slice().sort(function(a,b) { return b.index - a.index; }).forEach(function(item) {
    var at = Math.min(item.index, result.length);
    result = result.slice(0, at) + '[' + item.chord + ']' + result.slice(at);
  });
  return result;
}
function convertChordRowsToPro(source) {
  var lines = String(source || '').replace(/\r/g, '').split('\n');
  var output = [], pending = null;
  lines.forEach(function(line) {
    var trimmed = line.trim();
    if (/^\{(?:title|artist|key|capo|tempo|comment|section|start_of_|end_of_)/i.test(trimmed) ||
        /^\[[^\]]+\]$/.test(trimmed)) {
      if (pending) { output.push(attachChordLine(pending, '')); pending = null; }
      output.push(line);
      return;
    }
    var tokens = chordLineTokens(line);
    var alreadyPro = /\[[A-G](?:#|b)?[^\]]*\]/.test(line);
    if (tokens && !alreadyPro) {
      if (pending) output.push(attachChordLine(pending, ''));
      pending = tokens;
      return;
    }
    if (pending) {
      output.push(attachChordLine(pending, line));
      pending = null;
    } else {
      output.push(line);
    }
  });
  if (pending) output.push(attachChordLine(pending, ''));
  return output.join('\n').trim();
}
function parsePlainChart(text, fallbackTitle) {
  var lines = String(text || '').replace(/\r/g, '').split('\n');
  var meta = { title: fallbackTitle || '', artist: '', key: '', capo: 0 };
  var kept = [];
  lines.forEach(function(line) {
    var match = line.trim().match(/^\{?(title|song|artist|by|key|tom|capo)\s*:\s*(.*?)\}?$/i);
    if (match) {
      var field = match[1].toLowerCase();
      if (field === 'title' || field === 'song') meta.title = match[2].trim() || meta.title;
      if (field === 'artist' || field === 'by') meta.artist = match[2].trim();
      if (field === 'key' || field === 'tom') meta.key = match[2].trim();
      if (field === 'capo') meta.capo = Math.max(0, Math.min(12, Number(match[2]) || 0));
      return;
    }
    kept.push(line);
  });
  var body = kept.join('\n').trim();
  var hasPro = /\[[A-G](?:#|b)?[^\]]*\]/.test(body) || /\{(?:title|artist|key|start_of_|comment)/i.test(body);
  if (!hasPro) body = convertChordRowsToPro(body);
  if (meta.title && !/^\{title:/im.test(body)) body = '{title: ' + meta.title + '}\n' + body;
  if (meta.artist && !/^\{artist:/im.test(body)) body = '{artist: ' + meta.artist + '}\n' + body;
  if (meta.key && !/^\{key:/im.test(body)) body = '{key: ' + meta.key + '}\n' + body;
  if (meta.capo && !/^\{capo:/im.test(body)) body = '{capo: ' + meta.capo + '}\n' + body;
  return { title: meta.title, artist: meta.artist, originalKey: meta.key, capo: meta.capo, chart: body };
}
function parseChartPayload(payload, filename) {
  var fallback = String(filename || 'Música').replace(/\.[^.]+$/, '');
  if (Array.isArray(payload)) return payload.map(function(item) { return normalizeChartSong(item, fallback); }).filter(Boolean);
  if (payload && Array.isArray(payload.songs)) return payload.songs.map(function(item) { return normalizeChartSong(item, fallback); }).filter(Boolean);
  if (payload && typeof payload === 'object') {
    var one = normalizeChartSong(payload, fallback);
    return one ? [one] : [];
  }
  return [];
}
function normalizeChartSong(item, fallback) {
  if (!item || typeof item !== 'object') return null;
  var raw = item.chart || item.chordpro || item.chordPro || item.lyrics || item.content || '';
  var title = item.title || item.name || item.song || fallback;
  if (!raw) return null;
  var parsed = parsePlainChart(raw, title);
  return {
    title: parsed.title || title,
    artist: item.artist || parsed.artist || '',
    originalKey: item.originalKey || item.key || parsed.originalKey || '',
    playKey: item.playKey || '',
    tuning: item.tuning || '',
    capo: Number(item.capo ?? parsed.capo) || 0,
    url: item.url || item.referenceUrl || item.sourceUrl || '',
    notes: item.notes || '',
    genre: item.genre || '',
    favorite: !!item.favorite,
    chart: parsed.chart
  };
}
async function readChartFile(file) {
  var text = await file.text();
  var ext = (file.name.split('.').pop() || '').toLowerCase();
  if (ext === 'json' || file.type === 'application/json') {
    return parseChartPayload(JSON.parse(text), file.name);
  }
  var parsed = parsePlainChart(text, file.name.replace(/\.[^.]+$/, ''));
  return parsed.chart.trim() ? [normalizeChartSong(parsed, file.name)] : [];
}
function commitImportedCharts(incoming) {
  if (!incoming.length) {
    chartImportStatus('Nenhuma cifra válida foi encontrada. Confere se os arquivos têm título e conteúdo.');
    return { added: 0, updated: 0, skipped: 0 };
  }
  var current = songs().slice();
  var added = 0, updated = 0, skipped = 0;
  incoming.forEach(function(song) {
    if (!song.title || !song.chart) { skipped++; return; }
    var key = chartNorm(song.title) + '::' + chartNorm(song.artist);
    var existing = current.find(function(item) {
      return chartNorm(item.title) + '::' + chartNorm(item.artist) === key;
    });
    if (existing) {
      if (!existing.chart) {
        existing.chart = song.chart;
        if (!existing.originalKey && song.originalKey) existing.originalKey = song.originalKey;
        if (!existing.capo && song.capo) existing.capo = song.capo;
        updated++;
      } else skipped++;
      return;
    }
    current.unshift(Object.assign({
      id: Date.now() + added + updated,
      title: song.title,
      artist: song.artist || '',
      originalKey: song.originalKey || '',
      playKey: song.playKey || '',
      tuning: song.tuning || '',
      capo: song.capo || 0,
      url: song.url || '',
      notes: song.notes || '',
      genre: song.genre || '',
      favorite: !!song.favorite,
      chart: song.chart
    }));
    added++;
  });
  write(STORE.songs, current);
  renderSongs();
  refreshDashboard();
  if (typeof fillStage === 'function') fillStage();
  var result = { added: added, updated: updated, skipped: skipped };
  chartImportStatus('Importação concluída: ' + added + ' novas, ' + updated + ' cifras adicionadas a músicas existentes, ' + skipped + ' ignoradas (duplicadas ou inválidas).');
  toast('Cifras importadas para o Songbook.');
  return result;
}
async function importChordFiles() {
  var input = document.getElementById('importChartFiles');
  var files = Array.from(input && input.files || []);
  if (!files.length) return toast('Seleciona um ou mais arquivos primeiro.');
  var incoming = [], errors = [];
  for (var file of files) {
    try { incoming.push.apply(incoming, await readChartFile(file)); }
    catch (error) { errors.push(file.name); }
  }
  var result = commitImportedCharts(incoming);
  if (errors.length) chartImportStatus((document.getElementById('chartImportStatus').textContent || '') + ' Falharam: ' + errors.join(', ') + '.');
  input.value = '';
  return result;
}
function importPastedChart() {
  var field = document.getElementById('chartImportText');
  var text = String(field && field.value || '').trim();
  if (!text) return toast('Cola o conteúdo da cifra ou o JSON no campo primeiro.');
  var incoming = [];
  try {
    if (text.charAt(0) === '[' || (text.charAt(0) === '{' && /^\\{\\s*["']/.test(text))) {
      incoming = parseChartPayload(JSON.parse(text), 'Texto colado');
    }
  } catch (error) {
    chartImportStatus('O texto parece JSON, mas está inválido. Confere as aspas, vírgulas e colchetes.');
    return toast('JSON inválido. O texto não foi importado.');
  }
  if (!incoming.length) {
    var parsed = parsePlainChart(text, 'Música importada');
    if (parsed.chart.trim()) incoming = [Object.assign(parsed, {
      title: parsed.title || 'Música importada',
      artist: parsed.artist || ''
    })];
  }
  if (!incoming.length) {
    chartImportStatus('Não encontrei uma cifra ou uma lista JSON válida no texto colado.');
    return toast('Nenhuma cifra válida encontrada.');
  }
  var result = commitImportedCharts(incoming);
  if (field) field.value = '';
  return result;
}
function exportSongbookCharts() {
  var chartSongs = songs().filter(function(song) { return String(song.chart || song.chordpro || song.chordPro || '').trim(); });
  if (!chartSongs.length) return toast('Ainda não há cifras no Songbook para exportar.');
  var data = { app: 'MusicHub', version: '1.0.0', exportedAt: new Date().toISOString(), songs: chartSongs, sessions: [], sets: [], goal: 30 };
  var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  var url = URL.createObjectURL(blob), link = document.createElement('a');
  link.href = url; link.download = 'musichub-cifras-' + new Date().toISOString().slice(0,10) + '.json';
  link.click(); setTimeout(function() { URL.revokeObjectURL(url); }, 1000);
  toast('JSON das cifras exportado.');
}
