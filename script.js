document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinksContainer = document.querySelector('.nav-links');

    if (menuToggle && navLinksContainer) {
        menuToggle.addEventListener('click', () => {
            navLinksContainer.classList.toggle('show');
        });
    }



    // 3. Load More Button Interaction Stub
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', () => {
            // Simulate loading state
            const originalText = loadMoreBtn.textContent;
            loadMoreBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> جاري التحميل...';
            loadMoreBtn.style.opacity = '0.8';
            loadMoreBtn.style.cursor = 'wait';
            
            setTimeout(() => {
                // Return to normal (Here you would normally load more articles)
                const grid = document.querySelector('.media-grid');
                if (grid) {
                    const cards = grid.querySelectorAll('.media-card');
                    if (cards.length > 0) {
                        // Clone 3 cards for demonstration
                        for (let i = 0; i < 3; i++) {
                            const clone = cards[i % cards.length].cloneNode(true);
                            grid.appendChild(clone);
                        }
                    }
                }

                loadMoreBtn.innerHTML = '<i class="fa-solid fa-check"></i> تم التحميل';
                
                setTimeout(() => {
                    loadMoreBtn.textContent = originalText;
                    loadMoreBtn.style.opacity = '1';
                    loadMoreBtn.style.cursor = 'pointer';
                }, 2000);
            }, 1000);
        });
    }


    // Language Toggle Basic Logic
    const langToggle = document.querySelectorAll('.lang-toggle');
    if (langToggle.length > 0) {
        langToggle.forEach(btn => {
            btn.addEventListener('click', () => {
                const currentText = btn.textContent.trim();
                if (currentText === 'EN') {
                    btn.textContent = 'AR';
                    document.body.setAttribute('dir', 'ltr');
                } else {
                    btn.textContent = 'EN';
                    document.body.setAttribute('dir', 'rtl');
                }
            });
        });
    }

    // 5. Hero Slider Logic
    const slider = document.getElementById('hero-slider');
    const slides = document.querySelectorAll('.hero-card.slide');
    const prevBtn = document.getElementById('slider-prev');
    const nextBtn = document.getElementById('slider-next');
    const progressBars = document.querySelectorAll('.progress-bar');
    
    if (slider && slides.length > 0) {
        let currentIndex = 0;
        let slideInterval;
        
        function updateSlider(index) {
            const sliderRect = slider.getBoundingClientRect();
            const slideRect = slides[index].getBoundingClientRect();
            slider.scrollBy({
                left: slideRect.left - sliderRect.left,
                behavior: 'smooth'
            });
            
            progressBars.forEach((bar, i) => {
                if (i === index) {
                    bar.classList.add('active');
                    bar.style.animation = 'none';
                    bar.offsetHeight; /* trigger reflow */
                    bar.style.animation = null; 
                } else {
                    bar.classList.remove('active');
                }
            });
            
            currentIndex = index;
            resetInterval();
        }

        function nextSlide() {
            let nextIndex = (currentIndex + 1) % slides.length;
            updateSlider(nextIndex);
        }

        function prevSlide() {
            let prevIndex = (currentIndex - 1 + slides.length) % slides.length;
            updateSlider(prevIndex);
        }

        function resetInterval() {
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, 5000);
        }

        if(nextBtn) nextBtn.addEventListener('click', nextSlide);
        if(prevBtn) prevBtn.addEventListener('click', prevSlide);
        
        progressBars.forEach((bar, index) => {
            bar.addEventListener('click', () => updateSlider(index));
        });

        resetInterval();
    }

    // 6. Most Read Interactive Image
    const readItems = document.querySelectorAll('.read-item');
    const previewImg = document.querySelector('.preview-img');
    
    if (readItems.length > 0 && previewImg) {
        readItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                // Change background
                const newBg = item.getAttribute('data-img');
                if (newBg) {
                    previewImg.style.backgroundImage = `url('${newBg}')`;
                }
                
                // Add active state to items
                readItems.forEach(r => r.classList.remove('active'));
                item.classList.add('active');
            });
        });
    }

    // 7. Scroll to Top Button
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            // Show button after scrolling down 300px
            if (window.scrollY > 300) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 8. Smart Sticky Header
    const header = document.querySelector('.main-header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
        if (currentScroll <= 0) {
            header.classList.remove('nav-hidden');
            return;
        }

        // Scroll Down - hide header
        if (currentScroll > lastScroll && currentScroll > 80) {
            header.classList.add('nav-hidden');
        } 
        // Scroll Up - show header
        else if (currentScroll < lastScroll) {
            header.classList.remove('nav-hidden');
        }
        
        lastScroll = currentScroll <= 0 ? 0 : currentScroll; // For Mobile or negative scrolling
    });

});
