const API_BASE = '/api';

window.allProperties = [];

window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.navbar');
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
});

async function fetchAllProperties() {
  const results = document.getElementById('results');
  if (!results) return;

  results.innerHTML = '<p style="padding:20px;color:#666;">Cargando propiedades...</p>';

  try {
    const res  = await fetch(`${API_BASE}/propiedades`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    let properties = Array.isArray(data) ? data : data.data || [];

    window.allProperties = properties;

    if (!properties.length) {
      results.innerHTML = '<p style="padding:20px;color:#666;">No se encontraron propiedades.</p>';
      return;
    }

    if (typeof renderProperties === 'function') {
      renderProperties(properties);
    }

  } catch (e) {
    results.innerHTML = `<p style="padding:20px;color:#c00;">Error al cargar propiedades.<br><small>${e.message}</small></p>`;
  }
}

window.onload = fetchAllProperties;
