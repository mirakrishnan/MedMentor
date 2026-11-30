/* ============================================
   MedMentor AI — Animation Utilities
   Programmatic animation helpers
   ============================================ */

/**
 * Animate a counter from start to end value
 */
export function countUp(element, endValue, duration = 2000, prefix = '', suffix = '') {
  const startTime = performance.now();
  const startValue = 0;
  
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(startValue + (endValue - startValue) * eased);
    
    element.textContent = `${prefix}${current.toLocaleString()}${suffix}`;
    
    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }
  
  requestAnimationFrame(update);
}

/**
 * Stagger animation for child elements
 */
export function staggerIn(container, selector = '.stagger-item', delay = 60) {
  const items = container.querySelectorAll(selector);
  items.forEach((item, i) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(16px)';
    setTimeout(() => {
      item.style.transition = `opacity 400ms var(--ease-out), transform 400ms var(--ease-out)`;
      item.style.opacity = '1';
      item.style.transform = 'translateY(0)';
    }, i * delay);
  });
}

/**
 * Intersection Observer for scroll-triggered animations
 */
export function observeIntersection(elements, callback, options = {}) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        callback(entry.target);
        if (!options.repeat) {
          observer.unobserve(entry.target);
        }
      }
    });
  }, {
    threshold: options.threshold || 0.1,
    rootMargin: options.rootMargin || '0px'
  });

  if (typeof elements === 'string') {
    document.querySelectorAll(elements).forEach(el => observer.observe(el));
  } else if (elements instanceof NodeList || Array.isArray(elements)) {
    elements.forEach(el => observer.observe(el));
  } else if (elements instanceof Element) {
    observer.observe(elements);
  }

  return observer;
}

/**
 * Typewriter text effect
 */
export function typeWriter(element, text, speed = 50) {
  let i = 0;
  element.textContent = '';
  
  return new Promise(resolve => {
    function type() {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
        setTimeout(type, speed);
      } else {
        resolve();
      }
    }
    type();
  });
}

/**
 * Create confetti celebration effect
 */
export function launchConfetti(container, count = 50) {
  const colors = ['#0891B2', '#22D3EE', '#38BDF8', '#10B981', '#F59E0B', '#8B5CF6', '#EF4444'];
  const confettiContainer = document.createElement('div');
  confettiContainer.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9999;overflow:hidden;';
  (container || document.body).appendChild(confettiContainer);

  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = Math.random() * 8 + 4;
    const left = Math.random() * 100;
    const delay = Math.random() * 500;
    const duration = Math.random() * 2000 + 2000;
    const rotation = Math.random() * 720;
    
    piece.style.cssText = `
      position:absolute;
      top:-10px;
      left:${left}%;
      width:${size}px;
      height:${size * 0.6}px;
      background:${color};
      border-radius:2px;
      animation: confettiDrop ${duration}ms ${delay}ms ease-in forwards;
      transform: rotate(${rotation}deg);
    `;
    confettiContainer.appendChild(piece);
  }

  setTimeout(() => confettiContainer.remove(), 4000);
}

/**
 * Smooth progress ring animation
 */
export function animateProgressRing(svgCircle, targetPercent, duration = 1200) {
  const circumference = parseFloat(svgCircle.getAttribute('stroke-dasharray'));
  const targetOffset = circumference - (targetPercent / 100) * circumference;
  
  svgCircle.style.transition = `stroke-dashoffset ${duration}ms var(--ease-out)`;
  svgCircle.setAttribute('stroke-dashoffset', targetOffset);
}

/**
 * Magnetic button effect (follows cursor within threshold)
 */
export function magneticEffect(element, strength = 0.3) {
  const handleMove = (e) => {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distX = e.clientX - centerX;
    const distY = e.clientY - centerY;
    const distance = Math.sqrt(distX * distX + distY * distY);
    const threshold = rect.width;

    if (distance < threshold) {
      element.style.transform = `translate(${distX * strength}px, ${distY * strength}px)`;
    } else {
      element.style.transform = 'translate(0, 0)';
    }
  };

  const handleLeave = () => {
    element.style.transition = 'transform 300ms var(--ease-spring)';
    element.style.transform = 'translate(0, 0)';
    setTimeout(() => { element.style.transition = ''; }, 300);
  };

  document.addEventListener('mousemove', handleMove);
  element.addEventListener('mouseleave', handleLeave);

  return () => {
    document.removeEventListener('mousemove', handleMove);
    element.removeEventListener('mouseleave', handleLeave);
  };
}

/**
 * Parallax scroll effect
 */
export function parallax(element, speed = 0.5) {
  const handleScroll = () => {
    const scrolled = window.scrollY;
    element.style.transform = `translateY(${scrolled * speed}px)`;
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  return () => window.removeEventListener('scroll', handleScroll);
}

/**
 * Scroll an element into view beneath the fixed topbar.
 *
 * Uses a self-driven rAF animation rather than `scrollIntoView({behavior:
 * 'smooth'})`: the native smooth scroll is silently cancelled in several
 * situations (background tabs, competing scrolls, some embedded views),
 * which left in-page anchors doing nothing at all. This always lands.
 *
 * @param {Element} target
 * @param {{offset?: number, duration?: number}} [options]
 */
export function scrollToElement(target, { offset = 88, duration = 420 } = {}) {
  if (!target) return;

  const startY = window.scrollY;
  const maxY = document.documentElement.scrollHeight - window.innerHeight;
  const endY = Math.max(0, Math.min(maxY, target.getBoundingClientRect().top + startY - offset));
  const delta = endY - startY;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // requestAnimationFrame is suspended while the document is hidden, so an
  // animated scroll would never run and the caller would silently stay put.
  if (reduce || document.hidden || Math.abs(delta) < 2 || duration <= 0) {
    window.scrollTo(0, endY);
    return;
  }

  const startTime = performance.now();
  // easeInOutCubic
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  let finished = false;
  const step = (now) => {
    const t = Math.min(1, (now - startTime) / duration);
    window.scrollTo(0, startY + delta * ease(t));
    if (t < 1) requestAnimationFrame(step);
    else finished = true;
  };
  requestAnimationFrame(step);

  // Safety net: if the frames never arrive (tab backgrounded mid-scroll),
  // still land on the target rather than leaving the user where they were.
  setTimeout(() => {
    if (!finished) window.scrollTo(0, endY);
  }, duration + 120);
}
