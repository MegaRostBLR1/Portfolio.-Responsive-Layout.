document.addEventListener('DOMContentLoaded', function () {

    // Мобильное меню
    const bodyElement = document.querySelector('body');
    const burger = document.querySelector('.burger');
    const mobileMenu = document.querySelector('.mobile__menu');
    const mobileLinks = document.querySelectorAll('.nav__mobile .nav__link');
    bodyElement.classList.remove('scroll-disabled');

    function mobileMenuOpen() {
        mobileMenu.style.transform = 'translateX(0)';
        bodyElement.classList.add('scroll-disabled');
        mobileMenu.style.transition = 'transform 0.2s ease-in-out';
        burger.classList.add('open');
    }

    function mobileMenuClose() {
        mobileMenu.style.transform = 'translateX(100%)';
        mobileMenu.style.transition = 'transform 0.2s ease-in-out';
        bodyElement.classList.remove('scroll-disabled');
        burger.classList.remove('open');
    }

    burger.addEventListener("click", () => {
        if (!burger.classList.contains('open')) {
            mobileMenuOpen();
        } else {
            mobileMenuClose();
        }
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuClose();
        });
    });

    let windowWidth = window.innerWidth;
    window.addEventListener('resize', () => {
        const currentWidth = window.innerWidth;
        if (Math.abs(currentWidth - windowWidth) > 5) {
            windowWidth = currentWidth;
            if (windowWidth > 768 && burger.classList.contains('open')) {
                mobileMenuClose();
            }
        }
    });


    // Модальное окно
    const bookings = document.querySelectorAll('.price__action-btn');
    const modalWindow = document.querySelector('.popup__form');
    const modalWindowClose = document.querySelector('.popup__close');

    bookings.forEach(booking => {
        booking.addEventListener('click', () => {
            bodyElement.classList.add('scroll-disabled');
            modalWindow.style.display = 'flex';
        });
    });

    document.addEventListener('click', (event) => {
        if (event.target === modalWindow || event.target === modalWindowClose) {
            bodyElement.classList.remove('scroll-disabled');
            modalWindow.style.display = 'none';
        }
    });


    // Вопросы (FAQ)
    const questionHeaders = document.querySelectorAll('.question-card__header')

    function closeAllAccordions() {
        questionHeaders.forEach(header => {
            header.classList.remove('active');
        });
    }

    function openAccordion(header) {
        closeAllAccordions();
        header.classList.add('active');
    }

    questionHeaders.forEach((header, index) => {
        header.addEventListener('click', () => {
            if (!header.classList.contains('active')) {
                openAccordion(header);
                sessionStorage.setItem('openQuestion', index.toString());
            } else {
                closeAllAccordions();
                sessionStorage.removeItem('openQuestion')
            }
        });
    });

    const questionIndex = sessionStorage.getItem('openQuestion');
    if (questionIndex !== null && questionHeaders[questionIndex]) {
        openAccordion(questionHeaders[questionIndex]);
    }


    // Слайдер
    const slider = document.querySelector('.portfolio__slider');
    const sliderContent = document.querySelector('.portfolio__slider-content');
    const prev = document.querySelector('.portfolio__scroll-left');
    const next = document.querySelector('.portfolio__scroll-right');

    let sliderCurrent = 0;
    const scrollStep = 3;

    function updateSliderPosition() {
        const sliderWidth = slider.offsetWidth;
        const sliderContentWidth = sliderContent.scrollWidth;
        const maxScroll = sliderContentWidth - sliderWidth + 20;

        sliderCurrent = Math.min(maxScroll, Math.max(-maxScroll, sliderCurrent));
        sliderContent.style.transform = `translateX(${sliderCurrent}px)`;
    }

    setTimeout(function () {
        updateSliderPosition();
    }, 100);


    let autoScroll = null;

    prev.addEventListener("mouseenter", () => {
        autoScroll = setInterval(() => {
            sliderCurrent += scrollStep;
            updateSliderPosition();
        }, 5);
    });

    prev.addEventListener("mouseleave", () => {
        if (autoScroll) {
            clearInterval(autoScroll);
        }
    });

    next.addEventListener("mouseenter", () => {
        autoScroll = setInterval(() => {
            sliderCurrent -= scrollStep;
            updateSliderPosition();
        }, 5);
    });

    next.addEventListener("mouseleave", () => {
        if (autoScroll) {
            clearInterval(autoScroll);
        }
    });


    // Слайдер для Touch
    let touchStart = 0;
    let sliderStart  = 0;
    let touchScrolling = false;

    sliderContent.addEventListener('touchstart', (e) => {
        touchStart = e.touches[0].clientX;
        sliderStart = sliderCurrent;
        touchScrolling = true;
    });

    sliderContent.addEventListener('touchmove', (e) => {
        if (!touchScrolling) return;

        const touchMove = e.touches[0].clientX;
        const distance = (touchMove - touchStart);

        const maxScroll = sliderContent.scrollWidth - slider.offsetWidth + 20;
        sliderCurrent = Math.min(maxScroll, Math.max(-maxScroll, sliderStart + distance));

        updateSliderPosition();
    });

    sliderContent.addEventListener('touchend', (e) => {
        touchScrolling = false;
    });
});