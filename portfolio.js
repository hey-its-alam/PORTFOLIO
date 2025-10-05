
        // Initialize AOS (Animate On Scroll)
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            offset: 100
        });

        // Initialize Typed.js for typing animation
        const typed = new Typed('.typing-text', {
            strings: [
                'Full Stack Developer',
                'Data Analyst',
                'Creative Problem Solver',
                'Tech Enthusiast'
            ],
            typeSpeed: 60,
            backSpeed: 30,
            backDelay: 2000,
            startDelay: 1000,
            loop: true
        });

        // DOM Elements
        const navLinks = document.querySelectorAll('.nav-link');
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        const sections = document.querySelectorAll('.section');

        // Mobile Navigation Toggle
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.querySelector('i').classList.toggle('fa-bars');
            hamburger.querySelector('i').classList.toggle('fa-times');
        });

        // keyboard accessibility: toggle on Enter/Space
        hamburger.setAttribute('tabindex', '0');
        hamburger.setAttribute('role', 'button');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                hamburger.click();
            }
        });
        // update aria-expanded when toggling
        const updateAria = () => {
            const expanded = navMenu.classList.contains('active');
            hamburger.setAttribute('aria-expanded', expanded ? 'true' : 'false');
        };
        // call updateAria after click and link close
        hamburger.addEventListener('click', updateAria);

        // Close mobile menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.querySelector('i').classList.add('fa-bars');
                hamburger.querySelector('i').classList.remove('fa-times');
                updateAria();
            });
        });

        // Smooth Scrolling
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                window.scrollTo({
                    top: targetSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            });
        });

        // Sticky Navbar
        window.addEventListener('scroll', () => {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 50) {
                navbar.style.padding = '10px 0';
                navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.2)';
                navbar.style.background = 'rgba(15, 15, 27, 0.95)';
            } else {
                navbar.style.padding = '20px 0';
                navbar.style.boxShadow = 'none';
                navbar.style.background = 'rgba(15, 15, 27, 0.8)';
            }
        });

        // Enhanced Particles.js Configuration
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 100,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: "#8a2be2"
                },
                shape: {
                    type: "circle",
                    stroke: {
                        width: 0,
                        color: "#000000"
                    },
                    polygon: {
                        nb_sides: 5
                    }
                },
                opacity: {
                    value: 0.6,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 1,
                        opacity_min: 0.1,
                        sync: false
                    }
                },
                size: {
                    value: 4,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 2,
                        size_min: 0.1,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 120,
                    color: "#00c9ff",
                    opacity: 0.3,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: "none",
                    random: true,
                    straight: false,
                    out_mode: "out",
                    bounce: false,
                    attract: {
                        enable: true,
                        rotateX: 600,
                        rotateY: 1200
                    }
                }
            },
            interactivity: {
                detect_on: "canvas",
                events: {
                    onhover: {
                        enable: true,
                        mode: "grab"
                    },
                    onclick: {
                        enable: true,
                        mode: "push"
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 140,
                        line_linked: {
                            opacity: 0.8
                        }
                    },
                    bubble: {
                        distance: 200,
                        size: 40,
                        duration: 2,
                        opacity: 0.8,
                        speed: 3
                    },
                    repulse: {
                        distance: 100,
                        duration: 0.4
                    },
                    push: {
                        particles_nb: 4
                    },
                    remove: {
                        particles_nb: 2
                    }
                }
            },
            retina_detect: true
        });

        // Form Submission
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                // Get form values
                const name = document.getElementById('name').value;
                const email = document.getElementById('email').value;
                const message = document.getElementById('message').value;
                
                // Show success message
                const btn = contactForm.querySelector('.btn-primary');
                const originalText = btn.textContent;
                btn.textContent = 'Sending...';
                btn.disabled = true;
                
                // Simulate sending
                setTimeout(() => {
                    alert(`Thank you, ${name}! Your message has been sent successfully.`);
                    btn.textContent = originalText;
                    btn.disabled = false;
                    contactForm.reset();
                }, 1500);
            });
        }

        // Dynamic Color Accent
        function changeAccentColor() {
            const colors = [
                { primary: '#8a2be2', secondary: '#00c9ff', accent: '#ff2a6d' },
                { primary: '#ff2a6d', secondary: '#05d9e8', accent: '#ffd166' },
                { primary: '#d90429', secondary: '#5390d9', accent: '#ef233c' },
                { primary: '#6a040f', secondary: '#e85d04', accent: '#ffba08' }
            ];
            
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            
            document.documentElement.style.setProperty('--primary', randomColor.primary);
            document.documentElement.style.setProperty('--primary-light', randomColor.primary);
            document.documentElement.style.setProperty('--secondary', randomColor.secondary);
            document.documentElement.style.setProperty('--accent', randomColor.accent);
        }

        // Change accent color every 3 seconds
        setInterval(changeAccentColor, 3000);

        // Initialize with a random color
        changeAccentColor();
 