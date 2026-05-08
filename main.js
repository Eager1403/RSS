// ===== RUHUWIKO SECONDARY SCHOOL - MAIN JAVASCRIPT FILE =====

// ===== GLOBAL VARIABLES =====
let currentSlide = 0;
let isDarkMode = false;
let currentLanguage = 'en';
let isSearchOpen = false;

// ===== INTERSECTION OBSERVER FOR SCROLL ANIMATIONS =====
const scrollObserverOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Handle staggered animations
            if (entry.target.classList.contains('stagger-children')) {
                const children = entry.target.children;
                Array.from(children).forEach((child, index) => {
                    setTimeout(() => {
                        child.classList.add('visible');
                    }, index * 100);
                });
            }
        }
    });
}, scrollObserverOptions);

// ===== PARALLAX SCROLL EFFECT =====
const parallaxElements = document.querySelectorAll('.parallax-slow, .parallax-medium, .parallax-fast');

function updateParallax() {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    
    parallaxElements.forEach(element => {
        const speed = element.classList.contains('parallax-slow') ? 0.2 : 
                     element.classList.contains('parallax-medium') ? 0.5 : 0.8;
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
    });
}

// ===== INITIALIZE SCROLL ANIMATIONS =====
function initializeScrollAnimations() {
    // Observe all scroll animation elements
    const animatedElements = document.querySelectorAll(
        '.scroll-animate, .scroll-animate-left, .scroll-animate-right, ' +
        '.scroll-animate-scale, .scroll-animate-rotate, .scroll-animate-fade, ' +
        '.stagger-children'
    );
    
    animatedElements.forEach(element => {
        scrollObserver.observe(element);
    });
    
    // Initialize parallax
    window.addEventListener('scroll', updateParallax);
    
    // Add scroll-based navigation effects
    handleScrollEffects();
}

// ===== SCROLL-BASED NAVIGATION EFFECTS =====
function handleScrollEffects() {
    const mainNav = document.querySelector('.main-nav');
    const backToTop = document.querySelector('.back-to-top');
    
    window.addEventListener('scroll', () => {
        // Add scrolled class to navigation
        if (window.scrollY > 100) {
            mainNav?.classList.add('scrolled');
        } else {
            mainNav?.classList.remove('scrolled');
        }
        
        // Show/hide back to top button
        if (window.scrollY > 500) {
            backToTop?.classList.add('show');
        } else {
            backToTop?.classList.remove('show');
        }
    });
}

// ===== TRANSLATIONS =====
const translations = {
    en: {
        nav: {
            home: 'Home',
            about: 'About',
            academics: 'Academics',
            admissions: 'Admissions',
            calendar: 'Calendar',
            gallery: 'Gallery',
            contact: 'Contact',
            portal: 'Parent Portal'
        },
        home: {
            welcome: 'Welcome to Ruhuwiko Secondary School',
            subtitle: 'Excellence in Education for Girls',
            features: {
                quality: 'Quality Education',
                discipline: 'Military Discipline',
                leadership: 'Leadership Development',
                environment: 'Safe Environment'
            },
            cta: {
                title: 'Join Our Community',
                subtitle: 'Shape your future with quality education and strong values',
                apply: 'Apply Now',
                learn: 'Learn More'
            }
        },
        about: {
            title: 'About Ruhuwiko Secondary School',
            subtitle: 'Excellence in Education with Military Discipline and Strong Moral Values',
            breadcrumb: 'Home / About',
            mission: 'Mission',
            vision: 'Vision',
            coreValues: 'Core Values',
            leadership: 'School Leadership',
            missionText: 'To provide quality education that fosters academic excellence, moral integrity, and leadership skills, empowering young women to become responsible citizens and future leaders.',
            visionText: 'To be a leading educational institution in Tanzania, recognized for producing well-educated, disciplined, and morally upright young women who contribute positively to national development.',
            values: {
                academic: 'Academic Excellence',
                discipline: 'Discipline',
                integrity: 'Integrity',
                respect: 'Respect',
                innovation: 'Innovation'
            }
        },
        academics: {
            title: 'Academic Excellence',
            subtitle: 'Comprehensive curriculum designed to prepare students for success in higher education and beyond',
            breadcrumb: 'Home / Academics',
            programs: 'Our Programs',
            curriculum: 'Curriculum Overview',
            departments: 'Academic Structure',
            facilities: 'Learning Environment',
            achievements: 'Our Success',
            academicAchievements: 'Academic Achievements'
        },
        admissions: {
            title: 'Join Our Community',
            subtitle: 'Begin your journey to academic excellence and personal growth',
            breadcrumb: 'Home / Admissions',
            applicationForm: 'Application Form',
            requirements: 'Admission Requirements',
            timeline: 'Admission Timeline',
            fees: 'School Fees Structure',
            importantDates: 'Important Dates'
        },
        calendar: {
            title: 'School Calendar',
            subtitle: 'Stay updated with important dates, events, and activities',
            breadcrumb: 'Home / Calendar',
            monthView: 'Month',
            listView: 'List',
            category: 'Category',
            term: 'Term',
            year: 'Year',
            searchEvents: 'Search events...'
        },
        gallery: {
            title: 'Photo Gallery',
            subtitle: 'Explore moments from our school life, events, and activities',
            breadcrumb: 'Home / Gallery',
            grid: 'Grid',
            masonry: 'Masonry',
            category: 'Category',
            year: 'Year',
            sortBy: 'Sort By',
            search: 'Search gallery...'
        },
        contact: {
            title: 'Get in Touch',
            subtitle: "We'd love to hear from you. Send us a message and we'll respond as soon as possible.",
            breadcrumb: 'Home / Contact',
            contactInfo: 'Contact Information',
            sendUsMessage: 'Send us a Message',
            physicalAddress: 'Physical Address',
            phoneNumbers: 'Phone Numbers',
            emailAddresses: 'Email Addresses',
            officeHours: 'Office Hours',
            whatsapp: 'WhatsApp',
            findUs: 'Our Location'
        },
        news: {
            title: 'News & Updates',
            subtitle: 'Stay informed about the latest happenings at Ruhuwiko Secondary School',
            breadcrumb: 'Home / News',
            schoolNews: 'School News',
            category: 'Category',
            year: 'Year',
            sortBy: 'Sort By',
            search: 'Search news...',
            featuredStory: 'Featured Story',
            ourFoundation: 'Our Foundation',
            whatWeStandFor: 'What We Stand For',
            meetOurTeam: 'Meet Our Team',
            dedicatedProfessionals: 'Dedicated professionals committed to your daughter\'s success',
            rememberMe: 'Remember me',
            portalFeatures: 'Portal Features',
            portalTitle: 'Everything Parents Need in One Place',
            portalDescription: 'Comprehensive tools for parents to monitor their child\'s progress and stay connected with school activities',
            breadcrumb: 'Home / Portal',
            parentLogin: 'Parent Login',
            username: 'Username',
            password: 'Password',
            login: 'Login',
        },
        portal: {
            title: 'Parent Portal',
            subtitle: 'Monitor your child\'s academic progress, attendance, and school activities',
            breadcrumb: 'Home / Portal',
            parentLogin: 'Parent Login',
            username: 'Username',
            password: 'Password',
            login: 'Login',
            forgotPassword: 'Forgot Password?',
            quickAccess: 'Quick Access',
            progress: 'Academic Progress',
            fees: 'Fee Payment',
            messages: 'Messages',
            attendance: 'Attendance',
            resources: 'Resources',
            academicRecords: 'Academic Records',
            progressMonitoring: 'Progress Monitoring',
            feePayment: 'Fee Payment',
            teacherCommunication: 'Teacher Communication',
            attendanceTracking: 'Attendance Tracking',
            downloadResources: 'Download Resources'
        },
        search: {
            placeholder: 'Search...',
            noResults: 'No results found'
        },
        loading: 'Loading...',
        error: 'Something went wrong',
        success: 'Success!',
        languageChanged: 'Language changed to English'
    },
    sw: {
        nav: {
            home: 'Nyumbani',
            about: 'Kuhusu',
            academics: 'Taaluma',
            admissions: 'Kujiunga',
            calendar: 'Kalenda',
            gallery: 'Picha',
            contact: 'Mawasiliano',
            portal: 'Mlango wa Wazazi'
        },
        home: {
            welcome: 'Karibu Shule ya Sekondari Ruhuwiko',
            subtitle: 'Uboora katika Elimu kwa Wasichana',
            features: {
                quality: 'Elimu Bora',
                discipline: 'Nidhamu ya Kijeshi',
                leadership: 'Maendeleo ya Uongozi',
                environment: 'Mazingira Salama'
            },
            cta: {
                title: 'Jiunge na Jamii Yetu',
                subtitle: 'Panga mustakabali wako kwa elimu bora na maadili mazuri',
                apply: 'Jiunge Sasa',
                learn: 'Jifunze Zaidi'
            }
        },
        about: {
            title: 'Kuhusu Shule ya Sekondari Ruhuwiko',
            subtitle: 'Uboora katika Elimu pamoja na Nidhamu ya Kijeshi na Maadili Mazuri',
            breadcrumb: 'Nyumbani / Kuhusu',
            mission: 'Dhamira',
            vision: 'Dhamira',
            coreValues: 'Maadili Makuu',
            leadership: 'Uongozi wa Shule',
            missionText: 'Kutoa elimu bora inayojenga uboora wa kitaaluma, usawa wa maadili, na ujuzi wa uongozi, kuwawezesha wanawake wachanga kuwa raia wenye jukumu na viongozi wa mustakabali.',
            visionText: 'Kuwa taasisi inayoongoza katika elimu nchini Tanzania, inayotambuliwa kwa kuzalisha wanawake waelimu, wenye nidhamu, na wenye maadili mema wanaochangia katika maendeleo ya taifa.',
            values: {
                academic: 'Uboora wa Kitaaluma',
                discipline: 'Nidhamu',
                integrity: 'Usawa wa Maadili',
                teamwork: 'Kazi ya Ktimu',
                respect: 'Heshima',
                innovation: 'Ubunifu'
            }
        },
        academics: {
            title: 'Uboora wa Kitaaluma',
            subtitle: 'Mtaala wa kina ulioundwa kuwaandaa wanafunzi kwa mafanikio katika elimu ya juu na zaidi',
            breadcrumb: 'Nyumbani / Taaluma',
            programs: 'Programu Zetu',
            curriculum: 'Muhtasari wa Mtaala',
            departments: 'Muundo wa Kitaaluma',
            facilities: 'Mazingira ya Kujifunza',
            achievements: 'Mafanikio Yetu',
            academicAchievements: 'Mafanikio ya Kitaaluma'
        },
        admissions: {
            title: 'Jiunge na Jamii Yetu',
            subtitle: 'Anza safari yako ya utoa bora na maendeleo ya kibinafsi',
            breadcrumb: 'Nyumbani / Kujiunga',
            applicationForm: 'Fomu ya Maombi',
            requirements: 'Mahitaji ya Kujiunga',
            timeline: 'Ratiba ya Kujiunga',
            fees: 'Muundo wa Ada za Shule',
            importantDates: 'Tarehe Muhimu'
        },
        calendar: {
            title: 'Kalenda ya Shule',
            subtitle: 'Endelea kusasisha kuhusu tarehe muhimu, matukio, na shughuli',
            breadcrumb: 'Nyumbani / Kalenda',
            monthView: 'Mwezi',
            listView: 'Orodha',
            category: 'Kategoria',
            term: 'Kukaa',
            year: 'Mwaka',
            searchEvents: 'Tafuta matukio...'
        },
        gallery: {
            title: 'Matunzio ya Picha',
            subtitle: 'Chunguza dakika za maisha ya shule yetu, matukio, na shughuli',
            breadcrumb: 'Nyumbani / Picha',
            grid: 'Gridi',
            masonry: 'Masonry',
            category: 'Kategoria',
            year: 'Mwaka',
            sortBy: 'Panga kwa',
            search: 'Tafuta picha...'
        },
        contact: {
            title: 'Wasiliana Nasi',
            subtitle: 'Tupendezwa kusikia kutoka kwako. Tuma ujumbe na tutajibu haraka iwezekanavyo.',
            breadcrumb: 'Nyumbani / Mawasiliano',
            contactInfo: 'Maelezo ya Mawasiliano',
            sendUsMessage: 'Tuma Ujumbe',
            physicalAddress: 'Anwani ya Kimaandishi',
            phoneNumbers: 'Nambari za Simu',
            emailAddresses: 'Anwani za Barua pepe',
            officeHours: 'Masaa ya Ofisi',
            whatsapp: 'WhatsApp',
            findUs: 'Eneo Letu'
        },
        news: {
            title: 'Habari na Masasisho',
            subtitle: 'Endelea kujifunza kuhusu mambo mapya yanayoendelea Shule ya Sekondari Ruhuwiko',
            breadcrumb: 'Nyumbani / Habari',
            schoolNews: 'Habari za Shule',
            category: 'Kategoria',
            year: 'Mwaka',
            sortBy: 'Panga kwa',
            search: 'Tafuta habari...',
            featuredStory: 'Hadithi Inayolengwa',
            ourFoundation: 'Msingi Wetu',
            whatWeStandFor: 'Tunayojali Nini',
            meetOurTeam: 'Kutana na Timu Yetu',
            dedicatedProfessionals: 'Wataalamu walioidhika wajaliwe kwa mafanikio ya binti yako'
        },
        portal: {
            title: 'Mlango wa Wazazi',
            subtitle: 'Fuatilia maendeleo ya kitaaluma ya mtoto wako, uhudumu, na shughuli za shule',
            breadcrumb: 'Nyumbani / Mlango wa Wazazi',
            parentLogin: 'Kuingia kama Mzazi',
            username: 'Jina la mtumiaji',
            password: 'Nywila',
            login: 'Ingia',
            forgotPassword: 'Umesahau Nywila?',
            quickAccess: 'Ufikiaji wa Haraka',
            progress: 'Maendeleo ya Kitaaluma',
            fees: 'Malipo ya Ada',
            messages: 'Ujumbe',
            attendance: 'Uhudumu',
            resources: 'Rasilimali',
            academicRecords: 'Vipengele vya Kitaaluma',
            progressMonitoring: 'Ufuatilia Maendeleo ya Kitaaluma',
            feePayment: 'Malipo ya Ada',
            teacherCommunication: 'Mawasiliano na Walimu',
            attendanceTracking: 'Ufuatilia Uhudumu',
            downloadResources: 'Pakua Rasilimali'
        },
        search: {
            placeholder: 'Tafuta...',
            noResults: 'Hakuna matokeo yaliyopatikana'
        },
        loading: 'Inapakia...',
        error: 'Kuna tatizo limetokea',
        success: 'Mafanikio!',
        languageChanged: 'Limebadilishwa lugha hadi Kiswahili'
    }
};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    initLoader();
    initNavigation();
    initHeroSlider();
    initScrollEffects();
    initDarkMode();
    initLanguageToggle();
    initSearch();
    initBackToTop();
    initAnimations();
    initNotifications();
    initMobileMenu();
    initializeScrollAnimations();
    initSmoothScrolling();
    initFormValidation();
    
    // Show page content after initialization
    setTimeout(() => {
        hideLoader();
    }, 1000);
}

// ===== LOADER =====
function initLoader() {
    const loader = document.querySelector('.loader-wrapper');
    if (loader) {
        loader.style.display = 'flex';
    }
}

function hideLoader() {
    const loader = document.querySelector('.loader-wrapper');
    if (loader) {
        loader.classList.add('fade-out');
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }
}

// ===== NAVIGATION =====
function initNavigation() {
    const mainNav = document.querySelector('.main-nav');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mainNav) {
        // Sticky navigation
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                mainNav.classList.add('scrolled');
            } else {
                mainNav.classList.remove('scrolled');
            }
        });
    }
    
    // Mobile menu toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    }
    
    // Active nav link
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath.split('/').pop()) {
            link.classList.add('active');
        }
    });
}

function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.innerHTML = '<i class="fas fa-bars"></i>';
        
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            const icon = hamburger.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
}

// ===== HERO SLIDER =====
function initHeroSlider() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.slider-dot');
    const prevBtn = document.querySelector('.slider-arrow.prev');
    const nextBtn = document.querySelector('.slider-arrow.next');
    
    if (slides.length === 0) return;
    
    // Set initial slide
    showSlide(0);
    
    // Auto-play slider
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }, 5000);
    
    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });
    
    // Arrow navigation
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(currentSlide);
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        });
    }
}

function showSlide(index) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.slider-dot');
    
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });
    
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

// ===== SCROLL EFFECTS =====
function initScrollEffects() {
    // Parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.slide');
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
    
    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all animated elements
    const animatedElements = document.querySelectorAll('.feature-card, .stat-item, .announcement-card, .testimonial-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ===== DARK MODE =====
function initDarkMode() {
    const themeToggle = document.querySelector('.theme-toggle');
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'dark') {
        enableDarkMode();
    }
    
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleDarkMode);
    }
}

function toggleDarkMode() {
    isDarkMode = !isDarkMode;
    
    if (isDarkMode) {
        enableDarkMode();
    } else {
        disableDarkMode();
    }
    
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
}

function enableDarkMode() {
    document.body.classList.add('dark-mode');
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
    isDarkMode = true;
}

function disableDarkMode() {
    document.body.classList.remove('dark-mode');
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
    isDarkMode = false;
}

// ===== LANGUAGE TOGGLE =====
function initLanguageToggle() {
    // Load saved language preference
    const savedLanguage = localStorage.getItem('language') || 'en';
    currentLanguage = savedLanguage;
    
    // Set active language button
    const langBtns = document.querySelectorAll('.lang-btn');
    langBtns.forEach(btn => {
        if (btn.dataset.lang === savedLanguage) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
        
        btn.addEventListener('click', function() {
            const lang = this.dataset.lang;
            switchLanguage(lang);
            
            // Update active button
            langBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Apply language on page load
    setTimeout(() => {
        switchLanguage(savedLanguage);
    }, 100);
}

function switchLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    
    // Update all translatable elements
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.dataset.translate;
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
    
    // Update navigation
    document.querySelectorAll('.nav-menu a[data-translate-nav]').forEach(link => {
        const navKey = link.dataset.translateNav;
        if (translations[lang].nav[navKey]) {
            link.textContent = translations[lang].nav[navKey];
        }
    });
    
    // Update page-specific content
    updatePageContent(lang);
    
    // Update placeholders
    document.querySelectorAll('[data-translate-placeholder]').forEach(element => {
        const key = element.dataset.translatePlaceholder;
        if (translations[lang] && translations[lang].search && translations[lang].search[key]) {
            element.placeholder = translations[lang].search[key];
        }
    });
    
    // Update language change notification
    const notificationMessage = translations[lang].languageChanged;
    showNotification(notificationMessage, 'success');
}

function updatePageContent(lang) {
    // Get current page type
    const pageType = getCurrentPageType();
    
    if (!pageType || !translations[lang][pageType]) return;
    
    const pageTranslations = translations[lang][pageType];
    
    // Update page title
    const pageTitle = document.querySelector('title');
    if (pageTitle && pageTranslations.title) {
        pageTitle.textContent = pageTranslations.title;
    }
    
    // Update page headers
    document.querySelectorAll('.page-header h1').forEach(element => {
        if (pageTranslations.title) {
            element.textContent = pageTranslations.title;
        }
    });
    
    document.querySelectorAll('.page-header p').forEach(element => {
        if (pageTranslations.subtitle) {
            element.textContent = pageTranslations.subtitle;
        }
    });
    
    // Update breadcrumbs
    document.querySelectorAll('.breadcrumb').forEach(element => {
        if (pageTranslations.breadcrumb) {
            element.innerHTML = pageTranslations.breadcrumb.replace(/\/ /g, ' / ');
        }
    });
    
    // Update section titles
    updateSectionTitles(pageTranslations);
    
    // Update form labels and buttons
    updateFormElements(pageTranslations);
    
    // Update filter labels
    updateFilterLabels(pageTranslations);
}

function getCurrentPageType() {
    const path = window.location.pathname;
    const filename = path.split('/').pop().toLowerCase();
    
    if (filename === 'about.html' || filename.includes('about')) return 'about';
    if (filename === 'academics.html' || filename.includes('academic')) return 'academics';
    if (filename === 'admissions.html' || filename.includes('admission')) return 'admissions';
    if (filename === 'calendar.html' || filename.includes('calendar')) return 'calendar';
    if (filename === 'gallery.html' || filename.includes('gallery')) return 'gallery';
    if (filename === 'contact.html' || filename.includes('contact')) return 'contact';
    if (filename === 'news.html' || filename.includes('news')) return 'news';
    if (filename === 'portal.html' || filename.includes('portal')) return 'portal';
    
    return 'home';
}

function updateSectionTitles(pageTranslations) {
    // Update section titles with specific keys
    const sectionMappings = {
        'programs': '.section-title h2',
        'curriculum': '.section-title h2',
        'departments': '.section-title h2',
        'facilities': '.section-title h2',
        'achievements': '.section-title h2',
        'applicationForm': '.form-header h3',
        'requirements': '.section-title h2',
        'timeline': '.section-title h2',
        'fees': '.section-title h2',
        'contactInfo': '.contact-info-header h2',
        'sendUsMessage': '.form-header h2',
        'schoolNews': '.news-title',
        'featuredStory': '.featured-text h2',
        'ourFoundation': '.section-title h2',
        'whatWeStandFor': '.section-title h2',
        'meetOurTeam': '.section-title h2',
        'studentLogin': '.login-form h3',
        'parentLogin': '.login-form h3',
        'portalFeatures': '.section-title .subtitle',
        'portalTitle': '.section-title h2',
        'portalDescription': '.section-title p',
        'academicRecords': '.portal-feature h3',
        'progressMonitoring': '.portal-feature h3',
        'feePayment': '.portal-feature h3',
        'teacherCommunication': '.portal-feature h3',
        'attendanceTracking': '.portal-feature h3',
        'downloadResources': '.portal-feature h3'
    };
    
    Object.entries(sectionMappings).forEach(([key, selector]) => {
        if (pageTranslations[key]) {
            document.querySelectorAll(selector).forEach(element => {
                element.textContent = pageTranslations[key];
            });
        }
    });
}

function updateFormElements(pageTranslations) {
    // Update form labels
    const labelMappings = {
        'username': 'label[for="username"]',
        'password': 'label[for="password"]',
        'login': '.btn-login, .btn-submit',
        'forgotPassword': '.forgot-password'
    };
    
    Object.entries(labelMappings).forEach(([key, selector]) => {
        if (pageTranslations[key]) {
            document.querySelectorAll(selector).forEach(element => {
                if (element.tagName === 'INPUT' && element.type === 'submit') {
                    element.value = pageTranslations[key];
                } else {
                    element.textContent = pageTranslations[key];
                }
            });
        }
    });
}

function updateFilterLabels(pageTranslations) {
    // Update filter dropdowns and search inputs
    const filterMappings = {
        'category': 'label[for="categoryFilter"]',
        'term': 'label[for="termFilter"]',
        'year': 'label[for="yearFilter"]',
        'sortBy': 'label[for="sortFilter"]',
        'search': 'input[placeholder*="Search"], input[placeholder*="Tafuta"]'
    };
    
    Object.entries(filterMappings).forEach(([key, selector]) => {
        if (pageTranslations[key]) {
            document.querySelectorAll(selector).forEach(element => {
                if (element.hasAttribute('placeholder')) {
                    element.placeholder = pageTranslations[key];
                } else {
                    element.textContent = pageTranslations[key];
                }
            });
        }
    });
}

// ===== SEARCH FUNCTIONALITY =====
function initSearch() {
    const searchToggle = document.querySelector('.search-toggle');
    const searchBar = document.querySelector('.search-bar');
    const searchInput = document.querySelector('.search-bar input');
    
    if (searchToggle && searchBar) {
        searchToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            isSearchOpen = !isSearchOpen;
            searchBar.classList.toggle('active', isSearchOpen);
            if (isSearchOpen) {
                searchInput.focus();
            }
        });
        
        // Close search when clicking outside
        document.addEventListener('click', function(e) {
            if (!searchBar.contains(e.target) && !searchToggle.contains(e.target)) {
                searchBar.classList.remove('active');
                isSearchOpen = false;
            }
        });
        
        // Handle search input
        if (searchInput) {
            searchInput.addEventListener('input', function() {
                const query = this.value.toLowerCase();
                performSearch(query);
            });
            
            searchInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    const query = this.value;
                    if (query.trim()) {
                        window.location.href = `search.html?q=${encodeURIComponent(query)}`;
                    }
                }
            });
        }
    }
}

function performSearch(query) {
    if (!query) return;
    
    // This would typically make an API call
    // For now, we'll just show a notification
    showNotification(`Searching for: ${query}`, 'info');
}

// ===== BACK TO TOP =====
function initBackToTop() {
    const backToTop = document.querySelector('.back-to-top');
    
    if (backToTop) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        });
        
        backToTop.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// ===== ANIMATIONS =====
function initAnimations() {
    // Add hover effects to cards
    const cards = document.querySelectorAll('.feature-card, .announcement-card, .testimonial-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Counter animation for stats
    const statNumbers = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalValue = parseInt(target.textContent);
                animateCounter(target, finalValue);
                observer.unobserve(target);
            }
        });
    });
    
    statNumbers.forEach(stat => {
        observer.observe(stat);
    });
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 20);
}

// ===== NOTIFICATIONS =====
function initNotifications() {
    // Auto-hide notifications after 5 seconds
    setInterval(() => {
        const notifications = document.querySelectorAll('.notification.show');
        notifications.forEach(notification => {
            setTimeout(() => {
                hideNotification(notification);
            }, 5000);
        });
    }, 1000);
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = 'notification show';
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span class="message">${message}</span>
        <span class="close" onclick="hideNotification(this.parentElement)">×</span>
    `;
    
    document.body.appendChild(notification);
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        hideNotification(notification);
    }, 5000);
}

function hideNotification(notification) {
    if (notification) {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }
}

// ===== SMOOTH SCROLLING =====
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ===== FORM VALIDATION =====
function initFormValidation() {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic validation
            const requiredFields = form.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.classList.add('error');
                } else {
                    field.classList.remove('error');
                }
            });
            
            if (isValid) {
                // Show success notification
                showNotification('Form submitted successfully!', 'success');
                form.reset();
            } else {
                showNotification('Please fill in all required fields.', 'error');
            }
        });
    });
}

// ===== UTILITY FUNCTIONS =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Export functions for global access
window.showNotification = showNotification;
window.hideNotification = hideNotification;
