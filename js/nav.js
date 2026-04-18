// HelpHub AI — shared navigation helper
// Each page links to another via regular <a href> tags,
// so this file just provides any small shared utilities.

document.addEventListener('DOMContentLoaded', () => {
  // Highlight active nav link based on current filename
  const currentFile = window.location.pathname.split('/').pop();
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href === currentFile) {
      link.classList.add('active');
    }
  });
});
