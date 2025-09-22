// Mouse movement parallax effect for background shapes
document.addEventListener('mousemove', (e) => {
  const shapes = document.querySelectorAll('.shape');
  const x = e.clientX / window.innerWidth;
  const y = e.clientY / window.innerHeight;

  shapes.forEach((shape, index) => {
    const speed = (index + 1) * 20;
    const translateX = (x - 0.5) * speed;
    const translateY = (y - 0.5) * speed;
    shape.style.transform = `translate(${translateX}px, ${translateY}px) rotate(${translateX * 2}deg)`;
  });
});

document.addEventListener('DOMContentLoaded', ()=>{
  const toggle = document.getElementById('filterToggle');
  const filters = document.getElementById('filters');
  if(toggle && filters){
    toggle.addEventListener('click', ()=>{
      filters.hidden = !filters.hidden;
      toggle.textContent = filters.hidden ? '+' : '-';
    });
  }

  // Setup autocomplete for all search inputs
  setupAutocomplete();
});

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

function setupAutocomplete() {
  const inputs = document.querySelectorAll('input[name="q"], input[name="from"], input[name="to"]');
  
  inputs.forEach(input => {
    // Create wrapper div
    const wrapper = document.createElement('div');
    wrapper.className = 'input-wrapper';
    input.parentNode.insertBefore(wrapper, input);
    wrapper.appendChild(input);
    
    // Create suggestions container
    const suggestionsContainer = document.createElement('div');
    suggestionsContainer.className = 'suggestions-container';
    suggestionsContainer.style.display = 'none';
    wrapper.appendChild(suggestionsContainer);

    const fetchSuggestions = debounce(async (value) => {
      if (!value || value.length < 2) {
        suggestionsContainer.style.display = 'none';
        return;
      }

      const type = document.querySelector('input[name="type"]:checked').value;
      try {
        const response = await fetch(`/api/suggestions?q=${encodeURIComponent(value)}&type=${type}`);
        const suggestions = await response.json();
        
        if (suggestions.length > 0) {
          suggestionsContainer.innerHTML = suggestions
            .map(suggestion => `<div class="suggestion-item">${suggestion}</div>`)
            .join('');
          suggestionsContainer.style.display = 'block';

          // Add click handlers to suggestions
          suggestionsContainer.querySelectorAll('.suggestion-item').forEach(item => {
            item.addEventListener('click', () => {
              input.value = item.textContent;
              suggestionsContainer.style.display = 'none';
            });
          });
        } else {
          suggestionsContainer.style.display = 'none';
        }
      } catch (error) {
        console.error('Error fetching suggestions:', error);
      }
    }, 300);

    // Add input event listener
    input.addEventListener('input', (e) => fetchSuggestions(e.target.value));
    
    // Hide suggestions when clicking outside
    document.addEventListener('click', (e) => {
      if (!wrapper.contains(e.target)) {
        suggestionsContainer.style.display = 'none';
      }
    });
  });
}

// Toggle search mode between products and tickets
function toggleSearchMode(radio) {
  const productSearch = document.getElementById('productSearch');
  const travelSearch = document.getElementById('travelSearch');
  const movieSearch = document.getElementById('movieSearch');
  
  // Hide all search types first
  productSearch.style.display = 'none';
  travelSearch.style.display = 'none';
  movieSearch.style.display = 'none';
  
  // Show the appropriate search type
  if (radio.value === 'product') {
    productSearch.style.display = 'block';
  } else if (radio.value === 'movie') {
    movieSearch.style.display = 'flex';
  } else {
    // For bus, train, and flight
    travelSearch.style.display = 'flex';
  }
}