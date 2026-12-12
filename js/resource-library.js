
/* ==========================
   Library Icons
========================== */

const libraryIcons = {

    all: `
        <rect x="3" y="4" width="4" height="16" rx="1"/>
        <rect x="10" y="4" width="4" height="16" rx="1"/>
        <path d="m17 5 4 14"/>
    `,

    interactive: `
        <path d="M6 8h12a4 4 0 0 1 4 4l-1 5
                 a2 2 0 0 1-3 1l-4-3h-4l-4 3
                 a2 2 0 0 1-3-1l-1-5a4 4 0 0 1 4-4z"/>
        <path d="M7 10v6"/>
        <path d="M4 13h6"/>
        <circle cx="16" cy="12" r=".7"/>
        <circle cx="19" cy="14" r=".7"/>
    `,

    revision: `
        <rect x="5" y="4" width="14" height="17" rx="2"/>
        <rect x="9" y="2" width="6" height="4" rx="1"/>
        <path d="m8 13 3 3 5-6"/>
    `,

    vocabulary: `
        <path d="M12 6v15"/>
        <path d="M3 4h4a5 5 0 0 1 5 3
                 5 5 0 0 1 5-3h4v15h-4
                 a5 5 0 0 0-5 2
                 5 5 0 0 0-5-2H3z"/>
        <path d="M6 9h3"/>
        <path d="M15 9h3"/>
    `,

    lesson: `
        <rect x="3" y="3" width="18" height="13" rx="2"/>
        <path d="M12 16v5"/>
        <path d="M8 21h8"/>
        <path d="m7 11 3-3 3 3 4-5"/>
    `,

    displays: `
        <rect x="3" y="3" width="8" height="8" rx="1"/>
        <rect x="13" y="3" width="8" height="8" rx="1"/>
        <rect x="3" y="13" width="8" height="8" rx="1"/>
        <rect x="13" y="13" width="8" height="8" rx="1"/>
    `,

    clil: `
        <path d="m12 2 10 6-10 6L2 8z"/>
        <path d="m2 12 10 6 10-6"/>
        <path d="m2 16 10 6 10-6"/>
    `,

    eal: `
        <path d="M3 4h12"/>
        <path d="M9 2v2"/>
        <path d="M5 7c2 5 5 8 9 10"/>
        <path d="M13 4c-1 6-5 11-10 13"/>
        <path d="m14 21 4-10 4 10"/>
        <path d="M16 17h4"/>
    `,

    listening: `
        <path d="M3 14v-3a9 9 0 0 1 18 0v3"/>
        <rect x="3" y="12" width="5" height="9" rx="2"/>
        <rect x="16" y="12" width="5" height="9" rx="2"/>
    `,

    writing: `
        <path d="m4 20 4-1 13-13-4-4L4 15z"/>
        <path d="m13 6 5 5"/>
        <path d="M12 21h9"/>
    `,

    reading: `
        <path d="M12 6v15"/>
        <path d="M3 4h4a5 5 0 0 1 5 3
                 5 5 0 0 1 5-3h4v15h-4
                 a5 5 0 0 0-5 2
                 5 5 0 0 0-5-2H3z"/>
    `,

    talking: `
        <path d="M3 4h14v10H8l-5 4z"/>
        <path d="M19 8h3v12l-4-3h-7"/>
        <path d="M6 8h8"/>
        <path d="M6 11h5"/>
    `,

    society: `
        <circle cx="9" cy="7" r="3"/>
        <path d="M2 21v-3a7 7 0 0 1 14 0v3"/>
        <path d="M17 4a3 3 0 0 1 0 6"/>
        <path d="M22 21v-3a6 6 0 0 0-4-6"/>
    `,

    learning: `
        <path d="M22 10 12 5 2 10l10 5 10-5z"/>
        <path d="M6 12v5c3 3 9 3 12 0v-5"/>
        <path d="M22 10v7"/>
    `,

    employability: `
        <rect x="3" y="7" width="18" height="14" rx="2"/>
        <path d="M8 7V3h8v4"/>
        <path d="M3 13h18"/>
        <path d="M10 12v3h4v-3"/>
    `,

    culture: `
        <circle cx="12" cy="12" r="10"/>
        <ellipse cx="12" cy="12" rx="4" ry="10"/>
        <path d="M2 12h20"/>
        <path d="M5 6h14"/>
        <path d="M5 18h14"/>
    `

};


function getLibraryIcon(name) {

    return `

        <svg viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.6"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">

            ${libraryIcons[name] || ""}

        </svg>

    `;

}


/* ==========================
   Language Flags
========================== */

const libraryFlags = {

    French: `
        <svg viewBox="0 0 60 40"
             aria-hidden="true">
            <rect width="20" height="40" fill="#0055A4"/>
            <rect x="20" width="20" height="40" fill="#FFFFFF"/>
            <rect x="40" width="20" height="40" fill="#EF4135"/>
        </svg>
    `,

    German: `
        <svg viewBox="0 0 60 40"
             aria-hidden="true">
            <rect width="60" height="40" fill="#FFCE00"/>
            <rect width="60" height="26.67" fill="#DD0000"/>
            <rect width="60" height="13.33" fill="#000000"/>
        </svg>
    `,

    Spanish: `
        <svg viewBox="0 0 60 40"
             aria-hidden="true">
            <rect width="60" height="40" fill="#AA151B"/>
            <rect y="10" width="60" height="20" fill="#F1BF00"/>
        </svg>
    `

};


/* ==========================
   Resource Categories
========================== */

const libraryCategories = [

    {
        title: "All Resources",
        value: "",
        icon: "all",
        colour: "all"
    },

    {
        title: "Interactive Activities",
        value: "Interactive Activities",
        icon: "interactive",
        colour: "blue"
    },

    {
        title: "Revision Materials",
        value: "Revision Materials",
        icon: "revision",
        colour: "yellow"
    },

    {
        title: "Vocabulary",
        value: "Vocabulary",
        icon: "vocabulary",
        colour: "purple"
    },

    {
        title: "Lesson Resources",
        value: "Lesson Resources",
        icon: "lesson",
        colour: "green"
    },

    {
        title: "Classroom Displays",
        value: "Classroom Displays",
        icon: "displays",
        colour: "orange"
    },

    {
        title: "CLIL",
        value: "CLIL",
        icon: "clil",
        colour: "sky"
    },

    {
        title: "EAL",
        value: "EAL",
        icon: "eal",
        colour: "pink"
    }

];


/* ==========================
   Languages
========================== */

const libraryLanguages = [

    {
        title: "French",
        value: "French",
        colour: "language"
    },

    {
        title: "German",
        value: "German",
        colour: "language"
    },

    {
        title: "Spanish",
        value: "Spanish",
        colour: "language"
    }

];


/* ==========================
   Skills
========================== */

const librarySkills = [

    {
        title: "Listening",
        value: "Listening",
        icon: "listening",
        colour: "blue"
    },

    {
        title: "Writing",
        value: "Writing",
        icon: "writing",
        colour: "yellow"
    },

    {
        title: "Reading",
        value: "Reading",
        icon: "reading",
        colour: "green"
    },

    {
        title: "Talking",
        value: "Talking",
        icon: "talking",
        colour: "purple"
    }

];


/* ==========================
   Curriculum Contexts
========================== */

const libraryContexts = [

    {
        title: "Society",
        value: "Society",
        icon: "society",
        colour: "pink"
    },

    {
        title: "Learning",
        value: "Learning",
        icon: "learning",
        colour: "sky"
    },

    {
        title: "Employability",
        value: "Employability",
        icon: "employability",
        colour: "orange"
    },

    {
        title: "Culture",
        value: "Culture",
        icon: "culture",
        colour: "lilac"
    }

];


/* ==========================
   Generate Results URL
========================== */

function getLibraryResultsUrl(filter, value) {

    const url = new URL(

        "resource-results.html",

        window.location.href

    );

    if (filter && value) {

        url.searchParams.set(filter, value);

    }

    return url.href;

}


/* ==========================
   Generate Shortcut Cards
========================== */

function renderLibraryCards(gridId, items, filterType) {

    const grid = document.getElementById(gridId);

    if (!grid) return;

    grid.innerHTML = items.map(item => `

        <a href="${getLibraryResultsUrl(filterType, item.value)}"

           class="library-card card-${item.colour}">

            ${filterType === "language"

                ? `<span class="language-flag">

                       ${libraryFlags[item.title]}

                   </span>`

                : `<span class="library-card-icon">

                       ${getLibraryIcon(item.icon)}

                   </span>`

            }

            <span class="library-card-title">

                ${item.title}

            </span>

        </a>

    `).join("");

}


renderLibraryCards(
    "category-grid",
    libraryCategories,
    "category"
);

renderLibraryCards(
    "language-grid",
    libraryLanguages,
    "language"
);

renderLibraryCards(
    "skill-grid",
    librarySkills,
    "skill"
);

renderLibraryCards(
    "context-grid",
    libraryContexts,
    "context"
);


/* ==========================
   Search Bar
========================== */

const librarySearchForm =
    document.getElementById("library-search-form");

const librarySearchInput =
    document.getElementById("library-search-input");


if (librarySearchForm && librarySearchInput) {

    librarySearchForm.addEventListener("submit", event => {

        event.preventDefault();

        const searchTerm =
            librarySearchInput.value.trim();

        window.location.href =

            getLibraryResultsUrl("q", searchTerm);

    });

}
