// North Ryde Handy Gardener — site scripts

// Keep the footer year current.
document.getElementById('year').textContent = new Date().getFullYear();

// Hide the sticky call bar while the contact section (which has its own
// large call button) is in view, so the two CTAs don't stack.
const stickyCall = document.querySelector('.sticky-call');
const contactSection = document.getElementById('contact');

if (stickyCall && contactSection && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    ([entry]) => {
      stickyCall.style.transform = entry.isIntersecting
        ? 'translateY(110%)'
        : 'translateY(0)';
      stickyCall.style.transition = 'transform 0.25s ease';
    },
    { threshold: 0.4 }
  );
  observer.observe(contactSection);
}
