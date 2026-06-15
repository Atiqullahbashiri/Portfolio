// Animation variants for Framer Motion
export const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

export const fadeInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

export const fadeInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

export const scaleUp = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  }
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

export const cardHover = {
  rest: { scale: 1, y: 0 },
  hover: { 
    scale: 1.05, 
    y: -8,
    transition: {
      duration: 0.3,
      ease: "easeOut"
    }
  }
};

// Scroll reveal configuration
export const scrollRevealConfig = {
  threshold: 0.1,
  triggerOnce: true,
  rootMargin: '0px 0px -100px 0px'
};

// Page transition animations
export const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.3 }
};

// Loading animation variants
export const loadingSpinnerVariants = {
  rotate: {
    rotate: 360,
    transition: {
      duration: 1,
      repeat: Infinity,
      ease: "linear"
    }
  }
};

// Particle animation for background
export const particleAnimation = {
  initial: { y: 0, opacity: 0 },
  animate: (custom) => ({
    y: [0, -30, 0],
    opacity: [0, 0.5, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      delay: custom * 0.5,
      ease: "easeInOut"
    }
  })
};

// Typing animation effect
export const typingVariants = {
  hidden: { width: 0 },
  visible: {
    width: "100%",
    transition: {
      duration: 2,
      ease: "linear"
    }
  }
};

// Modal animations
export const modalAnimation = {
  hidden: { 
    opacity: 0,
    scale: 0.8,
    y: 50
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: "spring",
      damping: 25,
      stiffness: 300
    }
  },
  exit: {
    opacity: 0,
    scale: 0.8,
    y: 50,
    transition: {
      duration: 0.2
    }
  }
};

// Notification animations
export const notificationAnimation = {
  hidden: { 
    opacity: 0,
    x: 100
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring",
      damping: 20,
      stiffness: 400
    }
  },
  exit: {
    opacity: 0,
    x: 100,
    transition: {
      duration: 0.3
    }
  }
};

// Utility function to add scroll reveal to elements
export const addScrollReveal = (elements, callback) => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        callback?.(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, scrollRevealConfig);

  elements.forEach(el => observer.observe(el));
  
  return () => observer.disconnect();
};

// Smooth scroll to element
export const smoothScrollTo = (elementId, offset = 80) => {
  const element = document.getElementById(elementId);
  if (element) {
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;
    
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
};

// Parallax effect handler
export const handleParallax = (element, speed = 0.5) => {
  const scrolled = window.pageYOffset;
  const rate = scrolled * speed;
  
  if (element) {
    element.style.transform = `translateY(${rate}px)`;
  }
};

// Animate number counter
export const animateNumber = (element, start, end, duration = 2000) => {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const currentValue = Math.floor(progress * (end - start) + start);
    if (element) {
      element.textContent = currentValue;
    }
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
};

// CSS classes for animations (to use without Framer Motion)
export const animationClasses = {
  'fade-in': 'animate-fade-in',
  'slide-up': 'animate-slide-up',
  'slide-down': 'animate-slide-down',
  'scale-up': 'animate-scale-up',
  'float': 'animate-float',
  'hover-scale': 'hover:scale-105 transition-transform duration-300',
  'hover-glow': 'hover:shadow-lg hover:shadow-primary-500/25 transition-all duration-300',
  'hover-lift': 'hover:-translate-y-2 transition-transform duration-300',
};

// Get random animation delay
export const getRandomDelay = (min = 0, max = 0.5) => {
  return (Math.random() * (max - min) + min).toFixed(2);
};

// Sequence animations
export const sequenceAnimation = (elements, animationClass, delay = 100) => {
  elements.forEach((el, index) => {
    setTimeout(() => {
      el.classList.add(animationClass);
    }, index * delay);
  });
};