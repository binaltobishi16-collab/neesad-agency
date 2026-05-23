/**
 * Dynamic Interactions & Logic for Neesad Agency Portfolio Website
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Scroll Progress Bar & Sticky Header
    const scrollProgress = document.getElementById('scroll-progress');
    const header = document.getElementById('main-header');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        // Scroll progress
        const windowScroll = document.documentElement.scrollTop || document.body.scrollTop;
        const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolledPercentage = (windowScroll / totalHeight) * 100;
        
        if (scrollProgress) {
            scrollProgress.style.width = scrolledPercentage + '%';
        }

        // Sticky header shrinking
        if (windowScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active link highlighting on scroll
        highlightNavLink();
    });

    // Helper: Highlighting active link on scroll
    function highlightNavLink() {
        let currentSection = '';
        const sections = document.querySelectorAll('section, header');
        const scrollPosition = window.scrollY + 120; // Offset for header height

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
                currentSection = section.getAttribute('id') || '';
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === '#' && currentSection === 'hero') {
                link.classList.add('active');
            } else if (href === '#' + currentSection) {
                link.classList.add('active');
            }
        });
    }

    // 2. Mobile Menu Actions
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mainNav = document.getElementById('main-nav');
    const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');

    if (mobileMenuToggle && mainNav && mobileMenuOverlay) {
        const toggleMenu = () => {
            mobileMenuToggle.classList.toggle('active');
            mainNav.classList.toggle('active');
            mobileMenuOverlay.classList.toggle('active');
            document.body.classList.toggle('no-scroll');
        };

        mobileMenuToggle.addEventListener('click', toggleMenu);
        mobileMenuOverlay.addEventListener('click', toggleMenu);

        // Close menu when clicking navigation links
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (mainNav.classList.contains('active')) {
                    toggleMenu();
                }
            });
        });
    }

    // 3. Portfolio Showcase (Tabs & Counters)
    const tabButtons = document.querySelectorAll('.tab-btn');
    const projectPanels = document.querySelectorAll('.project-panel');

    // Function to animate numerical counters
    const animateCounters = (panel) => {
        const counters = panel.querySelectorAll('.counter');
        
        counters.forEach(counter => {
            const target = parseFloat(counter.getAttribute('data-target'));
            let current = 0;
            const duration = 1200; // Animation duration in ms
            const stepTime = 15; // Interval between steps in ms
            const step = target / (duration / stepTime);

            // Set text initial value
            counter.innerText = current;

            const updateCounter = () => {
                current += step;
                if (current < target) {
                    // Check if it has a decimal point or not
                    if (Number.isInteger(target)) {
                        counter.innerText = Math.floor(current);
                    } else {
                        counter.innerText = current.toFixed(1);
                    }
                    setTimeout(updateCounter, stepTime);
                } else {
                    counter.innerText = target;
                }
            };

            updateCounter();
        });
    };

    // Tab switcher handler
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const project = button.getAttribute('data-project');

            // Set active class on buttons
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Transition panels
            projectPanels.forEach(panel => {
                panel.classList.remove('active');
            });

            const activePanel = document.getElementById(`panel-${project}`);
            if (activePanel) {
                activePanel.classList.add('active');
                // Trigger counter animation for current tab
                animateCounters(activePanel);
            }
        });
    });

    // IntersectionObserver to animate counters on initial scroll view (first visible project)
    const initialActivePanel = document.querySelector('.project-panel.active');
    if (initialActivePanel) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters(entry.target);
                    obs.unobserve(entry.target); // Trigger only once
                }
            });
        }, { threshold: 0.25 });

        observer.observe(initialActivePanel);
    }

    // Thumbnail gallery switcher
    const thumbnailContainers = document.querySelectorAll('.project-visual');
    thumbnailContainers.forEach(container => {
        const mainImg = container.querySelector('.img-container img');
        const thumbs = container.querySelectorAll('.thumb-img');
        
        thumbs.forEach(thumb => {
            thumb.addEventListener('click', () => {
                thumbs.forEach(t => t.classList.remove('active'));
                thumb.classList.add('active');
                
                // Add fade transition on main image
                mainImg.style.opacity = '0.3';
                setTimeout(() => {
                    mainImg.src = thumb.src;
                    mainImg.alt = thumb.alt;
                    mainImg.style.opacity = '1';
                }, 150);
            });
        });
    });

    // 4. Consultation Form WhatsApp Redirection
    const consultationForm = document.getElementById('consultation-form');

    if (consultationForm) {
        consultationForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Extract form inputs
            const name = document.getElementById('client-name').value.trim();
            const phone = document.getElementById('client-phone').value.trim();
            const projectTypeSelect = document.getElementById('project-type');
            const projectTypeText = projectTypeSelect.options[projectTypeSelect.selectedIndex].text;

            // Form validation
            if (!name || !phone) {
                alert('يرجى ملء جميع الحقول المطلوبة.');
                return;
            }

            // Constructing WhatsApp message
            const agencyNumber = '967738393758';
            const introMsg = `مرحباً وكالة نيساد الإبداعية 👋\n\nلقد قمت بطلب استشارة سريعة من خلال الموقع الالكتروني، وإليك تفاصيل طلبي:\n\n👤 *الاسم:* ${name}\n📞 *رقم التواصل:* ${phone}\n💼 *الخدمة المطلوبة:* ${projectTypeText}\n\nأود البدء برحلة النمو والتسويق مع نيساد قريباً! 🚀`;

            // Encoding message for URL redirection
            const encodedText = encodeURIComponent(introMsg);
            const whatsappUrl = `https://wa.me/${agencyNumber}?text=${encodedText}`;

            // Opening WhatsApp link in a new tab
            window.open(whatsappUrl, '_blank');
        });
    }

    // Micro interactions: Smooth scrolling for local anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                return;
            }

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = header.offsetHeight;
                const offsetPosition = targetElement.offsetTop - headerHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});
