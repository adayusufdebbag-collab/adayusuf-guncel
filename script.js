/* ==========================================================
   ADA YUSUF DEBBAĞ - KİŞİSEL PORTFOLYO JAVASCRIPT DOSYASI
   Vanilla JS ile mobil menü toggle, form doğrulama/simülasyon,
   e-posta kopyalama, scroll reveal animasyonları ve aktif sekme takibi.
   ========================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* --- 1. Mobil Menü Toggle --- */
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('open');
            
            // Hamburger ikonunu X şekline animasyonlu getirme
            const isOpen = navLinks.classList.contains('open');
            mobileMenuBtn.setAttribute('aria-expanded', isOpen);
        });

        // Mobil menüdeki bir linke tıklandığında menüyü kapat
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            });
        });

        // ESC tuşuyla menüyü kapat
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navLinks.classList.contains('open')) {
                navLinks.classList.remove('open');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                mobileMenuBtn.focus();
            }
        });
    }

    /* --- 2. E-posta Kopyalama --- */
    const copyEmailBtn = document.getElementById('copyEmailBtn');
    const emailLink = document.getElementById('emailLink');

    if (copyEmailBtn && emailLink) {
        copyEmailBtn.addEventListener('click', async () => {
            const email = emailLink.textContent.trim();
            
            try {
                await navigator.clipboard.writeText(email);
                copyEmailBtn.classList.add('copied');
                copyEmailBtn.setAttribute('aria-label', 'E-posta kopyalandı');
                copyEmailBtn.querySelector('.copy-tooltip').textContent = 'Kopyalandı!';
                
                setTimeout(() => {
                    copyEmailBtn.classList.remove('copied');
                    copyEmailBtn.setAttribute('aria-label', 'E-posta adresini kopyala');
                    copyEmailBtn.querySelector('.copy-tooltip').textContent = 'Kopyala';
                }, 2000);
            } catch (err) {
                // Fallback for older browsers
                const textArea = document.createElement('textarea');
                textArea.value = email;
                textArea.style.position = 'fixed';
                textArea.style.opacity = '0';
                document.body.appendChild(textArea);
                textArea.focus();
                textArea.select();
                
                try {
                    document.execCommand('copy');
                    copyEmailBtn.classList.add('copied');
                    copyEmailBtn.querySelector('.copy-tooltip').textContent = 'Kopyalandı!';
                    
                    setTimeout(() => {
                        copyEmailBtn.classList.remove('copied');
                        copyEmailBtn.querySelector('.copy-tooltip').textContent = 'Kopyala';
                    }, 2000);
                } catch (fallbackErr) {
                    copyEmailBtn.querySelector('.copy-tooltip').textContent = 'Hata!';
                    setTimeout(() => {
                        copyEmailBtn.querySelector('.copy-tooltip').textContent = 'Kopyala';
                    }, 2000);
                }
                
                document.body.removeChild(textArea);
            }
        });
    }

    /* --- 3. İletişim Formu Doğrulama ve Simülasyonu --- */
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameInput = document.getElementById('name').value.trim();
            const emailInput = document.getElementById('email').value.trim();
            const subjectInput = document.getElementById('subject').value;
            const messageInput = document.getElementById('message').value.trim();
            const submitBtn = contactForm.querySelector('button[type="submit"]');

            // Basit doğrulama kontrolleri
            if (!nameInput || !emailInput || !subjectInput || !messageInput) {
                showFeedback('Lütfen tüm alanları doldurun.', 'error');
                return;
            }

            if (!isValidEmail(emailInput)) {
                showFeedback('Lütfen geçerli bir e-posta adresi girin.', 'error');
                return;
            }

            if (messageInput.length < 20) {
                showFeedback('Mesaj en az 20 karakter olmalıdır.', 'error');
                return;
            }

            // Loading state
            submitBtn.disabled = true;
            submitBtn.textContent = 'Gönderiliyor...';

            // Simüle edilmiş gönderim (gerçek backend entegrasyonu için burayı değiştirin)
            setTimeout(() => {
                showFeedback('Mesajınız başarıyla iletildi. Teşekkür ederim!', 'success');
                contactForm.reset();
                
                submitBtn.disabled = false;
                submitBtn.textContent = 'Gönder';

                // 5 saniye sonra geri bildirim mesajını temizle
                setTimeout(() => {
                    formFeedback.textContent = '';
                    formFeedback.className = 'form-feedback';
                }, 5000);
            }, 1000);
        });
    }

    function showFeedback(message, type) {
        if (!formFeedback) return;
        formFeedback.textContent = message;
        formFeedback.className = `form-feedback ${type}`;
    }

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /* --- 4. Sayaç Animasyonu (Hero Stats) --- */
    const statCounters = document.querySelectorAll('.stat-value[data-count]');
    
    if (statCounters.length > 0) {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        statCounters.forEach(counter => counterObserver.observe(counter));
    }

    function animateCounter(element) {
        const target = parseInt(element.dataset.count, 10);
        const duration = 1800;
        const startTime = performance.now();
        
        const easing = (t) => t < 0.5 
            ? 2 * t * t 
            : 1 - Math.pow(-2 * t + 2, 2) / 2;

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = easing(progress);
            const current = Math.floor(0 + (target - 0) * easedProgress);
            
            element.textContent = current + (target >= 10 ? '+' : '');
            
            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.textContent = target + (target >= 10 ? '+' : '');
            }
        }
        
        requestAnimationFrame(update);
    }

    /* --- 5. Scroll Reveal Animasyonları (IntersectionObserver) --- */
    const revealElements = document.querySelectorAll('.reveal');
    
    if (revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    // Once revealed, no need to observe anymore
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => revealObserver.observe(el));
    }

    /* --- 5. Scroll Durumuna Göre Aktif Menü Linkini Güncelleme --- */
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-links a[href^="#"]');

    const activateNavItem = () => {
        let current = '';
        const scrollPosition = window.scrollY + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    };

    // Throttle scroll event for performance
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        if (!scrollTimeout) {
            scrollTimeout = setTimeout(() => {
                activateNavItem();
                scrollTimeout = null;
            }, 10);
        }
    });

    // Initial call
    activateNavItem();

    /* --- 6. Smooth Scroll Polyfill for Older Browsers --- */
    // CSS scroll-behavior: smooth handles modern browsers
    // This is a fallback for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                // Let CSS handle smooth scroll, just ensure target exists
                target.setAttribute('tabindex', '-1');
                target.focus({ preventScroll: true });
            }
        });
    });

    /* --- 7. Parallax Hero Background (Subtle) --- */
    const heroSection = document.querySelector('.hero-section');
    if (heroSection && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            const rate = scrolled * 0.15;
            heroSection.style.backgroundPositionY = `${rate}px`;
        }, { passive: true });
    }

});
