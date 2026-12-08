// 1) Scroll korle section fade-in hobe
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// 2) Stats number gunte thakbe
document.querySelectorAll('.count').forEach((el) => {
  const target = Number(el.dataset.target);
  let n = 0;
  const step = () => {
    n += 1;
    el.textContent = n;
    if (n < target) setTimeout(step, 250);
  };
  step();
});

// 3) Chobi na thakle (file nei / naam vul) chobi ta hide hobe, shudhu lekha thakbe
document.querySelectorAll('img').forEach((img) => {
  const removeImage = () => (img.closest('.img-wrap') || img).remove();
  if (img.complete && img.naturalWidth === 0) {
    removeImage();
  } else {
    img.addEventListener('error', removeImage);
  }
});

// 4) Link e "#" thakle (mane tottho dewa hoyni) oi link hide hobe
document.querySelectorAll('.link[href="#"]').forEach((a) => a.remove());

document.querySelectorAll('.contact-item').forEach((item) => {
  const a = item.querySelector('a');
  if (a && a.getAttribute('href') === '#') item.remove();
});

// 5) resume.pdf na thakle Download button hide hobe
fetch('resume.pdf', { method: 'HEAD' })
  .then((res) => {
    if (!res.ok) throw new Error('no resume');
  })
  .catch(() => {
    document.querySelectorAll('.resume-btn').forEach((btn) => btn.remove());
  });