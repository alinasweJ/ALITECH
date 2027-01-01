/* =========================================
           THEME TOGGLE
           ========================================= */
        const themeToggle = document.getElementById('themeToggle');
        const rootEl = document.documentElement;

        function setTheme(mode) {
            if (mode === 'light') {
                rootEl.classList.add('light-mode');
                themeToggle.setAttribute('aria-checked', 'false');
                themeToggle.setAttribute('aria-label', 'Switch to dark mode');
            } else {
                rootEl.classList.remove('light-mode');
                themeToggle.setAttribute('aria-checked', 'true');
                themeToggle.setAttribute('aria-label', 'Switch to light mode');
            }
        }

        let savedTheme = 'dark';
        try { savedTheme = localStorage.getItem('theme') || 'dark'; } catch (e) {}
        setTheme(savedTheme);

        themeToggle.addEventListener('click', () => {
            const isLight = rootEl.classList.contains('light-mode');
            const next = isLight ? 'dark' : 'light';
            setTheme(next);
            try { localStorage.setItem('theme', next); } catch (e) {}
        });

        window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
            let stored = null;
            try { stored = localStorage.getItem('theme'); } catch (err) {}
            if (!stored) setTheme(e.matches ? 'light' : 'dark');
        });

        /* =========================================
           MOBILE SIDEBAR
           ========================================= */
        const hamburger = document.getElementById('hamburger');
        const sidebar = document.getElementById('mobileSidebar');
        const overlay = document.getElementById('sidebarOverlay');
        const closeBtn = document.getElementById('closeSidebar');

        function openSidebar() {
            sidebar.classList.add('active');
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
        function closeSidebar() {
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }

        hamburger.addEventListener('click', openSidebar);
        closeBtn.addEventListener('click', closeSidebar);
        overlay.addEventListener('click', closeSidebar);
        document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSidebar(); });

        document.querySelectorAll('.sidebar-nav .has-dropdown > a').forEach(toggle => {
            toggle.addEventListener('click', e => {
                e.preventDefault();
                const parent = toggle.parentElement;
                const dropdown = parent.querySelector('.dropdown');
                const isOpen = parent.classList.contains('open');

                document.querySelectorAll('.sidebar-nav .has-dropdown.open').forEach(item => {
                    if (item !== parent) {
                        item.classList.remove('open');
                        const dd = item.querySelector('.dropdown');
                        if (dd) dd.style.maxHeight = null;
                    }
                });

                if (isOpen) {
                    parent.classList.remove('open');
                    dropdown.style.maxHeight = null;
                } else {
                    parent.classList.add('open');
                    dropdown.style.maxHeight = dropdown.scrollHeight + 'px';
                }
            });
        });

        /* =========================================
           TOP NAV DROPDOWN — touch support
           ========================================= */
        document.querySelectorAll('.nav-dropdown > a').forEach(link => {
            link.addEventListener('click', e => {
                if (window.matchMedia('(hover: none)').matches) {
                    e.preventDefault();
                    const expanded = link.getAttribute('aria-expanded') === 'true';
                    link.setAttribute('aria-expanded', expanded ? 'false' : 'true');
                }
            });
        });

        /* =========================================
           BOTTOM NAV — horizontal slide
           ========================================= */
        (function () {
            const scroll = document.getElementById('bottomNavScroll');
            const btn = document.getElementById('bottomNavSlideBtn');
            if (!scroll || !btn) return;

            let direction = 1;

            function updateButton() {
                const maxScroll = scroll.scrollWidth - scroll.clientWidth;

                if (maxScroll <= 1) {
                    btn.classList.remove('visible');
                    return;
                }
                btn.classList.add('visible');

                const atStart = scroll.scrollLeft <= 1;
                const atEnd = scroll.scrollLeft >= maxScroll - 1;

                if (atEnd) direction = -1;
                else if (atStart) direction = 1;

                const icon = btn.querySelector('i');
                if (direction === 1) {
                    icon.className = 'fas fa-angle-double-right';
                } else {
                    icon.className = 'fas fa-angle-double-left';
                }
            }

            btn.addEventListener('click', () => {
                const step = Math.max(scroll.clientWidth * 0.75, 220);
                scroll.scrollBy({ left: direction * step, behavior: 'smooth' });
            });

            scroll.addEventListener('scroll', updateButton, { passive: true });
            window.addEventListener('resize', () => {
                clearTimeout(window.__bnavTimer);
                window.__bnavTimer = setTimeout(updateButton, 80);
            });
            window.addEventListener('load', updateButton);

            updateButton();
        })();

        /* =========================================
           BACK TO TOP BUTTON
           ========================================= */
        const backToTopBtn = document.getElementById('backToTop');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        