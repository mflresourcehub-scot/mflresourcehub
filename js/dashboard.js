
/* ==========================
   Website Paths
========================== */

const dashboardRoot = new URL(
    "../",
    document.currentScript.src
);

function dashboardUrl(path) {
    return new URL(path, dashboardRoot).href;
}


/* ==========================
   Dashboard Role and Page
========================== */

const dashboardRole =
    document.body.dataset.role || "teacher";

const currentDashboardPage =
    document.body.dataset.page || "dashboard";

const isLearner = dashboardRole === "learner";

const dashboardPage = isLearner
    ? "pages/learner-dashboard.html"
    : "pages/teacher-dashboard.html";

const loginPage = isLearner
    ? "pages/learner-login.html"
    : "pages/teacher-login.html";

const hubName = isLearner
    ? "Pupil Hub"
    : "Teacher Hub";


/* ==========================
   SVG Icon Library
========================== */

const dashboardIcons = {

    dashboard: `
        <rect x="3" y="3" width="7" height="9" rx="1"/>
        <rect x="14" y="3" width="7" height="5" rx="1"/>
        <rect x="14" y="12" width="7" height="9" rx="1"/>
        <rect x="3" y="16" width="7" height="5" rx="1"/>
    `,

    library: `
        <rect x="3" y="4" width="4" height="16" rx="1"/>
        <rect x="10" y="4" width="4" height="16" rx="1"/>
        <path d="m17 5 4 14"/>
        <path d="m15 6 4 14"/>
    `,

    create: `
        <path d="m13 6 5 5"/>
        <path d="m4 20 4-1 13-13-4-4L4 15z"/>
        <path d="M4 4h7"/>
        <path d="M4 4v7"/>
    `,

    folder: `
        <path d="M3 7V5a2 2 0 0 1 2-2h5l3 4h6a2 2 0 0 1 2 2"/>
        <path d="M3 7h16a2 2 0 0 1 2 2l-2 11H3z"/>
    `,

    users: `
        <circle cx="9" cy="7" r="3"/>
        <path d="M2 21v-3a7 7 0 0 1 14 0v3"/>
        <path d="M17 4a3 3 0 0 1 0 6"/>
        <path d="M22 21v-3a6 6 0 0 0-4-6"/>
    `,

    assignments: `
        <rect x="5" y="4" width="14" height="17" rx="2"/>
        <rect x="9" y="2" width="6" height="4" rx="1"/>
        <path d="m8 11 1 1 2-2"/>
        <path d="M13 11h3"/>
        <path d="m8 16 1 1 2-2"/>
        <path d="M13 16h3"/>
    `,

    assessment: `
        <path d="M3 3v18h18"/>
        <path d="M7 17v-5"/>
        <path d="M12 17V8"/>
        <path d="M17 17V4"/>
    `,

    links: `
        <path d="m10 13 4-4"/>
        <path d="m8 16-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0"/>
        <path d="m16 8 1-1a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0"/>
    `,

    blogs: `
        <rect x="3" y="3" width="18" height="18" rx="2"/>
        <rect x="6" y="6" width="6" height="6" rx="1"/>
        <path d="M15 6h3"/>
        <path d="M15 9h3"/>
        <path d="M6 15h12"/>
        <path d="M6 18h12"/>
    `,

    activities: `
        <path d="M6 8h12a4 4 0 0 1 4 4l-1 5a2 2 0 0 1-3 1l-4-3h-4l-4 3a2 2 0 0 1-3-1l-1-5a4 4 0 0 1 4-4z"/>
        <path d="M7 10v6"/>
        <path d="M4 13h6"/>
        <circle cx="16" cy="12" r=".7"/>
        <circle cx="19" cy="14" r=".7"/>
    `,

    vocabulary: `
        <path d="M12 6v21"/>
        <path d="M3 4h4a5 5 0 0 1 5 3 5 5 0 0 1 5-3h4v15h-4a5 5 0 0 0-5 2 5 5 0 0 0-5-2H3z"/>
        <path d="M6 9h3"/>
        <path d="M15 9h3"/>
        <path d="M6 13h3"/>
        <path d="M15 13h3"/>
    `,

    favourites: `
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>
    `,

    revision: `
        <path d="M12 18h6"/>
        <path d="M12 22h6"/>
        <path d="M9 18c0-3-5-4-5-9a8 8 0 0 1 16 0c0 5-5 6-5 9"/>
        <path d="M12 2v2"/>
        <path d="M9 10l3 3 3-3"/>
        <path d="M12 13v5"/>
    `,

    account: `
        <circle cx="12" cy="12" r="10"/>
        <circle cx="12" cy="9" r="3"/>
        <path d="M5 19a7 7 0 0 1 14 0"/>
    `,

    settings: `
        <circle cx="12" cy="12" r="3"/>
        <path d="M12 2v4"/>
        <path d="M12 18v4"/>
        <path d="M2 12h4"/>
        <path d="M18 12h4"/>
        <path d="m5 5 3 3"/>
        <path d="m16 16 3 3"/>
        <path d="m19 5-3 3"/>
        <path d="m8 16-3 3"/>
        <circle cx="12" cy="12" r="8"/>
    `,

    logout: `
        <path d="M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5"/>
        <path d="M10 12h11"/>
        <path d="m17 8 4 4-4 4"/>
    `,

    arrow: `
        <path d="M4 12h16"/>
        <path d="m14 6 6 6-6 6"/>
    `,

    menu: `
        <path d="M3 6h18"/>
        <path d="M3 12h18"/>
        <path d="M3 18h18"/>
    `

};


function getDashboardIcon(name) {

    return `
        <svg viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.7"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">

            ${dashboardIcons[name] || ""}

        </svg>
    `;

}


/* ==========================
   Teacher Hub Sections
========================== */

const teacherSections = [

    {
        id: "resource-library",
        title: "Resource Library",
        icon: "library",
        colour: "blue",
        category: "Resources",
        path: "pages/resource-library.html",
        description:
            "Browse ready-made language teaching and learning resources."
    },

    {
        id: "create-activity",
        title: "Create an Activity",
        icon: "create",
        colour: "yellow",
        category: "Resources",
        description:
            "Create interactive activities using customisable templates."
    },

    {
    id: "my-resources",
    title: "My Resources",
    icon: "folder",
    colour: "purple",
    category: "Resources",
    path: "pages/my-resources.html",
    description:
        "Access, edit and organise your saved resources."
    },

    
    {
        id: "my-classes",
        title: "My Classes",
        icon: "users",
        colour: "green",
        category: "Classroom",
        path: "pages/my-classes.html",
        description:
            "Manage classes and pupil memberships."
    },


    {
        id: "assignments",
        title: "Assignments",
        icon: "assignments",
        colour: "orange",
        category: "Classroom",
        description:
            "Assign activities and manage deadlines."
    },

    {
        id: "assessment",
        title: "Assessment & Progress",
        icon: "assessment",
        colour: "pink",
        category: "Classroom",
        description:
            "Monitor pupil performance and identify learning gaps."
    },

    {
        id: "useful-links",
        title: "Useful Links",
        icon: "links",
        colour: "sky",
        category: "Explore",
        description:
            "Discover recommended websites, tools and external teaching resources."
    },

    {
        id: "blogs",
        title: "Blogs",
        icon: "blogs",
        colour: "lilac",
        category: "Explore",
        description:
            "Explore teaching ideas, research, pedagogy and professional development."
    }

];


/* ==========================
   Pupil Hub Sections
========================== */

const learnerSections = [

    {
        id: "explore-activities",
        title: "Explore Activities",
        icon: "activities",
        colour: "blue",
        category: "Learning",
        description:
            "Browse and complete language learning activities."
    },

    {
        id: "my-assignments",
        title: "My Assignments",
        icon: "assignments",
        colour: "yellow",
        category: "Classroom",
        description:
            "Complete activities set by your teachers."
    },

    {
        id: "my-classes",
        title: "My Classes",
        icon: "users",
        colour: "green",
        category: "Classroom",
        description:
            "Join and access your classes."
    },

    {
        id: "my-progress",
        title: "My Progress",
        icon: "assessment",
        colour: "pink",
        category: "Personal",
        description:
            "Track your performance and achievements."
    },

    {
        id: "my-vocabulary",
        title: "My Vocabulary",
        icon: "vocabulary",
        colour: "purple",
        category: "Personal",
        description:
            "Build and revise your personal vocabulary bank."
    },

    {
        id: "my-favourites",
        title: "My Favourites",
        icon: "favourites",
        colour: "orange",
        category: "Personal",
        description:
            "Save activities to return to later."
    },

    {
        id: "useful-links",
        title: "Useful Links",
        icon: "links",
        colour: "sky",
        category: "Learning",
        description:
            "Discover helpful language learning websites."
    },

    {
        id: "revision-zone",
        title: "Revision Zone",
        icon: "revision",
        colour: "lilac",
        category: "Learning",
        description:
            "Practise and consolidate your learning."
    }

];


/* ==========================
   Select Dashboard Content
========================== */

const dashboardSections = isLearner
    ? learnerSections
    : teacherSections;

const sidebarCategories = isLearner
    ? ["Learning", "Classroom", "Personal"]
    : ["Resources", "Classroom", "Explore"];


/* ==========================
   Generate Dashboard Header
========================== */

const dashboardHeader =
    document.getElementById("dashboard-header");

if (dashboardHeader) {

    dashboardHeader.innerHTML = `

        <div class="dashboard-header-inner">

            <div class="dashboard-brand">

                <button type="button"
                        class="dashboard-menu-toggle"
                        id="dashboard-menu-toggle"
                        aria-label="Toggle navigation"
                        aria-controls="dashboard-sidebar"
                        aria-expanded="false">

                    ${getDashboardIcon("menu")}

                </button>

                <a href="${dashboardUrl("index.html")}"
                   class="logo">

                    MFL<span>ResourceHub</span>

                </a>

            </div>

            <button type="button"
                    class="dashboard-account"
                    data-section="account"
                    aria-label="My Account">

                ${getDashboardIcon("account")}

                <span>My Account</span>

            </button>

        </div>

    `;

}


/* ==========================
   Generate Sidebar Links
========================== */

function renderSidebarLink(section) {

    const isActive =
        currentDashboardPage === section.id;

    const classes =
        `sidebar-link${isActive ? " active" : ""}`;

    const content = `
        ${getDashboardIcon(section.icon)}
        <span>${section.title}</span>
    `;

    if (section.path) {

        return `
            <a href="${dashboardUrl(section.path)}"
               class="${classes}"
               ${isActive ? 'aria-current="page"' : ""}>

                ${content}

            </a>
        `;

    }

    return `
        <button type="button"
                class="${classes}"
                data-section="${section.id}">

            ${content}

        </button>
    `;

}


/* ==========================
   Generate Sidebar
========================== */

const dashboardSidebar =
    document.getElementById("dashboard-sidebar");

if (dashboardSidebar) {

    const dashboardActive =
        currentDashboardPage === "dashboard";

    dashboardSidebar.innerHTML = `

        <div class="sidebar-inner">

            <nav class="sidebar-nav"
                 aria-label="${hubName} navigation">

                <a href="${dashboardUrl(dashboardPage)}"
                   class="sidebar-link${dashboardActive ? " active" : ""}"
                   ${dashboardActive ? 'aria-current="page"' : ""}>

                    ${getDashboardIcon("dashboard")}

                    <span>Dashboard</span>

                </a>

                ${sidebarCategories.map(category => `

                    <div class="sidebar-group">

                        <h2 class="sidebar-heading">

                            ${category.toUpperCase()}

                        </h2>

                        ${dashboardSections

                            .filter(section =>
                                section.category === category
                            )

                            .map(renderSidebarLink)

                            .join("")}

                    </div>

                `).join("")}

            </nav>

            <div class="sidebar-bottom">

                <div class="sidebar-divider"></div>

                <button type="button"
                        class="sidebar-link"
                        data-section="settings">

                    ${getDashboardIcon("settings")}

                    <span>Settings</span>

                </button>

                <a href="${dashboardUrl(loginPage)}"
                   class="sidebar-link">

                    ${getDashboardIcon("logout")}

                    <span>Sign out</span>

                </a>

            </div>

        </div>

    `;

}


/* ==========================
   Generate Dashboard Cards
========================== */

function renderDashboardCard(section) {

    const content = `

        <span class="dashboard-card-icon">

            ${getDashboardIcon(section.icon)}

        </span>

        <span class="dashboard-card-title">

            ${section.title}

        </span>

        <span class="dashboard-card-description">

            ${section.description}

        </span>

        <span class="dashboard-card-arrow">

            ${getDashboardIcon("arrow")}

        </span>

    `;

    const classes =
        `dashboard-card card-${section.colour}`;

    if (section.path) {

        return `
            <a href="${dashboardUrl(section.path)}"
               class="${classes}">

                ${content}

            </a>
        `;

    }

    return `
        <button type="button"
                class="${classes}"
                data-section="${section.id}">

            ${content}

        </button>
    `;

}


const dashboardCards =
    document.getElementById("dashboard-cards");

if (dashboardCards) {

    dashboardCards.innerHTML = dashboardSections

        .map(renderDashboardCard)

        .join("");

}


/* ==========================
   Mobile Navigation
========================== */

const menuToggle =
    document.getElementById("dashboard-menu-toggle");

const sidebarOverlay =
    document.getElementById("sidebar-overlay");


function setSidebarOpen(isOpen) {

    if (!dashboardSidebar ||
        !menuToggle ||
        !sidebarOverlay) {

        return;

    }

    dashboardSidebar.classList.toggle(
        "open",
        isOpen
    );

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    sidebarOverlay.hidden = !isOpen;

}


if (menuToggle && dashboardSidebar) {

    menuToggle.addEventListener("click", () => {

        const isOpen =
            dashboardSidebar.classList.contains("open");

        setSidebarOpen(!isOpen);

    });

}


if (sidebarOverlay) {

    sidebarOverlay.addEventListener("click", () => {

        setSidebarOpen(false);

        menuToggle?.focus();

    });

}


document.addEventListener("keydown", event => {

    if (event.key === "Escape" &&
        dashboardSidebar?.classList.contains("open")) {

        setSidebarOpen(false);

        menuToggle?.focus();

    }

});


window.addEventListener("resize", () => {

    if (window.innerWidth > 760) {

        setSidebarOpen(false);

    }

});


/* ==========================
   Temporary Section Navigation
========================== */

const developmentDialog =
    document.getElementById("development-dialog");

const dialogTitle =
    document.getElementById("dialog-title");

const dialogDescription =
    document.getElementById("dialog-description");


document.querySelectorAll("[data-section]")

    .forEach(button => {

        button.addEventListener("click", () => {

            const sectionId =
                button.dataset.section;

            const section =
                dashboardSections.find(
                    item => item.id === sectionId
                );

            let title = section
                ? section.title
                : "Coming Soon";

            if (sectionId === "settings") {

                title = "Settings";

            }

            if (sectionId === "account") {

                title = "My Account";

            }

            setSidebarOpen(false);

            if (developmentDialog && dialogTitle) {

                dialogTitle.textContent = title;

                if (dialogDescription) {

                    dialogDescription.textContent =
                        "This section is currently under development.";

                }

                developmentDialog.showModal();

            }

        });

    });
