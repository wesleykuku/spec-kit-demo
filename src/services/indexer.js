import dbSvc from './db.js';

function _id(prefix = '') {
  return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2,8);
}

async function generateThumbnail(file, maxWidth = 300) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxWidth / img.width);
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.75);
      resolve({ dataUrl, width: canvas.width, height: canvas.height });
    };
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
}

async function indexFiles(fileList) {
  const db = await dbSvc.init();
  for (const file of Array.from(fileList)) {
    try {
      const photoId = _id('p_');
      const created = new Date(file.lastModified || Date.now()).toISOString();
      const thumb = await generateThumbnail(file, 300);

      const insertPhoto = `INSERT INTO photos (id, file_name, created_at, thumbnail, width, height, size_bytes)
        VALUES ('${photoId}', '${file.name.replace("'","''")}', '${created}', '${thumb.dataUrl.replace("'","''")}', ${thumb.width}, ${thumb.height}, ${file.size});`;
      db.exec(insertPhoto);

      // Determine album date_group (YYYY-MM)
      const d = new Date(created);
      const date_group = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;

      // Find or create album
      const existing = db.prepare("SELECT id FROM albums WHERE date_group = ?");
      existing.bind([date_group]);
      let albumId = null;
      if (existing.step()) {
        albumId = existing.getAsObject().id;
      } else {
        albumId = _id('a_');
        const title = d.toLocaleString(undefined, { month: 'short', year: 'numeric' });
        db.exec(`INSERT INTO albums (id, title, date_group, cover_photo_id, photo_count, position) VALUES ('${albumId}', '${title.replace("'","''")}', '${date_group}', '${photoId}', 0, 0);`);
      }
      existing.free();

      // Add join
      const apId = _id('ap_');
      db.exec(`INSERT INTO album_photo (id, album_id, photo_id, position) VALUES ('${apId}', '${albumId}', '${photoId}', 0);`);

      // Update counts and cover
      db.exec(`UPDATE albums SET photo_count = (SELECT COUNT(*) FROM album_photo WHERE album_id = '${albumId}'), cover_photo_id = (SELECT photo_id FROM album_photo WHERE album_id = '${albumId}' LIMIT 1) WHERE id = '${albumId}';`);

    } catch (e) {
      console.error('Failed to index file', file.name, e);
    }
  }
  dbSvc.persist();
}

export default { indexFiles };
