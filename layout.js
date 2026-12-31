document.addEventListener("DOMContentLoaded", () => {
    const semesterRoutes = {
        1: "sem1.html",
        2: "sem2.html",
        3: "semester.html?sem=3",
        4: "semester.html?sem=4",
        5: "semester.html?sem=5",
        6: "semester.html?sem=6",
        7: "semester.html?sem=7",
        8: "semester.html?sem=8",
    };

    const semesterLinks = Object.entries(semesterRoutes)
        .map(([sem, href]) => `<li role="none"><a role="menuitem" href="${href}">Semester ${sem}</a></li>`)
        .join("");

    const headerHTML = `
    <header class="site-header" id="siteHeader">
        <div class="navbar">
            <a href="home.html" class="brand">
                <span class="brand-media">
                    <img
                        src="Images/logo.jpg"
                        alt="BSc CSIT Logo"
                        onerror="this.parentElement.classList.add('is-broken'); this.remove();"
                    >
                    <span class="brand-fallback">CSIT</span>
                </span>
                <span class="brand-text">
                    BSc CSIT <span>2081</span>
                    <small>Our Class Community</small>
                </span>
            </a>

            <button
                class="menu-toggle"
                id="menuToggle"
                type="button"
                aria-label="Toggle navigation"
                aria-controls="navPanel"
                aria-expanded="false">
                <span class="burger" aria-hidden="true"></span>
            </button>

            <nav class="nav-panel" id="navPanel" aria-label="Primary navigation">
                <ul class="nav-links" id="navLinks">
                    <li><a href="home.html">Home</a></li>
                    <li><a href="about.html">About</a></li>
                    <li><a href="about.html#students">Classmates</a></li>
                    <li class="has-dropdown" id="semesterDropdown">
                        <button
                            type="button"
                            class="nav-dropdown-toggle"
                            id="semesterToggle"
                            aria-expanded="false"
                            aria-controls="semesterMenu">
                            Semester <span class="caret" aria-hidden="true">▾</span>
                        </button>
                        <ul class="dropdown-menu" id="semesterMenu" role="menu">
                            <li role="none"><a role="menuitem" href="semester.html">All Semesters</a></li>
                            ${semesterLinks}
                        </ul>
                    </li>
                </ul>
            </nav>
        </div>
    </header>
    `;

    const footerHTML = `
    <footer class="footer">
        <div class="container">
            <h2>BSc CSIT Batch 2081</h2>
            <p>Together We Learn, Together We Grow.</p>
            <div class="footer-links">
                <a href="home.html">Home</a>
                <a href="about.html">About</a>
                <a href="semester.html">Semester</a>
                <a href="about.html#students">Classmates</a>
            </div>
            <div class="copyright">
                <p>© ${new Date().getFullYear()} BSc CSIT Batch 2081. All Rights Reserved.</p>
            </div>
        </div>
    </footer>
    `;

    const headerTarget = document.getElementById("site-header");
    const footerTarget = document.getElementById("site-footer");

    if (headerTarget) headerTarget.outerHTML = headerHTML;
    if (footerTarget) footerTarget.outerHTML = footerHTML;

    // Bind navbar interactions
    const header = document.getElementById("siteHeader");
    const menuToggle = document.getElementById("menuToggle");
    const navPanel = document.getElementById("navPanel");
    if (!header || !menuToggle || !navPanel) return;

    const navLinks = navPanel.querySelectorAll(".nav-links > li > a");
    const dropdown = document.getElementById("semesterDropdown");
    const semesterToggle = document.getElementById("semesterToggle");
    const dropdownLinks = dropdown ? dropdown.querySelectorAll(".dropdown-menu a") : [];

    const setDropdownOpen = (open) => {
        if (!dropdown || !semesterToggle) return;
        dropdown.classList.toggle("is-open", open);
        semesterToggle.setAttribute("aria-expanded", String(open));
    };

    const setMenuOpen = (open) => {
        navPanel.classList.toggle("is-open", open);
        menuToggle.setAttribute("aria-expanded", String(open));
        if (!open) setDropdownOpen(false);
    };

    menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        setMenuOpen(!isOpen);
    });

    if (semesterToggle) {
        semesterToggle.addEventListener("click", (e) => {
            e.stopPropagation();
            const isOpen = semesterToggle.getAttribute("aria-expanded") === "true";
            setDropdownOpen(!isOpen);
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            setDropdownOpen(false);
            if (menuToggle.getAttribute("aria-expanded") === "true") {
                setMenuOpen(false);
                menuToggle.focus();
            }
        }
    });

    document.addEventListener("click", (e) => {
        if (dropdown && !dropdown.contains(e.target)) {
            setDropdownOpen(false);
        }
        if (!header.contains(e.target) && menuToggle.getAttribute("aria-expanded") === "true") {
            setMenuOpen(false);
        }
    });

    // Active link highlighting (handles hash, standalone sem pages, and query params)
    const currentPage = window.location.pathname.split("/").pop() || "home.html";
    const currentHash = window.location.hash;
    const currentSearch = window.location.search;
    const currentFull = `${currentPage}${currentSearch}`;

    navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        const isCurrent =
            href === currentPage ||
            (currentHash === "#students" && href === "about.html#students") ||
            (!currentHash && currentPage === "about.html" && href === "about.html");

        link.classList.toggle("active", isCurrent);
        if (isCurrent) link.setAttribute("aria-current", "page");
        link.addEventListener("click", () => setMenuOpen(false));
    });

    let anySemesterActive = false;
    dropdownLinks.forEach((link) => {
        const href = link.getAttribute("href");
        const isCurrent = href === currentFull || (!currentSearch && href === currentPage);
        link.classList.toggle("active", isCurrent);
        if (isCurrent) {
            link.setAttribute("aria-current", "page");
            anySemesterActive = true;
        }
        link.addEventListener("click", () => setMenuOpen(false));
    });

    const isSemesterPage =
        anySemesterActive ||
        currentPage === "semester.html" ||
        /^sem-?[1-8]\.html$/i.test(currentPage);

    if (semesterToggle) {
        semesterToggle.classList.toggle("active", isSemesterPage);
    }

    // Scroll shadow
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
});