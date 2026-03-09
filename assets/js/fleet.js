// Fleet Category Click Handler
document.addEventListener('DOMContentLoaded', function() {
  console.log('Fleet.js loaded');

  const categoryCards = document.querySelectorAll('.fleet-category');
  const carDisplaySection = document.getElementById('car-display-section');
  const carGrid = document.getElementById('car-grid');
  const carSectionTitle = document.getElementById('car-section-title');

  console.log('Found category cards:', categoryCards.length);
  console.log('Car display section:', carDisplaySection);

  // Category names mapping
  const categoryNames = {
    'suv': 'SUVs',
    'sedan': 'Sedans',
    'hybrid': 'Hybrid Vehicles',
    'luxury': 'Luxury Vehicles'
  };

  // Folder mapping for categories
  const folderMapping = {
    'suv': 'Suv',
    'sedan': 'Sedan',
    'hybrid': 'Hybrid',
    'luxury': 'Premium'
  };

  // Car images for each category (simulated - in real app this would come from server)
  const carData = {
    'suv': [
      { name: 'Kia Sorento', image: 'kia sorento.jpg' },
      { name: 'Nissan Pathfinder', image: 'nissan pathfinder.PNG' },
      { name: 'Toyota Kluger', image: 'toyota kluger.jpg' },
      { name: 'Toyota RAV 4', image: 'toyota rav 4.jpg' }
    ],
    'sedan': [
      { name: 'Ford Mondeo', image: 'ford mondeo.jpg' },
      { name: 'Toyota Camry', image: 'toyota camry.jpg' },
      { name: 'Toyota Corolla 2', image: 'toyota corolla 2.jpg' },
      { name: 'Toyota Corolla', image: 'toyota corolla.jpg' }
    ],
    'hybrid': [
      { name: 'Toyota Aqua', image: 'toyota aqua.PNG' },
      { name: 'Toyota Kluger', image: 'toyota kluger.jpg' },
      { name: 'Toyota Prius', image: 'toyota prius.jpg' }
    ],
    'luxury': [
      { name: 'BMW 5 Series', image: 'bmw 5 series.PNG' }
    ]
  };

  // Handle category card clicks
  categoryCards.forEach(card => {
    card.addEventListener('click', function() {
      console.log('Category clicked:', this.getAttribute('data-category'));

      const category = this.getAttribute('data-category');

      // Remove active class from all cards
      categoryCards.forEach(c => c.classList.remove('active'));

      // Add active class to clicked card
      this.classList.add('active');

      // Update section title
      carSectionTitle.textContent = `Available ${categoryNames[category]}`;

      // Load cars for this category
      loadCarsForCategory(category);

      // Show the car display section with smooth scroll
      carDisplaySection.style.display = 'block';
      carDisplaySection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    });
  });
      const category = this.getAttribute('data-category');

      // Remove active class from all cards
      categoryCards.forEach(c => c.classList.remove('active'));

      // Add active class to clicked card
      this.classList.add('active');

      // Update section title
      carSectionTitle.textContent = `Available ${categoryNames[category]}`;

      // Load cars for this category
      loadCarsForCategory(category);

      // Show the car display section with smooth scroll
      carDisplaySection.style.display = 'block';
      carDisplaySection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    });
  });

  // Function to load cars for a category
  function loadCarsForCategory(category) {
    // Clear existing cars
    carGrid.innerHTML = '';

    // Get cars for this category
    const cars = carData[category] || [];

    // Create car cards
    cars.forEach(car => {
      const carCard = document.createElement('div');
      carCard.className = 'car-card fade-in';

      carCard.innerHTML = `
        <div class="car-image">
          <img src="assets/images/cars/${folderMapping[category]}/${car.image}" alt="${car.name}">
        </div>
        <div class="car-content">
          <h4>${car.name}</h4>
          <p>Rideshare-ready vehicle available for immediate hire.</p>
        </div>
      `;

      carGrid.appendChild(carCard);
    });

    // If no cars found, show message
    if (cars.length === 0) {
      carGrid.innerHTML = '<p class="no-cars">No vehicles available in this category at the moment.</p>';
    }
  }
});