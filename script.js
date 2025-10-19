
    AOS.init({
      duration: 800,
      once: true
    });

    window.addEventListener('scroll', () => {
      const scrollProgress = document.querySelector('.scroll-progress');
      const scrollTop = document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrollPercentage = (scrollTop / scrollHeight) * 100;
      scrollProgress.style.width = `${scrollPercentage}%`;
    });

    const backToTop = document.querySelector('.back-to-top');
    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 300) {
        backToTop.classList.add('show');
      } else {
        backToTop.classList.remove('show');
      }
    });

    backToTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });

    window.addEventListener('scroll', () => {
      const navbar = document.querySelector('.navbar');
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });

    const fadeElements = document.querySelectorAll('.fade-in');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    fadeElements.forEach(element => {
      observer.observe(element);
    });

    const staggerElements = document.querySelectorAll('.stagger-item');
    const staggerObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, index * 100);
        }
      });
    }, { threshold: 0.1 });

    staggerElements.forEach(element => {
      staggerObserver.observe(element);
    });

    document.getElementById('submitModalForm').addEventListener('click', function() {
      const modalForm = document.getElementById('modalAdmissionForm');
      const successModal = new bootstrap.Modal(document.getElementById('successModal'));
      const applyNowModal = bootstrap.Modal.getInstance(document.getElementById('applyNowModal'));
      
      let isValid = true;
      const requiredFields = modalForm.querySelectorAll('[required]');
      requiredFields.forEach(field => {
        if (!field.value.trim()) {
          isValid = false;
          field.classList.add('is-invalid');
        } else {
          field.classList.remove('is-invalid');
        }
      });
      
      if (isValid) {
        applyNowModal.hide();
        successModal.show();
        modalForm.reset();
      }
    });