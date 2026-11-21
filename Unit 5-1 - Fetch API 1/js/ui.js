// This file will include the following functions:
//   1. Show Loading Status (example provided)
//   2. Show Error Messages
//   3. Clear the Loading Status
//   4. Render the fetched data results

export function showLoading() {
  const status = document.getElementById('status');
  status.textContent = 'Loading...';
  status.className = 'loading';
}

export function showError(message) {
  const status = document.getElementById('status');
  status.textContent = message;
  status.className = 'error';
}

export function clearLoading() {
  const status = document.getElementById('status');
  status.textContent = '';
  status.className = '';
}

export function renderResults(products) {
  const results = document.getElementById('results');
  results.innerHTML = ''; 
  if (products.length === 0) {
    results.textContent = 'No results found.';
    return;
  }
  products.forEach(product => {
    const card = document.createElement('div');
    
    const title = document.createElement('h2');
    title.textContent = product.title;
    
    const description = document.createElement('p');
    description.textContent = product.description;
    
    const price = document.createElement('p');
    price.textContent = `Price: $${product.price}`;

    const id = document.createElement('p');
    id.textContent = `ID: ${product.id}`;

    const rating = document.createElement('p');
    rating.textContent = `Rating: ${product.rating}`;

    const tags = document.createElement('p');
    tags.textContent = `Tags: ${product.tags.join(', ')}`;

    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(price);
    card.appendChild(id);
    card.appendChild(rating);
    card.appendChild(tags);
    
    results.appendChild(card);
  });
}
