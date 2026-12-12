
/* ==========================================
   MFL RESOURCE HUB
   Resource Search and Filtering
========================================== */


/* ==========================================
   Page Elements
========================================== */

const resultsGrid =
    document.getElementById("resource-grid");

const resultsCount =
    document.getElementById("results-count");

const filterGroups =
    document.getElementById("filter-groups");

const activeFiltersContainer =
    document.getElementById("active-filters");

const resultsSearchInput =
    document.getElementById("results-search-input");

const resultsSearchForm =
    document.getElementById("results-search-form");

const resultsSort =
    document.getElementById("results-sort");

const noResults =
    document.getElementById("no-results");


/* ==========================================
   Responsive Filter Elements
========================================== */

const mobileFilterToggle =
    document.getElementById("mobile-filter-toggle");

const mobileFilterDone =
    document.getElementById("mobile-filter-done");

const resourceFilterPanel =
    document.getElementById("resource-filter-panel");

const filterToggleLabel =
    document.getElementById("filter-toggle-label");

const filterSelectionCount =
    document.getElementById("filter-selection-count");

const mobileFilterMedia =
    window.matchMedia("(max-width: 900px)");

let mobileFiltersOpen = false;


/* ==========================================
   Safe Text Rendering
========================================== */

function escapeResourceText(value) {

    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

}


/* ==========================================
   Dynamic Filter Options
========================================== */

function getUniqueResourceValues(field) {

    return [...new Set(

        resources.flatMap(resource =>
            resource[field] || []
        )

    )].sort((a, b) => a.localeCompare(b));

}


/* ==========================================
   Filter Configuration
========================================== */

const resourceFilters = [

    {
        key: "category",
        label: "Category",
        field: "categories",
        options: resourceConfig.categories
    },

    {
        key: "language",
        label: "Language",
        field: "languages",
        options: resourceConfig.languages
    },

    {
        key: "qualification",
        label: "Qualification",
        field: "qualifications",
        options: resourceConfig.qualifications
    },

    {
        key: "level",
        label: "Level",
        field: "levels",
        options: resourceConfig.levels
    },

    {
        key: "skill",
        label: "Skill",
        field: "skills",
        options: resourceConfig.skills
    },

    {
        key: "context",
        label: "Context",
        field: "contexts",
        options: resourceConfig.contexts
    },

    {
        key: "topic",
        label: "Topic",
        field: "topics",
        options: getUniqueResourceValues("topics")
    },

    {
        key: "subtopic",
        label: "Subtopic",
        field: "subtopics",
        options: getUniqueResourceValues("subtopics")
    },

    {
        key: "language-focus",
        label: "Language Focus",
        field: "languageFocus",
        options: resourceConfig.languageFocus
    },

    {
        key: "grammar",
        label: "Grammar Points",
        field: "grammarPoints",
        options: getUniqueResourceValues("grammarPoints")
    },

    {
        key: "resource-type",
        label: "Resource Type",
        field: "resourceTypes",
        options: resourceConfig.resourceTypes
    },

    {
        key: "format",
        label: "File Format",
        field: "fileFormats",
        options: resourceConfig.fileFormats
    },

    {
        key: "access",
        label: "Access",
        field: "access",
        options: resourceConfig.access
    },

    {
        key: "creator",
        label: "Created By",
        field: "createdBy",
        options: resourceConfig.creators
    }

];


/* ==========================================
   Filter State
========================================== */

const selectedFilters = {};

resourceFilters.forEach(filter => {

    selectedFilters[filter.key] = new Set();

});

let resourceSearchTerm = "";


/* ==========================================
   Responsive Filter Panel
========================================== */

function setMobileFiltersOpen(open) {

    mobileFiltersOpen =
        mobileFilterMedia.matches && Boolean(open);

    resourceFilterPanel.classList.toggle(

        "mobile-filters-open",

        mobileFiltersOpen

    );

    mobileFilterToggle.setAttribute(

        "aria-expanded",

        String(mobileFiltersOpen)

    );

    filterToggleLabel.textContent =

        mobileFiltersOpen

            ? "Hide Filters"

            : "Show Filters";

}


/* ==========================================
   Selected Filter Count
========================================== */

function updateMobileFilterCount() {

    const count = resourceFilters.reduce(

        (total, filter) =>

            total + selectedFilters[filter.key].size,

        0

    );

    filterSelectionCount.textContent = count;

    filterSelectionCount.hidden = count === 0;

    mobileFilterToggle.setAttribute(

        "aria-label",

        `${mobileFiltersOpen ? "Hide" : "Show"} Filters${
            count > 0 ? `, ${count} selected` : ""
        }`

    );

}


/* ==========================================
   Mobile Filter Events
========================================== */

mobileFilterToggle.addEventListener("click", () => {

    setMobileFiltersOpen(!mobileFiltersOpen);

    updateMobileFilterCount();

});


mobileFilterDone.addEventListener("click", () => {

    setMobileFiltersOpen(false);

    updateMobileFilterCount();

    mobileFilterToggle.focus({
        preventScroll: true
    });

    mobileFilterToggle.scrollIntoView({

        block: "nearest",

        behavior: "auto"

    });

});


/* ==========================================
   Responsive Window Changes
========================================== */

mobileFilterMedia.addEventListener("change", () => {

    const focusWasInsidePanel =
        resourceFilterPanel.contains(
            document.activeElement
        );

    const focusWasOnToggle =
        document.activeElement === mobileFilterToggle;

    setMobileFiltersOpen(false);

    updateMobileFilterCount();

    if (mobileFilterMedia.matches &&
        focusWasInsidePanel) {

        mobileFilterToggle.focus();

    } else if (!mobileFilterMedia.matches &&
               focusWasOnToggle) {

        const firstSummary =
            filterGroups.querySelector("summary");

        if (firstSummary) {

            firstSummary.focus();

        }

    }

});


/* ==========================================
   Escape Key Support
========================================== */

resourceFilterPanel.addEventListener("keydown", event => {

    if (event.key === "Escape" && mobileFiltersOpen) {

        event.preventDefault();

        event.stopPropagation();

        setMobileFiltersOpen(false);

        updateMobileFilterCount();

        mobileFilterToggle.focus();

    }

});


/* ==========================================
   Read URL Parameters
========================================== */

function readResourceParameters() {

    const parameters = new URLSearchParams(
        window.location.search
    );

    resourceSearchTerm =
        parameters.get("q") || "";

    resultsSearchInput.value =
        resourceSearchTerm;

    resourceFilters.forEach(filter => {

        const values =
            parameters.getAll(filter.key);

        values.forEach(value => {

            if (filter.options.includes(value)) {

                selectedFilters[filter.key].add(value);

            }

        });

    });

    const sort = parameters.get("sort");

    if (["default", "az", "za"].includes(sort)) {

        resultsSort.value = sort;

    }

}


/* ==========================================
   Update URL Parameters
========================================== */

function updateResourceParameters() {

    const url = new URL(window.location.href);

    url.search = "";

    if (resourceSearchTerm) {

        url.searchParams.set(
            "q",
            resourceSearchTerm
        );

    }

    resourceFilters.forEach(filter => {

        selectedFilters[filter.key].forEach(value => {

            url.searchParams.append(
                filter.key,
                value
            );

        });

    });

    if (resultsSort.value !== "default") {

        url.searchParams.set(
            "sort",
            resultsSort.value
        );

    }

    window.history.replaceState(
        {},
        "",
        url.href
    );

}


/* ==========================================
   Generate Filter Panel
========================================== */

function renderResourceFilters() {

    filterGroups.innerHTML = resourceFilters

        .map(filter => `

            <details class="filter-group"

                ${selectedFilters[filter.key].size > 0
                    ? "open"
                    : ""}>

                <summary>

                    ${escapeResourceText(filter.label)}

                </summary>

                <div class="filter-options">

                    ${filter.options.map(option => `

                        <label class="filter-option">

                            <input type="checkbox"

                                data-filter-key="${escapeResourceText(filter.key)}"

                                value="${escapeResourceText(option)}"

                                ${selectedFilters[filter.key].has(option)
                                    ? "checked"
                                    : ""}>

                            <span>

                                ${escapeResourceText(option)}

                            </span>

                        </label>

                    `).join("")}

                </div>

            </details>

        `).join("");

}


/* ==========================================
   Collapse All Filter Groups
========================================== */

function collapseAllResourceFilters() {

    filterGroups

        .querySelectorAll(".filter-group")

        .forEach(group => {

            group.open = false;

        });

}


/* ==========================================
   Search Text Normalisation
========================================== */

function normaliseResourceText(value) {

    return String(value ?? "")

        .toLowerCase()

        .replace(/ß/g, "ss")

        .normalize("NFD")

        .replace(/[\u0300-\u036f]/g, "")

        .trim();

}


/* ==========================================
   Resource Search Matching
========================================== */

function matchesResourceSearch(resource) {

    if (!resourceSearchTerm.trim()) {

        return true;

    }

    const searchableText = [

        resource.title,
        resource.description,
        ...resource.categories,
        ...resource.languages,
        ...resource.qualifications,
        ...resource.contexts,
        ...resource.topics,
        ...resource.subtopics,
        ...resource.skills,
        ...resource.languageFocus,
        ...resource.grammarPoints,
        ...resource.resourceTypes,
        ...resource.keywords

    ].join(" ");

    const normalisedText =
        normaliseResourceText(searchableText);

    const searchWords =
        normaliseResourceText(resourceSearchTerm)
            .split(/\s+/)
            .filter(Boolean);

    return searchWords.every(word =>

        normalisedText.includes(word)

    );

}


/* ==========================================
   Filter Matching
========================================== */

function matchesResourceFilters(resource) {

    return resourceFilters.every(filter => {

        const selected =
            selectedFilters[filter.key];

        if (selected.size === 0) {

            return true;

        }

        const fieldValue =
            resource[filter.field];

        const resourceValues =
            Array.isArray(fieldValue)
                ? fieldValue
                : [fieldValue];

        return [...selected].some(value =>

            resourceValues.includes(value)

        );

    });

}


/* ==========================================
   Resource Sorting
========================================== */

function sortResourceResults(items) {

    const sorted = [...items];

    if (resultsSort.value === "az") {

        sorted.sort((a, b) =>

            a.title.localeCompare(b.title)

        );

    }

    if (resultsSort.value === "za") {

        sorted.sort((a, b) =>

            b.title.localeCompare(a.title)

        );

    }

    return sorted;

}


/* ==========================================
   Resource Card Appearance
========================================== */

function getResourceAppearance(resource) {

    const categories = resource.categories;

    if (categories.includes("CLIL")) {

        return {
            colour: "sky",
            icon: "library"
        };

    }

    if (categories.includes("EAL")) {

        return {
            colour: "pink",
            icon: "vocabulary"
        };

    }

    if (categories.includes("Interactive Activities")) {

        return {
            colour: "yellow",
            icon: "activities"
        };

    }

    if (categories.includes("Classroom Displays")) {

        return {
            colour: "orange",
            icon: "dashboard"
        };

    }

    if (categories.includes("Vocabulary")) {

        return {
            colour: "purple",
            icon: "vocabulary"
        };

    }

    if (categories.includes("Revision Materials")) {

        return {
            colour: "blue",
            icon: "assignments"
        };

    }

    return {
        colour: "green",
        icon: "library"
    };

}


/* ==========================================
   Generate Individual Resource URL
========================================== */

function getResourcePageUrl(resource) {

    const url = new URL(
        "resource.html",
        window.location.href
    );

    url.searchParams.set(
        "id",
        resource.id
    );

    url.searchParams.set(
        "return",
        window.location.pathname +
        window.location.search
    );

    return url.href;

}


/* ==========================================
   Generate Resource Cards
========================================== */

function renderResourceCard(resource) {

    const appearance =
        getResourceAppearance(resource);

    const metadata = [

        resource.languages.join(", "),

        resource.qualifications.join(", ")

    ].filter(Boolean).join(" · ");

    const accessClass =
        resource.access === "Premium"
            ? "premium"
            : "free";

    return `

        <article class="resource-card">

            <div class="resource-thumbnail
                        card-${appearance.colour}">

                ${getDashboardIcon(appearance.icon)}

            </div>

            <div class="resource-card-content">

                <p class="resource-meta">

                    ${escapeResourceText(metadata)}

                </p>

                <h3 class="resource-title">

                    ${escapeResourceText(resource.title)}

                </h3>

                <p class="resource-description">

                    ${escapeResourceText(resource.description)}

                </p>

                <div class="resource-type-tags">

                    ${resource.resourceTypes.map(type => `

                        <span class="resource-type-tag">

                            ${escapeResourceText(type)}

                        </span>

                    `).join("")}

                </div>

                <div class="resource-card-footer">

                    <span class="resource-access
                                 access-${accessClass}">

                        ${escapeResourceText(resource.access)}

                    </span>

                    <a href="${escapeResourceText(
                        getResourcePageUrl(resource)
                    )}"

                       class="resource-open">

                        View Resource →

                    </a>

                </div>

            </div>

        </article>

    `;

}


/* ==========================================
   Active Filter Tags
========================================== */

function renderActiveResourceFilters() {

    const tags = [];

    if (resourceSearchTerm) {

        tags.push(`

            <button type="button"
                    class="active-filter"
                    data-remove-search="true">

                Search: ${escapeResourceText(resourceSearchTerm)}

                <span aria-hidden="true">×</span>

            </button>

        `);

    }

    resourceFilters.forEach(filter => {

        selectedFilters[filter.key].forEach(value => {

            tags.push(`

                <button type="button"
                        class="active-filter"
                        data-remove-filter="${escapeResourceText(filter.key)}"
                        data-remove-value="${escapeResourceText(value)}">

                    ${escapeResourceText(value)}

                    <span aria-hidden="true">×</span>

                </button>

            `);

        });

    });

    activeFiltersContainer.innerHTML =
        tags.join("");

}


/* ==========================================
   Render Search Results
========================================== */

function renderResourceResults() {

    const matchingResources = resources.filter(resource =>

        matchesResourceSearch(resource) &&

        matchesResourceFilters(resource)

    );

    const sortedResources =
        sortResourceResults(matchingResources);

    /*
       Update the URL before generating resource links.
       This ensures each link contains the current
       search term, filters and sorting preferences.
    */

    updateResourceParameters();

    resultsCount.textContent =

        `${sortedResources.length} ${
            sortedResources.length === 1
                ? "resource"
                : "resources"
        } found`;

    resultsGrid.innerHTML = sortedResources

        .map(renderResourceCard)

        .join("");

    noResults.hidden =
        sortedResources.length !== 0;

    renderActiveResourceFilters();

    updateMobileFilterCount();

}


/* ==========================================
   Synchronise Filter Checkboxes
========================================== */

function syncResourceCheckboxes() {

    filterGroups

        .querySelectorAll("[data-filter-key]")

        .forEach(checkbox => {

            checkbox.checked =

                selectedFilters[checkbox.dataset.filterKey]

                    .has(checkbox.value);

        });

}


/* ==========================================
   Filter Change Events
========================================== */

filterGroups.addEventListener("change", event => {

    const checkbox = event.target;

    if (!checkbox.matches("[data-filter-key]")) {

        return;

    }

    const key = checkbox.dataset.filterKey;

    const value = checkbox.value;

    if (checkbox.checked) {

        selectedFilters[key].add(value);

    } else {

        selectedFilters[key].delete(value);

    }

    renderResourceResults();

});


/* ==========================================
   Search Events
========================================== */

resultsSearchForm.addEventListener("submit", event => {

    event.preventDefault();

    resourceSearchTerm =
        resultsSearchInput.value.trim();

    renderResourceResults();

});


/* ==========================================
   Sorting Events
========================================== */

resultsSort.addEventListener(
    "change",
    renderResourceResults
);


/* ==========================================
   Remove Individual Filters
========================================== */

activeFiltersContainer.addEventListener("click", event => {

    const button =
        event.target.closest("button");

    if (!button) return;

    if (button.dataset.removeSearch) {

        resourceSearchTerm = "";

        resultsSearchInput.value = "";

    }

    if (button.dataset.removeFilter) {

        selectedFilters[button.dataset.removeFilter]

            .delete(button.dataset.removeValue);

    }

    syncResourceCheckboxes();

    renderResourceResults();

});


/* ==========================================
   Clear All Filters
========================================== */

function clearResourceFilters() {

    resourceFilters.forEach(filter => {

        selectedFilters[filter.key].clear();

    });

    resourceSearchTerm = "";

    resultsSearchInput.value = "";

    resultsSort.value = "default";

    syncResourceCheckboxes();

    collapseAllResourceFilters();

    renderResourceResults();

}


document.getElementById("clear-filters")

    .addEventListener(
        "click",
        clearResourceFilters
    );


document.getElementById("reset-search")

    .addEventListener(
        "click",
        clearResourceFilters
    );


/* ==========================================
   Initialise Results Page
========================================== */

readResourceParameters();

renderResourceFilters();

setMobileFiltersOpen(false);

renderResourceResults();
