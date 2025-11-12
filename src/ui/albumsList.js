import dbSvc from '../services/db.js';

function albumHtml(album) {
  const cover = album.thumbnail || '';
  return `
    <div class="album" data-id="${album.id}">
      <div class="cover">${cover ? `<img src="${cover}" alt="cover" />` : '<div class="placeholder">No cover</div>'}</div>
      <div class="meta"><div class="title">${album.title}</div><div class="count">${album.photo_count} photos</div></div>
    </div>
  `;
}

async function render(container) {
  const db = await dbSvc.init();
  // Query albums with cover thumbnail
  const rows = dbSvc.all(`SELECT a.id, a.title, a.photo_count, p.thumbnail FROM albums a LEFT JOIN photos p ON a.cover_photo_id = p.id ORDER BY a.position ASC`);
  if (!rows || rows.length === 0) {
    container.innerHTML = `<div class="albums-container"><p class="muted">No albums yet. Use the indexer to add photos (prototype).</p></div>`;
    return;
  }
  const html = rows.map(albumHtml).join('\n');
  container.innerHTML = `<div class="albums-container">${html}</div>`;
}

export default { render };
