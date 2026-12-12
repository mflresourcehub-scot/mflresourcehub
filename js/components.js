
/* ==========================
   Shared Website Components
========================== */

const siteRoot = new URL("../", document.currentScript.src);

function siteUrl(path) {
    return new URL(path, siteRoot).href;
}


/* ==========================
   Shared Header
========================== */

const header = document.getElementById("site-header");

if (header) {

    header.innerHTML = `

        <header class="site-header">

            <div class="nav-container">

                <a href="${siteUrl("index.html")}"
                   class="logo">
                    MFL<span>ResourceHub</span>
                </a>

                <button class="menu-toggle"
                        aria-label="Toggle navigation"
                        aria-expanded="false"
                        aria-controls="main-nav">
                    ☰
                </button>

                <nav class="main-nav" id="main-nav">

                    <a href="${siteUrl("pages/teacher-login.html")}">
                        Teacher Hub
                    </a>

                    <a href="${siteUrl("pages/learner-login.html")}">
                        Pupil Hub
                    </a>

                </nav>

                <div class="nav-actions" hidden></div>

            </div>

        </header>

    `;

}


/* ==========================
   Shared Footer
========================== */

const footer = document.getElementById("site-footer");

if (footer) {

    footer.innerHTML = `

        <footer class="site-footer">

            <div class="footer-container">

                <a href="${siteUrl("index.html")}"
                   class="logo">
                    MFL<span>ResourceHub</span>
                </a>

                <p>
                    © ${new Date().getFullYear()} MFL Resource Hub
                </p>

            </div>

        </footer>

    `;

}
