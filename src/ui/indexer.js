import indexer from '../services/indexer.js';
import albumsUI from './albumsList.js';

function render(container) {
  container.innerHTML = `
    <div class="indexer">
      <label class="btn">Add Photos<input id="file-input" type="file" accept="image/*" multiple style="display:none"></label>
      <span id="indexer-status" class="muted"></span>
    </div>
  `;

  const input = container.querySelector('#file-input');
  const status = container.querySelector('#indexer-status');
  input.addEventListener('change', async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    status.textContent = `Indexing ${files.length} file(s)...`;
    await indexer.indexFiles(files);
    status.textContent = 'Indexed. Refreshing albums...';
    await albumsUI.render(document.getElementById('albums-root'));
    setTimeout(()=> status.textContent = '', 1500);
  });
}

export default { render };
