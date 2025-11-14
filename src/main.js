import './styles/global.css';
import indexerUI from './ui/indexer.js';
import albumsUI from './ui/albumsList.js';

const root = document.getElementById('albums-root');

async function boot() {
  // render indexer control above albums
  const appRoot = document.getElementById('app');
  let control = document.getElementById('indexer-root');
  if (!control) {
    control = document.createElement('div');
    control.id = 'indexer-root';
    appRoot.insertBefore(control, appRoot.firstChild);
  }
  indexerUI.render(control);
  await albumsUI.render(root);
}

boot();

console.log('Photo Albums prototype loaded');
