/**
 * Thilothana Makeup Artist - Main Client Controller
 * Manages UI interactions: preloader dismissal, smooth scrolling,
 * modal popups, and callback/booking inquiry submissions to DB.
 */

(function () {
    'use strict';

    // 1. Smooth preloader dismiss on window load (with DOMContentLoaded fallback)
    function dismissPreloader() {
        var loader = document.querySelector('.loader_bg');
        if (!loader || loader.dataset.dismissed === 'true') return;
        loader.dataset.dismissed = 'true';
        setTimeout(function () {
            loader.style.opacity = '0';
            loader.style.transition = 'opacity 0.4s ease';
            setTimeout(function () {
                loader.style.display = 'none';
            }, 400);
        }, 300);
    }

    window.addEventListener('load', dismissPreloader);
    document.addEventListener('DOMContentLoaded', function () {
        setTimeout(dismissPreloader, 1500);
    });

    // 2. Popup modal control
    window.showSuccessPopup = function () {
        var overlay = document.getElementById('popupOverlay');
        if (overlay) {
            overlay.style.display = 'block';
        }
    };

    window.closeSuccessPopup = function () {
        var overlay = document.getElementById('popupOverlay');
        if (overlay) {
            overlay.style.display = 'none';
        }
    };

    // Close modal on clicking outside or ESC key
    document.addEventListener('click', function (e) {
        var overlay = document.getElementById('popupOverlay');
        if (overlay && e.target === overlay) {
            closeSuccessPopup();
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' || e.keyCode === 27) {
            closeSuccessPopup();
        }
    });

    // 3. Callback Form Submit Handler (index.html)
    window.handleCallbackSubmit = function (e) {
        if (e && e.preventDefault) e.preventDefault();

        var name = (document.getElementById('cbName') || {}).value || '';
        var phone = (document.getElementById('cbPhone') || {}).value || '';
        var category = (document.getElementById('cbCategory') || {}).value || '';
        var address = (document.getElementById('cbAddress') || {}).value || '';
        var description = (document.getElementById('cbDesc') || {}).value || '';

        if (typeof DB !== 'undefined') {
            DB.addCallbackRequest({
                name: name,
                phone: phone,
                category: category,
                address: address,
                description: description
            });
        }

        showSuccessPopup();
        var form = document.getElementById('callbackRequest');
        if (form) form.reset();
    };

    // 4. Booking Form Submit Handler (booking.html)
    window.handleBookingSubmit = function (e) {
        if (e && e.preventDefault) e.preventDefault();

        var name = (document.getElementById('bkName') || {}).value || '';
        var phone = (document.getElementById('bkPhone') || {}).value || '';
        var category = (document.getElementById('bkCategory') || {}).value || '';
        var address = (document.getElementById('bkAddress') || {}).value || '';
        var description = (document.getElementById('bkDesc') || {}).value || '';

        if (typeof DB !== 'undefined') {
            DB.addCallbackRequest({
                name: name,
                phone: phone,
                category: category,
                address: address,
                description: description
            });
        }

        showSuccessPopup();
        var form = document.getElementById('callbackRequest') || document.getElementById('bookingForm');
        if (form) form.reset();
    };

    // 5. Smooth scrolling for internal anchor links
    document.addEventListener('DOMContentLoaded', function () {
        var anchorLinks = document.querySelectorAll('a[href^="#"]');
        anchorLinks.forEach(function (link) {
            link.addEventListener('click', function (event) {
                var targetId = this.getAttribute('href');
                if (targetId && targetId !== '#') {
                    var targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        event.preventDefault();
                        var headerOffset = 70;
                        var elementPosition = targetElement.getBoundingClientRect().top;
                        var offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                        window.scrollTo({
                            top: offsetPosition,
                            behavior: 'smooth'
                        });

                        // Close mobile navbar if open
                        var navbarCollapse = document.getElementById('navbarsExample04');
                        if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                            if (typeof $ !== 'undefined' && $.fn && typeof $.fn.collapse === 'function') {
                                $(navbarCollapse).collapse('hide');
                            } else {
                                navbarCollapse.classList.remove('show');
                            }
                        }
                    }
                }
            });
        });
    });

    // 6. Interactive FAQ Accordion Controller
    window.toggleFaq = function (headerEl) {
        var item = headerEl.parentElement;
        var allItems = document.querySelectorAll('.faq_item');
        allItems.forEach(function (i) {
            if (i !== item) {
                i.classList.remove('active');
            }
        });
        item.classList.toggle('active');
    };

    // 7. Sticky Header Scroll State & Scroll-Reveal Animations
    document.addEventListener('DOMContentLoaded', function () {
        var headerEl = document.querySelector('.header');
        if (headerEl) {
            var onScroll = function () {
                if (window.scrollY > 40) {
                    headerEl.classList.add('header_scrolled');
                } else {
                    headerEl.classList.remove('header_scrolled');
                }
            };
            window.addEventListener('scroll', onScroll, { passive: true });
            onScroll();
        }

        // Scroll-reveal for cards and section headers
        var revealTargets = document.querySelectorAll(
            '.titlepage, .service_box, .gallery_box, .process_card, .pillar_card, .founder_card, .testimonial_card, .faq_item, .booking_card, .studio_info_card'
        );

        revealTargets.forEach(function (el, idx) {
            el.classList.add('reveal_up');
            var delaySlot = (idx % 4) + 1;
            if (el.classList.contains('service_box') || el.classList.contains('process_card') || el.classList.contains('testimonial_card') || el.classList.contains('gallery_box')) {
                el.classList.add('reveal_delay_' + delaySlot);
            }
        });

        if ('IntersectionObserver' in window) {
            var observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is_visible');
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

            revealTargets.forEach(function (el) {
                observer.observe(el);
            });
        } else {
            revealTargets.forEach(function (el) {
                el.classList.add('is_visible');
            });
        }
    });

    // 8. Gallery Category Filter (gallery.html)
    window.filterGallery = function (category, btnEl) {
        var buttons = document.querySelectorAll('.gallery_filter_btn');
        buttons.forEach(function (b) { b.classList.remove('active'); });
        if (btnEl) btnEl.classList.add('active');

        var items = document.querySelectorAll('.gallery_item_col');
        items.forEach(function (col) {
            var itemCat = col.getAttribute('data-category') || 'all';
            if (category === 'all' || itemCat === category) {
                col.classList.remove('is_hidden');
            } else {
                col.classList.add('is_hidden');
            }
        });
    };

    // 9. Gallery Lightbox Slideshow Modal
    var lightboxItems = [];
    var lightboxIndex = 0;

    function ensureLightboxModal() {
        var existing = document.getElementById('galleryLightbox');
        if (existing) return existing;

        var modal = document.createElement('div');
        modal.id = 'galleryLightbox';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-label', 'Gallery Image Preview');
        modal.innerHTML =
            '<div class="lightbox_dialog">' +
                '<div class="lightbox_img_wrap">' +
                    '<button type="button" class="lightbox_close" aria-label="Close preview">&times;</button>' +
                    '<button type="button" class="lightbox_nav lightbox_prev" aria-label="Previous look"><i class="fa fa-chevron-left"></i></button>' +
                    '<img id="lightboxImg" src="" alt="">' +
                    '<button type="button" class="lightbox_nav lightbox_next" aria-label="Next look"><i class="fa fa-chevron-right"></i></button>' +
                '</div>' +
                '<div class="lightbox_footer">' +
                    '<p id="lightboxCaption" class="lightbox_caption"></p>' +
                    '<a href="booking.html" class="lightbox_book_btn"><i class="fa fa-calendar-check-o"></i> Book This Look</a>' +
                '</div>' +
            '</div>';
        document.body.appendChild(modal);

        modal.querySelector('.lightbox_close').addEventListener('click', closeLightbox);
        modal.querySelector('.lightbox_prev').addEventListener('click', function () { stepLightbox(-1); });
        modal.querySelector('.lightbox_next').addEventListener('click', function () { stepLightbox(1); });
        modal.addEventListener('click', function (e) {
            if (e.target === modal) closeLightbox();
        });
        return modal;
    }

    function renderLightbox() {
        if (!lightboxItems.length) return;
        var item = lightboxItems[lightboxIndex];
        var img = document.getElementById('lightboxImg');
        var cap = document.getElementById('lightboxCaption');
        if (img) {
            img.src = item.src;
            img.alt = item.caption;
        }
        if (cap) {
            cap.textContent = item.caption;
        }
    }

    function closeLightbox() {
        var modal = document.getElementById('galleryLightbox');
        if (modal) modal.classList.remove('open');
    }

    function stepLightbox(delta) {
        if (!lightboxItems.length) return;
        lightboxIndex = (lightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
        renderLightbox();
    }

    document.addEventListener('DOMContentLoaded', function () {
        var boxes = document.querySelectorAll('.gallery_box');
        if (!boxes.length) return;

        boxes.forEach(function (box) {
            box.addEventListener('click', function () {
                var visibleBoxes = Array.prototype.slice.call(document.querySelectorAll('.gallery_box')).filter(function (b) {
                    var col = b.closest('.gallery_item_col');
                    return !col || !col.classList.contains('is_hidden');
                });

                lightboxItems = visibleBoxes.map(function (b) {
                    var imgEl = b.querySelector('img');
                    var pEl = b.querySelector('.overlay p');
                    return {
                        src: imgEl ? imgEl.getAttribute('src') : '',
                        caption: (pEl ? pEl.textContent : (imgEl ? imgEl.getAttribute('alt') : '')) || ''
                    };
                });

                lightboxIndex = Math.max(0, visibleBoxes.indexOf(box));
                var modal = ensureLightboxModal();
                renderLightbox();
                modal.classList.add('open');
            });
        });

        document.addEventListener('keydown', function (e) {
            var modal = document.getElementById('galleryLightbox');
            if (!modal || !modal.classList.contains('open')) return;
            if (e.key === 'Escape') closeLightbox();
            else if (e.key === 'ArrowLeft') stepLightbox(-1);
            else if (e.key === 'ArrowRight') stepLightbox(1);
        });
    });

})();
