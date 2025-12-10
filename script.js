// ================================
// PARTICLES BACKGROUND
// ================================
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;

    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (15 + Math.random() * 10) + 's';
        particle.style.opacity = Math.random() * 0.5 + 0.1;
        particle.style.width = (2 + Math.random() * 4) + 'px';
        particle.style.height = particle.style.width;
        particlesContainer.appendChild(particle);
    }
}

// ================================
// COUNTDOWN TIMER
// ================================
function startCountdown() {
    const countdownEl = document.getElementById('countdown');
    if (!countdownEl) return;

    // Set countdown for end of day
    const now = new Date();
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    function updateCountdown() {
        const now = new Date();
        const diff = endOfDay - now;

        if (diff <= 0) {
            countdownEl.textContent = '00:00:00';
            return;
        }

        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        countdownEl.textContent =
            String(hours).padStart(2, '0') + ':' +
            String(minutes).padStart(2, '0') + ':' +
            String(seconds).padStart(2, '0');
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// ================================
// COUNTER ANIMATION
// ================================
function animateCounters() {
    const counters = document.querySelectorAll('.counter');

    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };

        // Start animation when element is in view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(counter);
    });
}

// ================================
// SCROLL ANIMATIONS (AOS-like)
// ================================
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('[data-aos]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-aos-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('aos-animate');
                }, delay);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(el => {
        el.classList.add('aos-init');
        observer.observe(el);
    });
}

// Add AOS styles dynamically
function addAOSStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .aos-init {
            opacity: 0;
            transition: opacity 0.6s ease, transform 0.6s ease;
        }

        .aos-init[data-aos="fade-up"] {
            transform: translateY(50px);
        }

        .aos-init[data-aos="fade-down"] {
            transform: translateY(-50px);
        }

        .aos-init[data-aos="fade-left"] {
            transform: translateX(50px);
        }

        .aos-init[data-aos="fade-right"] {
            transform: translateX(-50px);
        }

        .aos-init[data-aos="zoom-in"] {
            transform: scale(0.9);
        }

        .aos-animate {
            opacity: 1 !important;
            transform: translateY(0) translateX(0) scale(1) !important;
        }
    `;
    document.head.appendChild(style);
}

// ================================
// FAQ ACCORDION
// ================================
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });

            // Toggle current item
            item.classList.toggle('active');
        });
    });
}

// ================================
// SMOOTH SCROLL
// ================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ================================
// FORM HANDLING
// ================================
function initForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const submitBtn = form.querySelector('.btn-submit');
        const originalText = submitBtn.innerHTML;

        // Show loading state
        submitBtn.innerHTML = `
            <svg class="spinner" width="24" height="24" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" fill="none" stroke-dasharray="30 70" style="animation: spin 1s linear infinite;"/>
            </svg>
            <span>Enviando...</span>
        `;
        submitBtn.disabled = true;

        // Simulate form submission
        setTimeout(() => {
            // Get form data
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());

            // Create WhatsApp message
            const message = `Olá! Vim pelo site e gostaria de um orçamento.

*Nome:* ${data.nome}
*E-mail:* ${data.email}
*Telefone:* ${data.telefone}
*Nicho:* ${data.nicho}
*Mensagem:* ${data.mensagem || 'Não informado'}`;

            // Encode message for WhatsApp URL
            const encodedMessage = encodeURIComponent(message);
            const whatsappUrl = `https://wa.me/5511999999999?text=${encodedMessage}`;

            // Show success message
            submitBtn.innerHTML = `
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20 6L9 17l-5-5"/>
                </svg>
                <span>Enviado com sucesso!</span>
            `;
            submitBtn.style.background = 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)';

            // Reset form
            form.reset();

            // Open WhatsApp
            setTimeout(() => {
                window.open(whatsappUrl, '_blank');

                // Reset button after delay
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.background = '';
                    submitBtn.disabled = false;
                }, 3000);
            }, 1000);

        }, 2000);
    });

    // Add spinner animation
    const spinnerStyle = document.createElement('style');
    spinnerStyle.textContent = `
        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
        .spinner {
            animation: spin 1s linear infinite;
        }
    `;
    document.head.appendChild(spinnerStyle);
}

// ================================
// NAVBAR SCROLL EFFECT
// ================================
function initNavScroll() {
    const nav = document.querySelector('.nav');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            nav.style.background = 'rgba(10, 10, 15, 0.95)';
            nav.style.backdropFilter = 'blur(20px)';
            nav.style.boxShadow = '0 2px 20px rgba(0,0,0,0.3)';
        } else {
            nav.style.background = 'transparent';
            nav.style.backdropFilter = 'none';
            nav.style.boxShadow = 'none';
        }

        lastScroll = currentScroll;
    });
}

// ================================
// TYPING EFFECT (Optional Enhancement)
// ================================
function initTypingEffect() {
    const highlight = document.querySelector('.hero-title .highlight');
    if (!highlight) return;

    const words = ['Espantando', 'Perdendo', 'Afastando'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let isPaused = false;

    function type() {
        const currentWord = words[wordIndex];

        if (isPaused) {
            setTimeout(type, 2000);
            isPaused = false;
            isDeleting = true;
            return;
        }

        if (isDeleting) {
            highlight.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            highlight.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentWord.length) {
            isPaused = true;
            typeSpeed = 100;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    // Start after initial animation
    setTimeout(type, 3000);
}

// ================================
// MOUSE PARALLAX EFFECT
// ================================
function initParallax() {
    const hero = document.querySelector('.hero');
    const mockup = document.querySelector('.mockup-container');
    const floatCards = document.querySelectorAll('.float-card');

    if (!hero || !mockup) return;

    hero.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        const { width, height } = hero.getBoundingClientRect();

        const xPercent = (clientX / width - 0.5) * 2;
        const yPercent = (clientY / height - 0.5) * 2;

        mockup.style.transform = `translateY(-50%) perspective(1000px) rotateY(${xPercent * 5}deg) rotateX(${-yPercent * 5}deg)`;

        floatCards.forEach((card, index) => {
            const factor = (index + 1) * 5;
            card.style.transform = `translate(${xPercent * factor}px, ${yPercent * factor}px)`;
        });
    });

    hero.addEventListener('mouseleave', () => {
        mockup.style.transform = 'translateY(-50%)';
        floatCards.forEach(card => {
            card.style.transform = 'translate(0, 0)';
        });
    });
}

// ================================
// SCROLL PROGRESS BAR
// ================================
function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.innerHTML = '<div class="scroll-progress-bar"></div>';
    document.body.appendChild(progressBar);

    const style = document.createElement('style');
    style.textContent = `
        .scroll-progress {
            position: fixed;
            top: 44px;
            left: 0;
            width: 100%;
            height: 3px;
            background: rgba(255,255,255,0.1);
            z-index: 9999;
        }
        .scroll-progress-bar {
            height: 100%;
            background: linear-gradient(90deg, #667eea, #f093fb);
            width: 0%;
            transition: width 0.1s ease;
        }
    `;
    document.head.appendChild(style);

    const bar = progressBar.querySelector('.scroll-progress-bar');

    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (window.pageYOffset / windowHeight) * 100;
        bar.style.width = progress + '%';
    });
}

// ================================
// LAZY LOAD IMAGES
// ================================
function initLazyLoad() {
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// ================================
// PRICING CARD HOVER EFFECTS
// ================================
function initPricingEffects() {
    const pricingCards = document.querySelectorAll('.pricing-card');

    pricingCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            pricingCards.forEach(c => {
                if (c !== this && !c.classList.contains('featured')) {
                    c.style.opacity = '0.6';
                    c.style.transform = 'scale(0.98)';
                }
            });
        });

        card.addEventListener('mouseleave', function() {
            pricingCards.forEach(c => {
                c.style.opacity = '1';
                c.style.transform = '';
            });
        });
    });
}

// ================================
// TESTIMONIAL SLIDER (if needed)
// ================================
function initTestimonialSlider() {
    // Auto-rotate testimonials if there are multiple
    const testimonials = document.querySelectorAll('.result-card:not(.featured)');
    if (testimonials.length < 2) return;

    let currentIndex = 0;

    setInterval(() => {
        testimonials.forEach((t, i) => {
            t.style.opacity = i === currentIndex ? '1' : '0.5';
            t.style.transform = i === currentIndex ? 'scale(1.02)' : 'scale(1)';
        });
        currentIndex = (currentIndex + 1) % testimonials.length;
    }, 4000);
}

// ================================
// EXIT INTENT POPUP
// ================================
function initExitIntent() {
    let shown = false;

    document.addEventListener('mouseout', (e) => {
        if (shown) return;
        if (e.clientY < 10 && e.relatedTarget === null) {
            shown = true;
            showExitPopup();
        }
    });
}

function showExitPopup() {
    const popup = document.createElement('div');
    popup.className = 'exit-popup';
    popup.innerHTML = `
        <div class="exit-popup-overlay"></div>
        <div class="exit-popup-content">
            <button class="exit-popup-close">&times;</button>
            <h2>Espera! 🛑</h2>
            <p>Antes de ir, que tal um <strong>desconto exclusivo de 15%</strong> no seu site?</p>
            <p class="exit-popup-code">Use o código: <strong>SAINDO15</strong></p>
            <a href="#contato" class="exit-popup-btn">QUERO MEU DESCONTO</a>
            <p class="exit-popup-note">Válido apenas nas próximas 24 horas!</p>
        </div>
    `;
    document.body.appendChild(popup);

    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .exit-popup {
            position: fixed;
            inset: 0;
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: fadeIn 0.3s ease;
        }
        .exit-popup-overlay {
            position: absolute;
            inset: 0;
            background: rgba(0,0,0,0.8);
        }
        .exit-popup-content {
            position: relative;
            background: linear-gradient(135deg, #1a1a2e 0%, #16161a 100%);
            border: 2px solid #667eea;
            border-radius: 25px;
            padding: 50px;
            max-width: 500px;
            text-align: center;
            animation: scaleIn 0.3s ease;
        }
        .exit-popup-close {
            position: absolute;
            top: 15px;
            right: 20px;
            background: none;
            border: none;
            color: #999;
            font-size: 30px;
            cursor: pointer;
            transition: color 0.3s;
        }
        .exit-popup-close:hover {
            color: #fff;
        }
        .exit-popup-content h2 {
            font-size: 32px;
            margin-bottom: 15px;
        }
        .exit-popup-content p {
            color: #9999aa;
            margin-bottom: 15px;
        }
        .exit-popup-code {
            background: rgba(102, 126, 234, 0.2);
            border: 1px dashed #667eea;
            border-radius: 10px;
            padding: 15px;
            font-size: 20px !important;
            color: #fff !important;
        }
        .exit-popup-btn {
            display: inline-block;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 18px 40px;
            border-radius: 50px;
            text-decoration: none;
            font-weight: 700;
            margin-top: 20px;
            transition: transform 0.3s, box-shadow 0.3s;
        }
        .exit-popup-btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);
        }
        .exit-popup-note {
            font-size: 13px !important;
            margin-top: 15px !important;
            color: #f093fb !important;
        }
        @keyframes scaleIn {
            from { transform: scale(0.8); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
        }
    `;
    document.head.appendChild(style);

    // Close handlers
    popup.querySelector('.exit-popup-close').addEventListener('click', () => {
        popup.remove();
    });

    popup.querySelector('.exit-popup-overlay').addEventListener('click', () => {
        popup.remove();
    });

    popup.querySelector('.exit-popup-btn').addEventListener('click', () => {
        popup.remove();
    });
}

// ================================
// SOCIAL PROOF NOTIFICATION
// ================================
function initSocialProof() {
    const notifications = [
        { name: 'Carlos M.', city: 'São Paulo', action: 'acabou de solicitar um orçamento' },
        { name: 'Fernanda L.', city: 'Rio de Janeiro', action: 'fechou um site Professional' },
        { name: 'Ricardo S.', city: 'Belo Horizonte', action: 'está visualizando os planos' },
        { name: 'Amanda P.', city: 'Curitiba', action: 'acabou de solicitar um orçamento' },
        { name: 'Bruno T.', city: 'Salvador', action: 'fechou um site Enterprise' },
    ];

    function showNotification() {
        const notification = notifications[Math.floor(Math.random() * notifications.length)];
        const notif = document.createElement('div');
        notif.className = 'social-proof-notif';
        notif.innerHTML = `
            <div class="spn-avatar">${notification.name.charAt(0)}</div>
            <div class="spn-content">
                <strong>${notification.name}</strong> de ${notification.city}
                <span>${notification.action}</span>
            </div>
            <span class="spn-time">Agora</span>
        `;
        document.body.appendChild(notif);

        // Add styles if not exist
        if (!document.querySelector('#social-proof-styles')) {
            const style = document.createElement('style');
            style.id = 'social-proof-styles';
            style.textContent = `
                .social-proof-notif {
                    position: fixed;
                    bottom: 100px;
                    left: 30px;
                    background: #1a1a2e;
                    border: 1px solid rgba(255,255,255,0.1);
                    border-radius: 15px;
                    padding: 15px 20px;
                    display: flex;
                    align-items: center;
                    gap: 15px;
                    box-shadow: 0 10px 40px rgba(0,0,0,0.3);
                    z-index: 998;
                    animation: slideInLeft 0.5s ease, fadeOut 0.5s ease 4.5s forwards;
                    max-width: 350px;
                }
                .spn-avatar {
                    width: 45px;
                    height: 45px;
                    background: linear-gradient(135deg, #667eea, #764ba2);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: 700;
                    font-size: 18px;
                }
                .spn-content {
                    flex: 1;
                }
                .spn-content strong {
                    display: block;
                    font-size: 14px;
                }
                .spn-content span {
                    font-size: 13px;
                    color: #9999aa;
                }
                .spn-time {
                    font-size: 12px;
                    color: #43e97b;
                }
                @keyframes slideInLeft {
                    from { transform: translateX(-100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes fadeOut {
                    to { opacity: 0; transform: translateX(-20px); }
                }
            `;
            document.head.appendChild(style);
        }

        setTimeout(() => notif.remove(), 5000);
    }

    // Show first notification after 10 seconds, then every 30-60 seconds
    setTimeout(() => {
        showNotification();
        setInterval(showNotification, 30000 + Math.random() * 30000);
    }, 10000);
}

// ================================
// EXCLUSIVE OFFER COUNTDOWN (2 HOURS)
// ================================
function startOfferCountdown() {
    const hoursEl = document.getElementById('offer-hours');
    const minutesEl = document.getElementById('offer-minutes');
    const secondsEl = document.getElementById('offer-seconds');

    if (!hoursEl || !minutesEl || !secondsEl) return;

    // Get or set expiration time in localStorage
    let expirationTime = localStorage.getItem('offerExpiration');

    if (!expirationTime) {
        // Set 2 hours from now
        expirationTime = new Date().getTime() + (2 * 60 * 60 * 1000);
        localStorage.setItem('offerExpiration', expirationTime);
    }

    function updateOfferCountdown() {
        const now = new Date().getTime();
        const diff = expirationTime - now;

        if (diff <= 0) {
            hoursEl.textContent = '00';
            minutesEl.textContent = '00';
            secondsEl.textContent = '00';

            // Reset timer for demo purposes
            localStorage.removeItem('offerExpiration');
            return;
        }

        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        hoursEl.textContent = String(hours).padStart(2, '0');
        minutesEl.textContent = String(minutes).padStart(2, '0');
        secondsEl.textContent = String(seconds).padStart(2, '0');
    }

    updateOfferCountdown();
    setInterval(updateOfferCountdown, 1000);
}

// ================================
// EXPRESS FORM HANDLING
// ================================
function initExpressForm() {
    const expressForm = document.getElementById('expressForm');
    if (!expressForm) return;

    expressForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const submitBtn = expressForm.querySelector('.express-submit');
        const originalText = submitBtn.innerHTML;

        // Show loading state
        submitBtn.innerHTML = `
            <svg class="spinner" width="24" height="24" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" fill="none" stroke-dasharray="30 70"/>
            </svg>
            <span>Garantindo sua vaga...</span>
        `;
        submitBtn.disabled = true;

        // Simulate processing
        setTimeout(() => {
            // Get form data
            const formData = new FormData(expressForm);
            const data = Object.fromEntries(formData.entries());

            // Create WhatsApp message for R$ 397 offer
            const message = `🔥 QUERO A OFERTA DE R$ 397!

*Nome:* ${data.nome}
*WhatsApp:* ${data.whatsapp}
*E-mail:* ${data.email}

Vi a oferta exclusiva da Landing Page Express por R$ 397 e quero garantir minha vaga!`;

            // Encode message for WhatsApp URL
            const encodedMessage = encodeURIComponent(message);
            const whatsappUrl = `https://wa.me/5511999999999?text=${encodedMessage}`;

            // Show success
            submitBtn.innerHTML = `
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20 6L9 17l-5-5"/>
                </svg>
                <span>Vaga Garantida!</span>
            `;
            submitBtn.style.background = 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)';

            // Reset form
            expressForm.reset();

            // Show celebration
            showCelebration();

            // Open WhatsApp
            setTimeout(() => {
                window.open(whatsappUrl, '_blank');

                // Reset button
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.background = '';
                    submitBtn.disabled = false;
                }, 3000);
            }, 1500);

        }, 2000);
    });
}

// ================================
// CELEBRATION EFFECT
// ================================
function showCelebration() {
    const celebration = document.createElement('div');
    celebration.className = 'celebration-overlay';
    celebration.innerHTML = `
        <div class="celebration-content">
            <div class="celebration-icon">🎉</div>
            <h3>Parabéns!</h3>
            <p>Sua vaga foi reservada com sucesso!</p>
            <p class="celebration-sub">Redirecionando para o WhatsApp...</p>
        </div>
    `;
    document.body.appendChild(celebration);

    // Create confetti
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.animationDelay = Math.random() * 2 + 's';
        confetti.style.backgroundColor = ['#667eea', '#f093fb', '#43e97b', '#feca57', '#ff6b6b'][Math.floor(Math.random() * 5)];
        celebration.appendChild(confetti);
    }

    // Add styles
    if (!document.querySelector('#celebration-styles')) {
        const style = document.createElement('style');
        style.id = 'celebration-styles';
        style.textContent = `
            .celebration-overlay {
                position: fixed;
                inset: 0;
                background: rgba(0,0,0,0.9);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10001;
                animation: fadeIn 0.3s ease;
            }
            .celebration-content {
                text-align: center;
                z-index: 2;
            }
            .celebration-icon {
                font-size: 80px;
                animation: bounce 0.5s ease infinite;
            }
            .celebration-content h3 {
                font-size: 36px;
                margin: 20px 0 10px;
                background: linear-gradient(135deg, #43e97b, #38f9d7);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
            }
            .celebration-content p {
                font-size: 18px;
                color: #fff;
            }
            .celebration-sub {
                font-size: 14px !important;
                color: #999 !important;
                margin-top: 10px;
            }
            .confetti {
                position: absolute;
                width: 10px;
                height: 10px;
                top: -10px;
                animation: confettiFall 3s linear forwards;
            }
            @keyframes confettiFall {
                to {
                    transform: translateY(100vh) rotate(720deg);
                    opacity: 0;
                }
            }
            @keyframes bounce {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.2); }
            }
        `;
        document.head.appendChild(style);
    }

    // Remove after animation
    setTimeout(() => celebration.remove(), 4000);
}

// ================================
// SPOTS COUNTER (Decreasing)
// ================================
function initSpotsCounter() {
    const spotsEl = document.querySelector('.spots-left');
    if (!spotsEl) return;

    // Get or set spots in localStorage
    let spots = localStorage.getItem('availableSpots');

    if (!spots) {
        spots = 11;
        localStorage.setItem('availableSpots', spots);
    }

    spotsEl.textContent = spots + ' vagas';

    // Randomly decrease spots occasionally
    setInterval(() => {
        spots = parseInt(localStorage.getItem('availableSpots'));
        if (spots > 3 && Math.random() > 0.7) {
            spots--;
            localStorage.setItem('availableSpots', spots);
            spotsEl.textContent = spots + ' vagas';

            // Flash effect
            spotsEl.style.animation = 'none';
            spotsEl.offsetHeight; // Trigger reflow
            spotsEl.style.animation = 'spotFlash 0.5s ease';
        }
    }, 30000); // Check every 30 seconds

    // Add flash animation
    if (!document.querySelector('#spots-styles')) {
        const style = document.createElement('style');
        style.id = 'spots-styles';
        style.textContent = `
            @keyframes spotFlash {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.3); color: #feca57; }
            }
        `;
        document.head.appendChild(style);
    }
}

// ================================
// ANTICIPATION REVEAL ANIMATION
// ================================
function initAnticipationReveal() {
    const offerSection = document.querySelector('.exclusive-offer-section');
    if (!offerSection) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add dramatic reveal class
                offerSection.classList.add('revealed');

                // Play sound effect (optional - commented out)
                // const audio = new Audio('reveal-sound.mp3');
                // audio.volume = 0.3;
                // audio.play();

                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    observer.observe(offerSection);
}

// ================================
// INITIALIZE EVERYTHING
// ================================
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    startCountdown();
    startOfferCountdown();
    animateCounters();
    addAOSStyles();
    initScrollAnimations();
    initFAQ();
    initSmoothScroll();
    initForm();
    initExpressForm();
    initNavScroll();
    initParallax();
    initScrollProgress();
    initLazyLoad();
    initPricingEffects();
    initExitIntent();
    initSocialProof();
    initSpotsCounter();
    initAnticipationReveal();
    // initTypingEffect(); // Uncomment if you want the typing effect
});

// Log ready state
console.log('🚀 Landing Page loaded successfully!');
