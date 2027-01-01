// Glossary functionality for dndaux.de
document.addEventListener('DOMContentLoaded', function () {
  const searchInput = document.getElementById('search');
  const clearButton = document.getElementById('clear-search');

  if (searchInput) {
    // Search functionality using ONLY CSS classes, no direct style manipulation
    searchInput.addEventListener('input', function (e) {
      const searchTerm = e.target.value.toLowerCase();
      const entries = document.querySelectorAll('.glossary-entry');
      const letterHeaders = document.querySelectorAll('.letter-header');
      const termLinks = document.querySelectorAll('.term-links a');

      // Handle Norse character substitutions
      const createNorseVariants = term => {
        const variants = [term];

        if (term.includes('d')) {
          variants.push(term.replace(/d/g, 'ð'));
        }

        if (term.includes('ð')) {
          variants.push(term.replace(/ð/g, 'd'));
        }

        return [...new Set(variants)];
      };

      const searchVariants = createNorseVariants(searchTerm);

      // Filter glossary entries
      entries.forEach(entry => {
        if (!searchTerm) {
          entry.classList.remove('hidden');
          return;
        }

        const title = entry.querySelector('.term-title').textContent.toLowerCase();
        const definition = entry.querySelector('.definition').textContent.toLowerCase();

        const matches = searchVariants.some(variant => title.includes(variant) || definition.includes(variant));

        if (matches) {
          entry.classList.remove('hidden');
        } else {
          entry.classList.add('hidden');
        }
      });

      // Filter term links based on visible entries
      termLinks.forEach(link => {
        if (!searchTerm) {
          link.classList.remove('hidden');
          return;
        }

        const href = link.getAttribute('href');
        const targetId = href.replace('#', '');
        const targetEntry = document.getElementById(targetId);

        if (targetEntry && !targetEntry.classList.contains('hidden')) {
          link.classList.remove('hidden');
        } else {
          link.classList.add('hidden');
        }
      });

      // Hide letter headers with no visible entries
      letterHeaders.forEach(header => {
        let hasVisibleEntries = false;

        let currentElement = header.nextElementSibling;
        while (currentElement && !currentElement.classList.contains('letter-header')) {
          if (currentElement.classList.contains('glossary-entry')) {
            if (!searchTerm || !currentElement.classList.contains('hidden')) {
              hasVisibleEntries = true;
              break;
            }
          }
          currentElement = currentElement.nextElementSibling;
        }

        if (hasVisibleEntries) {
          header.classList.remove('hidden');
        } else {
          header.classList.add('hidden');
        }
      });
    });
  }

  // Clear search functionality
  if (clearButton && searchInput) {
    const toggleClearButton = () => {
      if (searchInput.value.length > 0) {
        clearButton.classList.add('visible');
      } else {
        clearButton.classList.remove('visible');
      }
    };

    searchInput.addEventListener('input', toggleClearButton);

    clearButton.addEventListener('click', function (e) {
      searchInput.value = '';

      // Focus only after a real tap. A script click must not open the mobile keyboard.
      if (e.isTrusted) {
        searchInput.focus();
      }

      toggleClearButton();

      // Drop the filter from the URL so a reload does not restore it
      history.replaceState(null, '', window.location.pathname);

      // Remove all hidden classes
      document.querySelectorAll('.hidden').forEach(el => {
        el.classList.remove('hidden');
      });
    });
  }

  // Setup glossary interlinking first
  setupGlossaryInterlinking();

  // Smooth scroll for term links and glossary interlinks
  document.querySelectorAll('.term-links a, .glossary-link').forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const href = this.getAttribute('href');

      // Use getElementById for better compatibility with encoded characters
      const targetId = href.replace('#', '');
      const target = document.getElementById(targetId);

      if (target) {
        // A hidden entry cannot scroll into view. Clear the filter first.
        if (target.classList.contains('hidden')) {
          clearButton.click();
        }

        scrollToEntry(target, 'smooth');
      }
    });
  });

  // Simple image modal functionality
  const images = document.querySelectorAll('.glossary-image');
  images.forEach(img => {
    img.addEventListener('click', function () {
      openImageModal(this.src, this.alt);
    });
  });

  // Setup term index columns
  setupTermIndexColumns();

  // Add scroll-to-top functionality for glossary page
  if (document.querySelector('.glossary-container')) {
    initScrollToTop();
  }

  // Check for a selector in the URL on page load
  const urlParams = new URLSearchParams(window.location.search);
  const hash = window.location.hash;

  if (searchInput) {
    let initialSearch = '';

    // Check for a query parameter named 'filter'
    if (urlParams.has('filter')) {
      initialSearch = urlParams.get('filter');
    }

    // Check for a query parameter named 'search'
    if (urlParams.has('search')) {
      initialSearch = urlParams.get('search');
    }

    // A hash that names an entry (#term-..., as the tooltips link) jumps to it.
    // Any other hash is used as the filter text.
    if (hash) {
      const rawHash = hash.slice(1);
      let decodedHash = rawHash;
      try {
        decodedHash = decodeURIComponent(rawHash);
      } catch (e) {
        // Keep the raw hash when it is not valid percent-encoding
      }

      const hashTarget = document.getElementById(rawHash) || document.getElementById(decodedHash);
      if (hashTarget) {
        initialSearch = '';
        scrollToEntry(hashTarget, 'auto');
        // Images above the entry load later and push it down. Jump again then.
        window.addEventListener('load', () => scrollToEntry(hashTarget, 'auto'));
      } else {
        initialSearch = decodedHash.toLowerCase();
      }
    }

    if (initialSearch) {
      searchInput.value = initialSearch;
      const inputEvent = new Event('input');
      searchInput.dispatchEvent(inputEvent);
    }
  }
});

// Scroll an entry to about 80px below the top and mark it as the current one
function scrollToEntry(target, behavior) {
  document.querySelectorAll('.glossary-entry.is-target').forEach(el => el.classList.remove('is-target'));
  target.classList.add('is-target');

  const targetY = window.pageYOffset + target.getBoundingClientRect().top - 80;
  window.scrollTo({ top: Math.max(0, targetY), behavior });
}

// Modal functions
window.openImageModal = function (src, alt) {
  const modal = document.getElementById('imageModal');
  const modalImg = document.getElementById('modalImage');
  const caption = document.getElementById('modalCaption');

  modal.style.display = 'block';
  modalImg.src = src;
  caption.textContent = alt;

  // Prevent body scroll when modal is open
  document.body.style.overflow = 'hidden';
};

window.closeImageModal = function () {
  const modal = document.getElementById('imageModal');
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
};

// Close modal when clicking outside the image
document.addEventListener('click', function (e) {
  const modal = document.getElementById('imageModal');
  if (e.target === modal) {
    closeImageModal();
  }
});

// Close modal with Escape key
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    closeImageModal();
  }
});

// Automatic interlinking of glossary terms
function setupGlossaryInterlinking() {
  const targets = new Map();
  document.querySelectorAll('.term-links a').forEach(link => {
    const name = link.textContent.trim().toLowerCase();
    const href = link.getAttribute('href');
    if (name && href?.startsWith('#term-')) targets.set(name, href);
  });
  if (!targets.size) return;

  // Prefer a complete name over a shorter term inside it, including Nordic names.
  const names = Array.from(targets.keys())
    .sort((a, b) => b.length - a.length)
    .map(name => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const pattern = new RegExp(`(?<![\\p{L}\\p{M}\\p{N}_])(?:${names.join('|')})(?![\\p{L}\\p{M}\\p{N}_])`, 'giu');

  document.querySelectorAll('.glossary-entry .definition').forEach(definition => {
    const self = '#' + definition.closest('.glossary-entry').id;
    const walker = document.createTreeWalker(definition, NodeFilter.SHOW_TEXT);
    // Collect nodes before replacing them so the walker never revisits new links.
    const nodes = [];
    while (walker.nextNode()) {
      if (!walker.currentNode.parentElement.closest('a, code, pre, script, style, textarea')) nodes.push(walker.currentNode);
    }

    for (const node of nodes) {
      const fragment = document.createDocumentFragment();
      let offset = 0;
      for (const match of node.data.matchAll(pattern)) {
        const href = targets.get(match[0].toLowerCase());
        if (!href || href === self) continue;

        const link = document.createElement('a');
        link.className = 'glossary-link';
        link.setAttribute('href', href);
        link.textContent = match[0];
        fragment.append(node.data.slice(offset, match.index), link);
        offset = match.index + match[0].length;
      }
      if (offset) {
        fragment.append(node.data.slice(offset));
        node.replaceWith(fragment);
      }
    }
  });
}

// Dynamic column layout for term index
function setupTermIndexColumns() {
  const termLinks = document.querySelector('.term-links');
  if (!termLinks) return;

  const termCount = parseInt(termLinks.getAttribute('data-term-count'));
  const maxItemsPerColumn = 12;

  // Calculate minimum columns needed based on max items per column
  let columns = Math.ceil(termCount / maxItemsPerColumn);

  // Set reasonable limits
  columns = Math.max(1, Math.min(columns, 6)); // Between 1 and 6 columns

  // Calculate actual items per column for vertical arrangement
  const itemsPerColumn = Math.ceil(termCount / columns);

  // Apply CSS grid with proper column flow
  termLinks.style.gridTemplateColumns = `repeat(${columns}, 1fr)`;
  termLinks.style.gridTemplateRows = `repeat(${itemsPerColumn}, auto)`;
  termLinks.style.gridAutoFlow = 'column';

  // Responsive adjustments
  function updateColumns() {
    const width = window.innerWidth;
    let responsiveColumns = columns;

    if (width <= 480) {
      responsiveColumns = Math.min(columns, 1); // 1 column on very small screens
    } else if (width <= 768) {
      responsiveColumns = Math.min(columns, 2); // Max 2 columns on mobile
    } else if (width <= 1024) {
      responsiveColumns = Math.min(columns, 3); // Max 3 columns on tablet
    } else if (width <= 1200) {
      responsiveColumns = Math.min(columns, 4); // Max 4 columns on small desktop
    }

    const responsiveItemsPerColumn = Math.ceil(termCount / responsiveColumns);
    termLinks.style.gridTemplateColumns = `repeat(${responsiveColumns}, 1fr)`;
    termLinks.style.gridTemplateRows = `repeat(${responsiveItemsPerColumn}, auto)`;
  }

  updateColumns();
  window.addEventListener('resize', updateColumns);
}

// Scroll to top functionality
function initScrollToTop() {
  // Create scroll to top button
  const scrollToTopBtn = document.createElement('button');
  scrollToTopBtn.innerHTML = '↑';
  scrollToTopBtn.className = 'scroll-to-top';
  scrollToTopBtn.setAttribute('aria-label', 'Scroll to top');
  scrollToTopBtn.setAttribute('title', 'Scroll to top');

  document.body.appendChild(scrollToTopBtn);

  // Find the alphabet index
  const alphabetIndex = document.querySelector('.glossary-index');

  // Show/hide button based on scroll position
  function toggleScrollButton() {
    if (alphabetIndex) {
      const indexRect = alphabetIndex.getBoundingClientRect();
      const isIndexVisible = indexRect.bottom > 0;

      if (!isIndexVisible) {
        scrollToTopBtn.classList.add('visible');
      } else {
        scrollToTopBtn.classList.remove('visible');
      }
    }
  }

  // Scroll to top functionality
  scrollToTopBtn.addEventListener('click', function () {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  });

  // Listen for scroll events
  let scrollTimeout;
  window.addEventListener('scroll', function () {
    // Debounce scroll events for better performance
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(toggleScrollButton, 10);
  });

  // Initial check
  toggleScrollButton();
}
