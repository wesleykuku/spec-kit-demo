import './styles/global.css';

const root = document.getElementById('albums-root');
root.innerHTML = `
  <div class="albums-container">
    <p class="muted">No albums yet. Use the indexer to add photos (prototype).</p>
  </div>
`;

// Simple boot placeholder
console.log('Photo Albums prototype loaded');
