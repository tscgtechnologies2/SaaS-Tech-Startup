document.addEventListener('DOMContentLoaded', () => {
  // --- Sticky Header Scroll Class ---
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- Mobile Hamburger Menu Navigation ---
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-menu-links a, .mobile-menu-cta .btn');

  const toggleMenu = () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
  };

  hamburger.addEventListener('click', toggleMenu);

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileMenu.classList.contains('active')) {
        toggleMenu();
      }
    });
  });

  // Reset mobile menu active state if browser window is resized to desktop width
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1024) {
      if (mobileMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      }
    }
  });

  // --- Stats Incremental Counter Animation ---
  const stats = document.querySelectorAll('.stat-number');
  
  const startCounter = (el) => {
    const target = parseFloat(el.getAttribute('data-target'));
    const isFloat = el.getAttribute('data-float') === 'true';
    const suffix = el.getAttribute('data-suffix') || '';
    const prefix = el.getAttribute('data-prefix') || '';
    const duration = 1500; // ms
    const startTime = performance.now();
    
    const count = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // easeOutQuad
      const easeProgress = progress * (2 - progress);
      const currentVal = target * easeProgress;
      
      if (isFloat) {
        el.innerText = prefix + currentVal.toFixed(1) + suffix;
      } else {
        el.innerText = prefix + Math.floor(currentVal) + suffix;
      }
      
      if (progress < 1) {
        requestAnimationFrame(count);
      } else {
        if (isFloat) {
          el.innerText = prefix + target.toFixed(1) + suffix;
        } else {
          el.innerText = prefix + target + suffix;
        }
      }
    };
    
    requestAnimationFrame(count);
  };
  
  const statsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        startCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  
  stats.forEach(stat => statsObserver.observe(stat));

  // --- Scroll Reveal Animations ---
  const revealElements = document.querySelectorAll('.animate-on-scroll');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  
  revealElements.forEach(el => revealObserver.observe(el));

  // --- Use Cases Tab Switcher ---
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.use-case-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.getAttribute('data-tab');
      
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const targetContent = document.getElementById(tabId);
      if (targetContent) {
        targetContent.classList.add('active');
        
        // Trigger CSS animation height or bar loading
        const bars = targetContent.querySelectorAll('.mock-bar');
        bars.forEach(bar => {
          const originalHeight = bar.style.height;
          bar.style.height = '0%';
          setTimeout(() => {
            bar.removeAttribute('style');
          }, 50);
        });
      }
    });
  });

  // --- Pricing Toggle (Monthly/Yearly) ---
  const priceCheckbox = document.getElementById('pricing-checkbox');
  const priceLabels = document.querySelectorAll('.pricing-toggle-label');
  const proPrice = document.getElementById('pro-price');
  const enterprisePrice = document.getElementById('enterprise-price');
  const proPeriod = document.getElementById('pro-period');
  const enterprisePeriod = document.getElementById('enterprise-period');

  const updatePricing = () => {
    const isYearly = priceCheckbox.checked;
    
    if (isYearly) {
      priceLabels[0].classList.remove('active');
      priceLabels[1].classList.add('active');
      
      // Animate prices fading out and in
      fadePrice(proPrice, '19');
      fadePrice(enterprisePrice, '79');
      proPeriod.innerText = '/mo (billed yearly)';
      enterprisePeriod.innerText = '/mo (billed yearly)';
    } else {
      priceLabels[0].classList.add('active');
      priceLabels[1].classList.remove('active');
      
      fadePrice(proPrice, '29');
      fadePrice(enterprisePrice, '99');
      proPeriod.innerText = '/mo';
      enterprisePeriod.innerText = '/mo';
    }
  };

  const fadePrice = (element, newPrice) => {
    element.style.opacity = 0;
    element.style.transform = 'translateY(-10px)';
    setTimeout(() => {
      element.innerText = newPrice;
      element.style.opacity = 1;
      element.style.transform = 'translateY(0)';
    }, 150);
  };

  if (priceCheckbox) {
    priceCheckbox.addEventListener('change', updatePricing);
    // Bind click to text labels
    priceLabels.forEach((label, idx) => {
      label.addEventListener('click', () => {
        priceCheckbox.checked = (idx === 1);
        updatePricing();
      });
    });
  }

  // --- FAQ Accordion ---
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all other FAQs
      faqItems.forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('active')) {
          otherItem.classList.remove('active');
          otherItem.querySelector('.faq-answer').style.maxHeight = null;
        }
      });

      // Toggle current FAQ
      item.classList.toggle('active');
      if (item.classList.contains('active')) {
        answer.style.maxHeight = answer.scrollHeight + 'px';
      } else {
        answer.style.maxHeight = null;
      }
    });
  });

  // --- Form Validation & Submission ---
  const form = document.getElementById('signup-form');
  const formStatus = document.getElementById('form-status');

  const showError = (input, message) => {
    const group = input.closest('.form-group');
    const errorEl = group.querySelector('.error-message');
    input.classList.add('error');
    errorEl.innerText = message;
    errorEl.style.display = 'block';
  };

  const clearError = (input) => {
    const group = input.closest('.form-group');
    const errorEl = group.querySelector('.error-message');
    input.classList.remove('error');
    errorEl.style.display = 'none';
  };

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      let isValid = true;
      const inputs = form.querySelectorAll('.form-control');
      
      inputs.forEach(input => {
        if (input.hasAttribute('required') && !input.value.trim()) {
          showError(input, 'This field is required.');
          isValid = false;
        } else if (input.type === 'email' && input.value.trim() && !validateEmail(input.value.trim())) {
          showError(input, 'Please enter a valid email address.');
          isValid = false;
        } else {
          clearError(input);
        }
      });

      if (isValid) {
        // Mock successful submit
        const submitBtn = form.querySelector('.form-submit-btn');
        const originalBtnText = submitBtn.innerHTML;
        
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending Request...';
        
        setTimeout(() => {
          form.reset();
          formStatus.innerText = 'Thank you! Your request has been successfully sent. We will contact you soon.';
          formStatus.className = 'form-status success';
          formStatus.style.display = 'block';
          
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnText;

          // Clear status after 5 seconds
          setTimeout(() => {
            formStatus.style.display = 'none';
          }, 6000);
        }, 1500);
      }
    });

    // Clear error messages on input
    form.querySelectorAll('.form-control').forEach(input => {
      input.addEventListener('input', () => {
        if (input.value.trim()) {
          clearError(input);
        }
      });
    });
  }
});
