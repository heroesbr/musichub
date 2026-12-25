/* MusicHub ChordPro reader — local rendering only. */
var readerSongId = null;
var readerShift = 0;
var readerFont = 20;
var readerSpeed = 3;
var readerScrollTimer = null;

function chordProLine(line) {
  var parts = line.split(/(\[[^\]]+\])/g);
  var segments = [];
  var chord = null;
  var lyric = '';
  parts.forEach(function(part) {
    if (/^\[[^\]]+\]$/.test(part)) {
      if (chord !== null || lyric) segments.push({ chord: chord, lyric: lyric });
      chord = part.slice(1, -1).trim();
      lyric = '';
    } else {
      lyric += part;
    }
  });
  if (chord !== null || lyric) segments.push({ chord: chord, lyric: lyric });
  if (!segments.length) return '<div class="reader-line">&nbsp;</div>';
  return '<div class="reader-line">' + segments.map(function(seg) {
    var shapeShift = readerShift - (Number(document.getElementById('readerCapo').value) || 0);
    var label = seg.chord ? esc(transposeToken(seg.chord, shapeShift)) : '&nbsp;';
    return '<span class="chord-unit"><span class="chord-label">' + label +
      '</span><span class="chord-lyric">' + (esc(seg.lyric) || '&nbsp;') +
      '</span></span>';
  }).join('') + '</div>';
}

function renderChartReader() {
  var song = songs().find(function(item) { return item.id === readerSongId; });
  if (!song) return;
  var capo = Number(document.getElementById('readerCapo').value) || 0;
  var baseKey = song.originalKey || song.playKey || '—';
  var shownKey = baseKey;
  if (baseKey !== '—' && noteIndex(baseKey) >= 0) shownKey = preferNote(noteIndex(baseKey) + readerShift);
  document.getElementById('readerKey').textContent = 'Tom ' + shownKey;
  document.getElementById('readerFooterKey').textContent = 'Tom ' + shownKey + ' · Formas com capo ' + capo;
  document.getElementById('readerChart').style.fontSize = readerFont + 'px';

  var raw = String(song.chart || song.chordpro || song.chordPro || '').replace(/\r/g, '');
  var output = [];
  raw.split('\n').forEach(function(line) {
    var trimmed = line.trim();
    if (/^\{(title|artist|key|capo|tempo):\s*.*\}$/i.test(trimmed)) return;
    var section = trimmed.match(/^\{(start_of_verse|start_of_chorus|start_of_bridge|section|comment):?\s*(.*?)\s*\}$/i);
    if (section) {
      var label = section[2] || section[1].replace(/^start_of_/, '').replace(/_/g, ' ');
      output.push('<div class="reader-section">' + esc(label.toUpperCase()) + '</div>');
      return;
    }
    if (/^\{(end_of_verse|end_of_chorus|end_of_bridge|end_of_section)\}$/i.test(trimmed)) return;
    output.push(chordProLine(line));
  });
  document.getElementById('readerChart').innerHTML = output.join('') ||
    '<div class="reader-empty">Sem conteúdo ChordPro nesta música.</div>';
}

function openChartReader(id) {
  var song = songs().find(function(item) { return item.id === id; });
  if (!song) return;
  readerSongId = id;
  readerShift = 0;
  readerFont = 20;
  document.getElementById('readerTitle').textContent = song.title;
  document.getElementById('readerArtist').textContent = song.artist || '';
  document.getElementById('readerCapo').value = String(Math.max(0, Math.min(12, Number(song.capo) || 0)));
  document.getElementById('readerSpeed').value = String(readerSpeed);
  document.getElementById('readerSpeedLabel').textContent = String(readerSpeed);
  document.getElementById('chartReader').classList.add('show');
  document.body.style.overflow = 'hidden';
  renderChartReader();
  readerTop();
  if (!song.chart && !song.chordpro && !song.chordPro) {
    document.getElementById('readerChart').innerHTML =
      '<div class="reader-empty"><strong>Esta música ainda não tem cifra.</strong>' +
      '<p>O catálogo importado contém dados e links de referência. Para usar o leitor interno, adicione a cifra em ChordPro no cadastro da música.</p>' +
      '<button class="primary" onclick="closeChartReader();editSong(' + id + ')">Editar e adicionar cifra</button></div>';
  }
}

function closeChartReader() {
  stopReaderScroll();
  document.getElementById('chartReader').classList.remove('show');
  document.body.style.overflow = '';
}

function changeReaderShift(delta) {
  readerShift = Math.max(-11, Math.min(11, readerShift + delta));
  renderChartReader();
}

function changeReaderFont(delta) {
  readerFont = Math.max(14, Math.min(34, readerFont + delta));
  document.getElementById('readerChart').style.fontSize = readerFont + 'px';
}

function setReaderSpeed(value) {
  readerSpeed = Number(value) || 1;
  document.getElementById('readerSpeedLabel').textContent = String(readerSpeed);
}

function readerTop() {
  document.getElementById('readerScroll').scrollTop = 0;
}

function toggleReaderScroll() {
  if (readerScrollTimer) {
    stopReaderScroll();
    return;
  }
  readerScrollTimer = setInterval(function() {
    var area = document.getElementById('readerScroll');
    area.scrollTop += readerSpeed * 0.45;
    if (area.scrollTop + area.clientHeight >= area.scrollHeight - 1) stopReaderScroll();
  }, 50);
  document.getElementById('readerScrollButton').textContent = 'Ⅱ Pausar';
}

function stopReaderScroll() {
  if (readerScrollTimer) {
    clearInterval(readerScrollTimer);
    readerScrollTimer = null;
  }
  var button = document.getElementById('readerScrollButton');
  if (button) button.textContent = '▶ Rolagem';
}

function openStageChart() {
  var select = document.getElementById('stageSong');
  if (select && select.value) openChartReader(Number(select.value));
}
