'use strict';
var theme = {
    init: function () {
        theme.stickyHeader();
        theme.offCanvas();
        theme.svgInject();
        theme.rellax();
        theme.scrollCue();
        theme.swiperSlider();
        theme.lightbox();
        theme.plyr();
        theme.pageProgress();
        theme.counterUp();
        theme.forms();
        theme.pricingSwitcher();
    },

    // Sticky Header
    stickyHeader: () => {
        var navbar = document.querySelector(".navbar");
        if (navbar == null) return;
        var options = {
            offset: 350,
            offsetSide: 'top',
            classes: {
                clone: 'navbar-clone fixed',
                stick: 'navbar-stick',
                unstick: 'navbar-unstick',
            },
            onStick: function () {
                var navbarClonedClass = this.clonedElem.classList;
                if (navbarClonedClass.contains('transparent') && navbarClonedClass.contains('navbar-dark')) {
                    this.clonedElem.className = this.clonedElem.className.replace("navbar-dark", "navbar-light");
                }
            }
        };
        var banner = new Headhesive('.navbar', options);
    },

    // Offcanvas
    offCanvas: () => {
        var navbar = document.querySelector(".navbar");
        if (navbar == null) return;
        const navOffCanvasBtn = document.querySelectorAll(".offcanvas-nav-btn");
        const navOffCanvas = document.querySelector('.navbar:not(.navbar-clone) .offcanvas-nav');
        const bsOffCanvas = new bootstrap.Offcanvas(navOffCanvas, {
            scroll: true
        });
        navOffCanvasBtn.forEach(e => {
            e.addEventListener('click', event => {
                bsOffCanvas.show();
            })
        });
    },

    // SVGInject
    svgInject: () => {
        SVGInject.setOptions({
            onFail: function (img, svg) {
                img.classList.remove('svg-inject');
            }
        });
        document.addEventListener('DOMContentLoaded', function () {
            SVGInject(document.querySelectorAll('img.svg-inject'), {
                useCache: true
            });
        });
    },

    // Rellax.js
    rellax: () => {
        if (document.querySelector(".rellax") != null) {
            window.onload = function () {
                var rellax = new Rellax('.rellax', {
                    speed: 2,
                    center: true,
                    breakpoints: [576, 992, 1201]
                });
                var projects_overflow = document.querySelectorAll('.projects-overflow');
                imagesLoaded(projects_overflow, function () {
                    rellax.refresh();
                });
            }
        }
    },

    // scrollCue.js
    scrollCue: () => {
        scrollCue.init({
            interval: -400,
            duration: 700,
            percentage: 0.8
        });
        scrollCue.update();
    },

    // Swiper Slider
    swiperSlider: function () {
        var carousel = document.querySelectorAll('.swiper-container');
        for (var i = 0; i < carousel.length; i++) {
            var slider1 = carousel[i];
            slider1.classList.add('swiper-container-' + i);
            var controls = document.createElement('div');
            controls.className = "swiper-controls";
            var pagi = document.createElement('div');
            pagi.className = "swiper-pagination";
            var navi = document.createElement('div');
            navi.className = "swiper-navigation";
            var prev = document.createElement('div');
            prev.className = "swiper-button swiper-button-prev";
            var next = document.createElement('div');
            next.className = "swiper-button swiper-button-next";
            slider1.appendChild(controls);
            controls.appendChild(navi);
            navi.appendChild(prev);
            navi.appendChild(next);
            controls.appendChild(pagi);
            var sliderEffect = slider1.getAttribute('data-effect') ? slider1.getAttribute('data-effect') : 'slide';
            if (slider1.getAttribute('data-items-auto') === 'true') {
                var slidesPerViewInit = "auto";
                var breakpointsInit = null;
            } else {
                var sliderItems = slider1.getAttribute('data-items') ? slider1.getAttribute('data-items') : 3; // items in all devices
                var sliderItemsXs = slider1.getAttribute('data-items-xs') ? slider1.getAttribute('data-items-xs') : 1; // start - 575
                var sliderItemsSm = slider1.getAttribute('data-items-sm') ? slider1.getAttribute('data-items-sm') : Number(sliderItemsXs); // 576 - 767
                var sliderItemsMd = slider1.getAttribute('data-items-md') ? slider1.getAttribute('data-items-md') : Number(sliderItemsSm); // 768 - 991
                var sliderItemsLg = slider1.getAttribute('data-items-lg') ? slider1.getAttribute('data-items-lg') : Number(sliderItemsMd); // 992 - 1199
                var sliderItemsXl = slider1.getAttribute('data-items-xl') ? slider1.getAttribute('data-items-xl') : Number(sliderItemsLg); // 1200 - end
                var sliderItemsXxl = slider1.getAttribute('data-items-xxl') ? slider1.getAttribute('data-items-xxl') : Number(sliderItemsXl); // 1500 - end
                var slidesPerViewInit = sliderItems;
                var breakpointsInit = {
                    0: {
                        slidesPerView: Number(sliderItemsXs)
                    },
                    576: {
                        slidesPerView: Number(sliderItemsSm)
                    },
                    768: {
                        slidesPerView: Number(sliderItemsMd)
                    },
                    992: {
                        slidesPerView: Number(sliderItemsLg)
                    },
                    1200: {
                        slidesPerView: Number(sliderItemsXl)
                    },
                    1400: {
                        slidesPerView: Number(sliderItemsXxl)
                    }
                }
            }
            var sliderSpeed = slider1.getAttribute('data-speed') ? slider1.getAttribute('data-speed') : 500;
            var sliderAutoPlay = slider1.getAttribute('data-autoplay') !== 'false';
            var sliderAutoPlayTime = slider1.getAttribute('data-autoplaytime') ? slider1.getAttribute('data-autoplaytime') : 5000;
            var sliderAutoHeight = slider1.getAttribute('data-autoheight') === 'true';
            var sliderMargin = slider1.getAttribute('data-margin') ? slider1.getAttribute('data-margin') : 30;
            var sliderLoop = slider1.getAttribute('data-loop') === 'true';
            var sliderCentered = slider1.getAttribute('data-centered') === 'true';
            var swiper = slider1.querySelector('.swiper:not(.swiper-thumbs)');
            var swiperTh = slider1.querySelector('.swiper-thumbs');
            var sliderTh = new Swiper(swiperTh, {
                slidesPerView: 5,
                spaceBetween: 10,
                loop: false,
                threshold: 2,
                slideToClickedSlide: true
            });
            if (slider1.getAttribute('data-thumbs') === 'true') {
                var thumbsInit = sliderTh;
                var swiperMain = document.createElement('div');
                swiperMain.className = "swiper-main";
                swiper.parentNode.insertBefore(swiperMain, swiper);
                swiperMain.appendChild(swiper);
                slider1.removeChild(controls);
                swiperMain.appendChild(controls);
            } else {
                var thumbsInit = null;
            }
            var slider = new Swiper(swiper, {
                on: {
                    beforeInit: function () {
                        if (slider1.getAttribute('data-nav') !== 'true' && slider1.getAttribute('data-dots') !== 'true') {
                            controls.remove();
                        }
                        if (slider1.getAttribute('data-dots') !== 'true') {
                            pagi.remove();
                        }
                        if (slider1.getAttribute('data-nav') !== 'true') {
                            navi.remove();
                        }
                    },
                    init: function () {
                        if (slider1.getAttribute('data-autoplay') !== 'true') {
                            this.autoplay.stop();
                        }
                        this.update();
                    }
                },
                autoplay: {
                    delay: sliderAutoPlayTime,
                    disableOnInteraction: false
                },
                speed: parseInt(sliderSpeed),
                slidesPerView: slidesPerViewInit,
                loop: sliderLoop,
                centeredSlides: sliderCentered,
                spaceBetween: Number(sliderMargin),
                effect: sliderEffect,
                autoHeight: sliderAutoHeight,
                grabCursor: true,
                resizeObserver: false,
                breakpoints: breakpointsInit,
                pagination: {
                    el: carousel[i].querySelector('.swiper-pagination'),
                    clickable: true
                },
                navigation: {
                    prevEl: slider1.querySelector('.swiper-button-prev'),
                    nextEl: slider1.querySelector('.swiper-button-next'),
                },
                thumbs: {
                    swiper: thumbsInit,
                },
            });
        }
    },

    // GLightbox
    lightbox: () => {
        const lightbox = GLightbox({
            selector: '*[data-glightbox]',
            touchNavigation: true,
            loop: false,
            zoomable: false,
            autoplayVideos: true,
            moreLength: 0,
            slideExtraAttributes: {
                poster: ''
            },
            plyr: {
                css: '',
                js: '',
                config: {
                    ratio: '',
                    fullscreen: {
                        enabled: false,
                        iosNative: false
                    },
                    youtube: {
                        noCookie: true,
                        rel: 0,
                        showinfo: 0,
                        iv_load_policy: 3
                    },
                    vimeo: {
                        byline: false,
                        portrait: false,
                        title: false,
                        transparent: false
                    }
                }
            },
        });
    },

    // Plyr
    plyr: () => {
        var players = Plyr.setup('.player', {
            loadSprite: true,
        });
    },

    // Page Progress
    pageProgress: () => {
        var progressWrap = document.querySelector('.progress-wrap');
        if (progressWrap != null) {
            var progressPath = document.querySelector('.progress-wrap path');
            var pathLength = progressPath.getTotalLength();
            var offset = 50;
            progressPath.style.transition = progressPath.style.WebkitTransition = 'none';
            progressPath.style.strokeDasharray = pathLength + ' ' + pathLength;
            progressPath.style.strokeDashoffset = pathLength;
            progressPath.getBoundingClientRect();
            progressPath.style.transition = progressPath.style.WebkitTransition = 'stroke-dashoffset 10ms linear';
            window.addEventListener("scroll", function (event) {
                var scroll = document.body.scrollTop || document.documentElement.scrollTop;
                var height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
                var progress = pathLength - (scroll * pathLength / height);
                progressPath.style.strokeDashoffset = progress;
                var scrollElementPos = document.body.scrollTop || document.documentElement.scrollTop;
                if (scrollElementPos >= offset) {
                    progressWrap.classList.add("active-progress")
                } else {
                    progressWrap.classList.remove("active-progress")
                }
            });
            progressWrap.addEventListener('click', function (e) {
                e.preventDefault();
                window.scroll({
                    top: 0,
                    left: 0,
                    behavior: 'smooth'
                });
            });
        }
    },

    // Counter Up
    counterUp: () => {
        var counterUp = window.counterUp["default"];
        const counters = document.querySelectorAll(".counter");
        counters.forEach(el => {
            new Waypoint({
                element: el,
                handler: function () {
                    counterUp(el, {
                        duration: 1000,
                        delay: 50
                    })
                    this.destroy()
                },
                offset: 'bottom-in-view',
            })
        });
    },

    // Form Validation
    forms: () => {
        (function () {
            "use strict";
            window.addEventListener("load", function () {
                var forms = document.querySelectorAll(".contact-form-validation");
                var validation = Array.prototype.filter.call(forms, function (form) {
                    form.addEventListener("submit", function (event) {
                        if (form.checkValidity() === false) {
                            event.preventDefault();
                            event.stopPropagation();
                        }
                        form.classList.add("was-validated");
                        if (form.checkValidity() === true) {
                            event.preventDefault();
                            form.classList.remove("was-validated");
                        }
                    }, false);
                });
            }, false);
        })();
    },

    // Pricing Switcher
    pricingSwitcher: () => {
        if (document.querySelector(".pricing-switchers") != null) {
            const wrapper = document.querySelectorAll(".our-pricing-wrapper");
            wrapper.forEach(wrap => {
                const switchers = wrap.querySelector(".pricing-switchers");
                const switcher = wrap.querySelectorAll(".pricing-switcher");
                const price = wrap.querySelectorAll(".price");
                switchers.addEventListener("click", (e) => {
                    switcher.forEach(s => {
                        s.classList.toggle("pricing-switcher-active");
                    });
                    price.forEach(p => {
                        p.classList.remove("price-hidden");
                        p.classList.toggle("price-show");
                        p.classList.toggle("price-hide");
                    });
                });
            });
        }
    },
}
theme.init();