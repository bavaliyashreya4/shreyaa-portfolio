document.addEventListener("DOMContentLoaded", () => {
    // --------------------------------------------------------
    // 1. Lenis Smooth Scrolling - Ultra Premium Feel
    // --------------------------------------------------------
    const lenis = new Lenis({
        duration: 2.2, // Slower, more floaty duration
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 0.8, // Less sensitive for a heavier, premium feel
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    gsap.registerPlugin(ScrollTrigger);
    
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0, 0);

    // Reduced motion check
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // --------------------------------------------------------
    // 2. Cursor Aura (Native Cursor trailing glow)
    // --------------------------------------------------------
    const aura = document.querySelector('.cursor-aura');
    let isAuraVisible = false;

    if (!prefersReducedMotion && aura) {
        let mouseX = 0, mouseY = 0;
        
        const xTo = gsap.quickTo(aura, "left", {duration: 1.2, ease: "power4.out"});
        const yTo = gsap.quickTo(aura, "top", {duration: 1.2, ease: "power4.out"});
        
        window.addEventListener("mousemove", (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            xTo(mouseX);
            yTo(mouseY);
            
            if (!isAuraVisible) {
                gsap.to(aura, {opacity: 1, duration: 2, ease: "power2.out"});
                isAuraVisible = true;
            }
        });
    }

    // --------------------------------------------------------
    // 3. Magnetic Buttons
    // --------------------------------------------------------
    const magneticBtns = document.querySelectorAll('.magnetic-btn');
    
    if (!prefersReducedMotion) {
        magneticBtns.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                // Very subtle movement
                gsap.to(btn, {
                    x: x * 0.15,
                    y: y * 0.15,
                    duration: 1,
                    ease: "expo.out"
                });
            });

            btn.addEventListener('mouseleave', () => {
                gsap.to(btn, {
                    x: 0,
                    y: 0,
                    duration: 1.5,
                    ease: "elastic.out(1, 0.5)" // Extremely soft elastic
                });
            });
        });
    }

    // --------------------------------------------------------
    // 4. Initial Setup (Unhide elements for GSAP)
    // --------------------------------------------------------
    gsap.set('.split-text, .animate-fade-up, .animate-stagger-up p, .list-item-stagger, .sequence-item', {
        visibility: 'visible',
        opacity: 0
    });
    gsap.set('.final-actions, .final-footer', { opacity: 0 });

    // --------------------------------------------------------
    // 5. Intro Sequence - Cinematic Opening
    // --------------------------------------------------------
    lenis.stop();

    const introTitleSplit = new SplitType('.intro-title', { types: 'chars' });
    gsap.set(introTitleSplit.chars, { opacity: 0, y: 30 });
    
    const introTl = gsap.timeline({
        onComplete: () => {
            lenis.start();
        }
    });

    introTl.to(introTitleSplit.chars, {
        opacity: 1,
        y: 0,
        duration: 2.5, // Extremely slow and confident
        stagger: 0.08,
        ease: "expo.out",
        delay: 1 // Long breath of black screen
    })
    .to('.intro-section', {
        duration: 1.5 // Let the user absorb the name before scrolling is allowed
    });

    // --------------------------------------------------------
    // 6. Typography & Reveal Animations
    // --------------------------------------------------------
    
    document.querySelectorAll('.animate-fade-up').forEach(el => {
        ScrollTrigger.create({
            trigger: el,
            start: "top 90%",
            animation: gsap.fromTo(el, 
                { opacity: 0, y: 40 },
                { opacity: 1, y: 0, duration: 2, ease: "expo.out" }
            )
        });
    });

    document.querySelectorAll('.animate-stagger-up').forEach(block => {
        const pTags = block.querySelectorAll('p');
        ScrollTrigger.create({
            trigger: block,
            start: "top 90%",
            animation: gsap.fromTo(pTags,
                { opacity: 0, y: 40 },
                { opacity: 1, y: 0, duration: 2, stagger: 0.3, ease: "expo.out" }
            )
        });
    });

    ScrollTrigger.create({
        trigger: '.elegant-list',
        start: "top 85%",
        animation: gsap.fromTo('.list-item-stagger',
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 1.5, stagger: 0.15, ease: "expo.out" }
        )
    });

    document.querySelectorAll('.split-text').forEach(el => {
        const isProjectTitle = el.classList.contains('project-title');
        const splitType = isProjectTitle ? 'chars, words' : 'lines, words';
        
        const textSplit = new SplitType(el, { types: splitType });
        const targets = isProjectTitle ? textSplit.chars : textSplit.lines;
        
        ScrollTrigger.create({
            trigger: el,
            start: "top 90%",
            animation: gsap.fromTo(targets,
                { opacity: 0, y: 50 },
                { opacity: 1, y: 0, duration: 2, stagger: 0.08, ease: "expo.out" }
            )
        });
    });

    // Subtle Parallax for important words (.slow-text)
    if (!prefersReducedMotion) {
        document.querySelectorAll('.slow-text').forEach(el => {
            gsap.to(el, {
                y: -30,
                ease: "none",
                scrollTrigger: {
                    trigger: el,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1.5
                }
            });
        });
    }

    document.querySelectorAll('.oversize-transition').forEach(el => {
        gsap.fromTo(el, 
            { x: '10%' },
            { 
                x: '-35%', 
                ease: "none",
                scrollTrigger: {
                    trigger: el,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1.5 // Smoother scrub
                }
            }
        );
    });

    // --------------------------------------------------------
    // 7. Project Worlds (Backgrounds, Sequences, Progress)
    // --------------------------------------------------------
    const chapters = document.querySelectorAll('.chapter');
    const progressEl = document.querySelector('.progress-indicator');
    const progressNum = document.querySelector('.progress-num');
    const progressName = document.querySelector('.progress-name');

    ScrollTrigger.create({
        trigger: '#introduction',
        start: "top center",
        onEnter: () => gsap.to(progressEl, { opacity: 1, duration: 2, ease: "power2.out" }),
        onLeaveBack: () => gsap.to(progressEl, { opacity: 0, duration: 1, ease: "power2.out" })
    });

    chapters.forEach(chapter => {
        const bgColor = chapter.getAttribute('data-color');
        const projIndex = chapter.getAttribute('data-project-index');
        const projName = chapter.getAttribute('data-project-name');

        if (bgColor || projIndex) {
            ScrollTrigger.create({
                trigger: chapter,
                start: "top 55%", 
                end: "bottom 55%",
                onEnter: () => updateAtmosphere(bgColor, projIndex, projName),
                onEnterBack: () => updateAtmosphere(bgColor, projIndex, projName)
            });
        }

        if (chapter.classList.contains('project-world')) {
            const sequenceItems = chapter.querySelectorAll('.sequence-item');
            
            sequenceItems.forEach(item => {
                ScrollTrigger.create({
                    trigger: item,
                    start: "top 90%",
                    animation: gsap.fromTo(item,
                        { opacity: 0, y: 50 }, 
                        { opacity: 1, y: 0, duration: 2.5, ease: "expo.out" }
                    )
                });
            });
        }
    });

    function updateAtmosphere(color, index, name) {
        if (color) {
            gsap.to('body', {
                backgroundColor: color,
                duration: 1.8, // Extremely slow, breathing color change
                ease: "sine.inOut"
            });
        }
        if (index && name) {
            progressNum.textContent = `${index} / 05`;
            progressName.textContent = name;
        }
    }

    // --------------------------------------------------------
    // 8. Final Experience
    // --------------------------------------------------------
    const finalChapter = document.querySelector('.final-chapter');
    const massiveHeadline = document.querySelector('.massive-headline');
    
    gsap.set(massiveHeadline, { scale: 0.85, opacity: 0.3 });
    
    const finalTl = gsap.timeline({
        scrollTrigger: {
            trigger: finalChapter,
            start: "top center",
            end: "bottom bottom",
            scrub: 1.5,
            onUpdate: (self) => {
                if (self.progress > 0.85) {
                    gsap.to('.final-actions', { opacity: 1, duration: 1.5, ease: "power2.out" });
                    gsap.to('.final-footer', { opacity: 1, duration: 1.5, delay: 0.5, ease: "power2.out" });
                } else if (self.progress < 0.75) {
                    gsap.to('.final-actions, .final-footer', { opacity: 0, duration: 1, ease: "power2.out" });
                }
            }
        }
    });

    finalTl.to(massiveHeadline, {
        scale: 1,
        opacity: 1,
        ease: "none"
    });

    // --------------------------------------------------------
    // 9. Contact Form Modal & Submission
    // --------------------------------------------------------
    const openContactBtn = document.getElementById('openContactBtn');
    const closeContactBtn = document.getElementById('closeContactBtn');
    const contactModal = document.getElementById('contactModal');
    const modalBackdrop = document.getElementById('modalBackdrop');
    const contactForm = document.getElementById('web3ContactForm');
    const formResult = document.getElementById('formResult');
    const submitText = document.getElementById('submitText');

    function openModal() {
        if(contactModal) contactModal.classList.add('active');
        lenis.stop(); // Stop scrolling while modal is open
    }

    function closeModal() {
        if(contactModal) contactModal.classList.remove('active');
        lenis.start(); // Resume scrolling
        // Reset form
        setTimeout(() => {
            if(contactForm) contactForm.reset();
            if(formResult) formResult.textContent = '';
            if(submitText) submitText.textContent = 'Send Message';
        }, 500);
    }

    if (openContactBtn) openContactBtn.addEventListener('click', openModal);
    if (closeContactBtn) closeContactBtn.addEventListener('click', closeModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(contactForm);
            
            submitText.textContent = 'Sending...';
            
            fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            })
            .then(async (response) => {
                let json = await response.json();
                if (response.status == 200) {
                    formResult.textContent = 'Message sent successfully!';
                    formResult.style.color = '#4CAF50';
                    submitText.textContent = 'Sent!';
                    setTimeout(() => {
                        closeModal();
                    }, 2000);
                } else {
                    console.log(response);
                    formResult.textContent = json.message || 'Something went wrong!';
                    formResult.style.color = '#F44336';
                    submitText.textContent = 'Try Again';
                }
            })
            .catch(error => {
                console.log(error);
                formResult.textContent = 'Something went wrong!';
                formResult.style.color = '#F44336';
                submitText.textContent = 'Try Again';
            });
        });
    }
});
