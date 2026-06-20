// script.js – ES module that loads projects dynamically and handles search/filter
import { projects, filters, order } from './projects.js';

document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('search-input');
  const filtersContainer = document.getElementById('filters-container');
  let filterButtons = [];
  const projectsGrid = document.getElementById('projects-grid');
  const noResults = document.getElementById('no-results');

  let currentFilter = 'all';
  let searchQuery = '';

  const cardTemplate = document.getElementById('project-card-template');

  // Create a card element from a project object
  function createCard(project) {
    const clone = cardTemplate.content.cloneNode(true);
    const article = clone.querySelector('.project-card');
    
    article.dataset.tags = project.tags.join(' ');
    article.style.setProperty('--bg-image', `url('${project.bgImage}')`);
    
    article.querySelector('.project-category').textContent = project.category;
    article.querySelector('.project-title').textContent = project.title;
    article.querySelector('.project-description').textContent = project.description;
    
    const chipsContainer = article.querySelector('.chips-container');
    project.tags.forEach(tag => {
      const chip = document.createElement('span');
      chip.className = 'chip';
      chip.textContent = tag;
      chipsContainer.appendChild(chip);
    });
    
    article.querySelector('.repo-link').href = project.repoLink;
    article.querySelector('.live-link').href = project.liveLink;
    
    return article;
  }

  function renderFilters() {
    filtersContainer.innerHTML = '<button class="filter-btn active" data-filter="all">Todos</button>';
    filters.forEach(filter => {
      const btn = document.createElement('button');
      btn.className = 'filter-btn';
      btn.setAttribute('data-filter', filter);
      btn.textContent = filter;
      filtersContainer.appendChild(btn);
    });

    filterButtons = document.querySelectorAll('.filter-btn');
    
    // Filter button handling
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.getAttribute('data-filter');
        applyFilterAndSearch();
      });
    });
  }

  // Render all project cards into the grid, sorted by the `order` array
  function renderProjects() {
    projectsGrid.innerHTML = '';
    const sorted = [...projects].sort((a, b) => {
      const idxA = order.indexOf(a.title);
      const idxB = order.indexOf(b.title);
      // Items not in `order` go to the end
      const posA = idxA === -1 ? Infinity : idxA;
      const posB = idxB === -1 ? Infinity : idxB;
      return posA - posB;
    });
    sorted.forEach(p => {
      const card = createCard(p);
      projectsGrid.appendChild(card);
    });
    updateCardRefs();
  }

  // Keep a live reference to the cards for filtering
  let projectCards = [];
  function updateCardRefs() {
    projectCards = document.querySelectorAll('.project-card');
  }

  // Filter and search logic
  function applyFilterAndSearch() {
    let visibleCount = 0;
    projectCards.forEach(card => {
      const title = card.querySelector('.project-title').textContent.toLowerCase();
      const description = card.querySelector('.project-description').textContent.toLowerCase();
      const tagsAttr = card.getAttribute('data-tags') || '';
      const tags = tagsAttr.toLowerCase().split(' ');

      const matchesFilter = currentFilter === 'all' || tags.includes(currentFilter.toLowerCase());
      const matchesSearch = title.includes(searchQuery) || description.includes(searchQuery) || tags.some(t => t.includes(searchQuery));

      if (matchesFilter && matchesSearch) {
        card.style.display = 'flex';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        }, 10);
        visibleCount++;
      } else {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95)';
        setTimeout(() => {
          if (card.style.opacity === '0') {
            card.style.display = 'none';
          }
        }, 300);
      }
    });

    if (visibleCount === 0) {
      noResults.style.display = 'flex';
      projectsGrid.style.display = 'none';
    } else {
      noResults.style.display = 'none';
      projectsGrid.style.display = 'grid';
    }
  }

  // Search input handling
  searchInput.addEventListener('input', e => {
    searchQuery = e.target.value.toLowerCase().trim();
    applyFilterAndSearch();
  });

  // Chip click handling – same as before
  function attachChipListeners() {
    const chips = document.querySelectorAll('.chip');
    chips.forEach(chip => {
      chip.style.cursor = 'pointer';
      chip.addEventListener('click', e => {
        e.stopPropagation();
        const tagText = chip.textContent.trim();
        let foundBtn = null;
        filterButtons.forEach(btn => {
          if (btn.getAttribute('data-filter').toLowerCase() === tagText.toLowerCase()) {
            foundBtn = btn;
          }
        });
        if (foundBtn) {
          foundBtn.click();
        } else {
          searchInput.value = tagText;
          searchQuery = tagText.toLowerCase();
          filterButtons.forEach(b => b.classList.remove('active'));
          const allBtn = Array.from(filterButtons).find(b => b.getAttribute('data-filter') === 'all');
          if (allBtn) allBtn.classList.add('active');
          currentFilter = 'all';
          applyFilterAndSearch();
        }
        document.querySelector('.controls-section').scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  // Initial render
  renderFilters();
  renderProjects();
  attachChipListeners();
  applyFilterAndSearch();
});
