/* ==========================================
   MFL RESOURCE HUB
   My Resources
========================================== */


/* ==========================================
   Language Colour Configuration
========================================== */

const savedResourceLanguageConfig = {

    German: {
        colour: "#E53935",
        flag: "🇩🇪"
    },

    French: {
        colour: "#3155D9",
        flag: "🇫🇷"
    },

    Spanish: {
        colour: "#F28C28",
        flag: "🇪🇸"
    },

    Other: {
        colour: "#8054D9",
        flag: ""
    }

};


/* ==========================================
   Page Elements
========================================== */

const myResourcesSearch =
    document.getElementById("my-resources-search");

const myResourcesSort =
    document.getElementById("collection-sort");

const myCollectionTitle =
    document.getElementById("collection-title");

const myCollectionCount =
    document.getElementById("collection-count");

const myCollectionEmptyState =
    document.getElementById("collection-empty-state");

const myCollectionLinks =
    document.querySelectorAll(".collection-link");

const savedResourceGrid =
    document.getElementById("saved-resource-grid");

const collectionStatus =
    document.getElementById("collection-status");

const newFolderButton =
    document.getElementById("new-folder-button");

const addFolderButton =
    document.getElementById("add-folder-button");

const myResourcesLayout =
    document.getElementById("my-resources-layout");

const mobileCollectionToggle =
    document.getElementById("mobile-collection-toggle");

const mobileCollectionDone =
    document.getElementById("mobile-collection-done");

const mobileCollectionMedia =
    window.matchMedia("(max-width: 1000px)");

const removeResourceDialog =
    document.getElementById("remove-resource-dialog");

const removeResourceDescription =
    document.getElementById("remove-resource-description");


/* ==========================================
   Collection State
========================================== */

let activeCollection = "all";

let activeFolderId = null;

let pendingRemovalId = null;

let openResourceMenu = null;

let collectionStatusTimer = null;

const FOLDER_EXPANSION_KEY =
    "mfl-resource-hub-expanded-folders-v1";

let expandedFolderIds = new Set();

try {

    const storedExpansion = JSON.parse(
        localStorage.getItem(FOLDER_EXPANSION_KEY) || "[]"
    );

    if (Array.isArray(storedExpansion)) {

        expandedFolderIds = new Set(
            storedExpansion.filter(id =>
                typeof id === "string"
            )
        );

    }

} catch (error) {

    console.warn(
        "Folder expansion state could not be restored.",
        error
    );

}


/* ==========================================
   Collection Configuration
========================================== */

const collectionDetails = {

    all: {
        title: "All Resources",
        icon: "library",
        emptyTitle: "Your collection is empty",
        emptyMessage:
            "Save resources from the Resource Library to build your personal collection.",
        buttonText: "Browse Resource Library",
        buttonPath: "resource-library.html"
    },

    favourites: {
        title: "Favourites",
        icon: "favourites",
        emptyTitle: "No favourites yet",
        emptyMessage:
            "Mark your most useful saved resources as favourites to access them quickly.",
        buttonText: "View All Resources",
        buttonPath: null
    },

    created: {
        title: "Created by Me",
        icon: "create",
        emptyTitle: "No created resources yet",
        emptyMessage:
            "Activities you create using the Activity Creation Studio will appear here.",
        buttonText: "Create an Activity",
        buttonPath: null
    }

};


/* ==========================================
   Additional Icons
========================================== */

const savedResourceIcons = {

    heart: `
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21l7.8-8.6a5.5 5.5 0 0 0 1-7.8z"/>
    `,

    more: `
        <circle cx="12" cy="5" r="1.5" fill="currentColor"/>
        <circle cx="12" cy="12" r="1.5" fill="currentColor"/>
        <circle cx="12" cy="19" r="1.5" fill="currentColor"/>
    `,

    trash: `
        <path d="M3 6h18"/>
        <path d="M8 6V3h8v3"/>
        <path d="m5 6 1 15h12l1-15"/>
        <path d="M10 10v7M14 10v7"/>
    `,

    folderPlus: `
        <path d="M3 7V5a2 2 0 0 1 2-2h5l3 4h6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <path d="M12 10v7M8.5 13.5h7"/>
    `,

    search: `
        <circle cx="10.5" cy="10.5" r="7"/>
        <path d="m16 16 5 5"/>
    `,

    file: `
        <path d="M6 2h8l5 5v15H6z"/>
        <path d="M14 2v6h5"/>
        <path d="M9 12h7M9 16h7"/>
    `,

    presentation: `
        <rect x="3" y="3" width="18" height="13" rx="2"/>
        <path d="M12 16v5M8 21l4-5 4 5"/>
        <path d="m7 12 3-4 3 2 4-4"/>
    `,

    headphones: `
        <path d="M3 14v-2a9 9 0 0 1 18 0v2"/>
        <rect x="3" y="12" width="5" height="9" rx="2"/>
        <rect x="16" y="12" width="5" height="9" rx="2"/>
    `,

    book: `
        <path d="M12 5C8 2 3 3 3 3v17s5-1 9 2c4-3 9-2 9-2V3s-5-1-9 2z"/>
        <path d="M12 5v17"/>
    `,

    game: `
        <path d="M6 6h12c3 0 5 10 3 12-2 2-5-3-6-3H9c-1 0-4 5-6 3C1 16 3 6 6 6z"/>
        <path d="M7 9v5M4.5 11.5h5"/>
        <circle cx="16" cy="10" r=".8"/>
        <circle cx="19" cy="13" r=".8"/>
    `,

    warning: `
        <path d="m12 3 10 18H2L12 3z"/>
        <path d="M12 9v5M12 17h.01"/>
    `

};


function getSavedResourceIcon(name) {

    const folderIcons = {

        folderPlus: `
            <path d="M3 7V5a2 2 0 0 1 2-2h5l3 4h6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <path d="M12 11v6M9 14h6"/>
        `,

        folderMinus: `
            <path d="M3 7V5a2 2 0 0 1 2-2h5l3 4h6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <path d="M9 14h6"/>
        `,

        folderMove: `
            <path d="M3 7V5a2 2 0 0 1 2-2h5l3 4h6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <path d="M8 14h8M13 11l3 3-3 3"/>
        `,

        folders: `
            <path d="M3 16V5a2 2 0 0 1 2-2h5l3 3h6"/>
            <path d="M7 11V9a2 2 0 0 1 2-2h4l3 3h4a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z"/>
        `

    };

    const iconContent =
        folderIcons[name] ||
        savedResourceIcons[name];

    if (!iconContent) {

        return getDashboardIcon(name);

    }

    return `
        <svg viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.8"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">

            ${iconContent}

        </svg>
    `;

}


/* ==========================================
   Safe Text Rendering
========================================== */

function escapeSavedResourceText(value) {

    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

}


/* ==========================================
   Resource Appearance
========================================== */

function getSavedResourceAppearance(resource) {

    const languages = resource.languages || [];

    const language =
        languages.length === 1
            ? languages[0]
            : "Other";

    const languageConfig =
        savedResourceLanguageConfig[language] ||
        savedResourceLanguageConfig.Other;

    const types = resource.resourceTypes || [];

    let icon = "library";

    if (types.includes("Interactive Activity")) {

        icon = "game";

    } else if (types.includes("Listening Activity")) {

        icon = "headphones";

    } else if (types.includes("PowerPoint")) {

        icon = "presentation";

    } else if (types.includes("Lesson Pack")) {

        icon = "folder";

    } else if (
        types.includes("Vocabulary List") ||
        types.includes("Flashcards")
    ) {

        icon = "vocabulary";

    } else if (
        types.includes("Booklet") ||
        types.includes("Reading Text") ||
        types.includes("Grammar Guide") ||
        types.includes("Knowledge Organiser")
    ) {

        icon = "book";

    } else if (types.includes("Worksheet")) {

        icon = "file";

    } else if (types.includes("Poster")) {

        icon = "dashboard";

    }

    return {
        colour: languageConfig.colour,
        icon: icon
    };

}


/* ==========================================
   Collection Navigation Icons
========================================== */

function initialiseCollectionIcons() {

    myCollectionLinks.forEach(button => {

        const collection =
            collectionDetails[button.dataset.collection];

        if (!collection) return;

        button.innerHTML = `
            ${getDashboardIcon(collection.icon)}
            <span>${collection.title}</span>
        `;

    });

}


/* ==========================================
   Mobile Collection Navigation
========================================== */

function setMobileCollectionOpen(
    isOpen,
    restoreFocus = false
) {

    if (!myResourcesLayout ||
        !mobileCollectionToggle) {

        return;

    }

    const shouldOpen =
        mobileCollectionMedia.matches && isOpen;

    myResourcesLayout.classList.toggle(
        "mobile-collection-open",
        shouldOpen
    );

    mobileCollectionToggle.setAttribute(
        "aria-expanded",
        String(shouldOpen)
    );

    if (
        !shouldOpen &&
        restoreFocus &&
        mobileCollectionMedia.matches
    ) {

        mobileCollectionToggle.focus();

    }

}


function isMobileCollectionOpen() {

    return Boolean(
        myResourcesLayout?.classList.contains(
            "mobile-collection-open"
        )
    );

}


mobileCollectionToggle?.addEventListener(
    "click",
    () => {

        setMobileCollectionOpen(
            !isMobileCollectionOpen()
        );

    }
);


mobileCollectionDone?.addEventListener(
    "click",
    () => {

        setMobileCollectionOpen(false, true);

    }
);


mobileCollectionMedia.addEventListener(
    "change",
    () => {

        setMobileCollectionOpen(false);

    }
);


/* ==========================================
   Development Dialog
========================================== */

function showMyResourcesDevelopmentDialog(
    title,
    message
) {

    const dialog =
        document.getElementById("development-dialog");

    const heading =
        document.getElementById("dialog-title");

    const description =
        document.getElementById("dialog-description");

    if (!dialog || !heading || !description) {
        return;
    }

    heading.textContent = title;
    description.textContent = message;

    if (!dialog.open) {
        dialog.showModal();
    }

}


/* ==========================================
   Collection Status Messages
========================================== */

function showCollectionStatus(
    message,
    isError = false
) {

    clearTimeout(collectionStatusTimer);

    collectionStatus.textContent = message;

    collectionStatus.classList.toggle(
        "error",
        isError
    );

    collectionStatus.hidden = false;

    if (!isError) {

        collectionStatusTimer = setTimeout(() => {

            collectionStatus.hidden = true;

        }, 3500);

    }

}


function clearCollectionStatus() {

    clearTimeout(collectionStatusTimer);

    collectionStatus.hidden = true;

    collectionStatus.textContent = "";

}


/* ==========================================
   Resource URL
========================================== */

function getSavedResourceUrl(resource) {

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
        window.location.href
    );

    return url.href;

}


/* ==========================================
   Preserve Collection View
========================================== */

function updateCollectionUrl() {

    const url = new URL(window.location.href);

    if (activeFolderId) {

        url.searchParams.set(
            "collection",
            "folder"
        );

        url.searchParams.set(
            "folder",
            activeFolderId
        );

    } else {

        url.searchParams.delete("folder");

        if (activeCollection === "all") {

            url.searchParams.delete("collection");

        } else {

            url.searchParams.set(
                "collection",
                activeCollection
            );

        }

    }

    const query =
        myResourcesSearch.value.trim();

    if (query) {

        url.searchParams.set("q", query);

    } else {

        url.searchParams.delete("q");

    }

    if (myResourcesSort.value === "recent") {

        url.searchParams.delete("sort");

    } else {

        url.searchParams.set(
            "sort",
            myResourcesSort.value
        );

    }

    window.history.replaceState(
        null,
        "",
        url.href
    );

}


/* ==========================================
   Get Collection Resources
========================================== */

function getCollectionResources() {

    if (activeCollection === "created" && !activeFolderId) {
        return [];
    }

    let items = activeFolderId
        ? savedResourcesStore.getByFolder(activeFolderId)
        : savedResourcesStore.getAll();

    if (!activeFolderId && activeCollection === "favourites") {

        items = items.filter(item => item.favourite);

    }

    return items.map(item => ({

        ...item,

        resource: getResourceById(item.resourceId)

    })).filter(item => item.resource);

}


/* ==========================================
   Search Normalisation
========================================== */

function normaliseSavedResourceSearch(value) {

    return String(value ?? "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();

}


/* ==========================================
   Search Saved Resources
========================================== */

function filterSavedResources(items) {

    const query =
        normaliseSavedResourceSearch(
            myResourcesSearch.value
        );

    if (!query) {
        return items;
    }

    const searchWords =
        query.split(/\s+/).filter(Boolean);

    return items.filter(item => {

        const resource = item.resource;

        const searchableText =
            normaliseSavedResourceSearch([

                resource.title,
                resource.description,
                resource.languages,
                resource.qualifications,
                resource.levels,
                resource.categories,
                resource.contexts,
                resource.topics,
                resource.subtopics,
                resource.skills,
                resource.languageFocus,
                resource.grammarPoints,
                resource.resourceTypes,
                resource.fileFormats,
                resource.keywords

            ].flat(Infinity)
             .filter(Boolean)
             .join(" "));

        return searchWords.every(word =>
            searchableText.includes(word)
        );

    });

}


/* ==========================================
   Sort Saved Resources
========================================== */

function sortSavedResources(items) {

    const sorted = [...items];

    const sortBy = myResourcesSort.value;

    const compareTitles = (a, b) =>
        a.resource.title.localeCompare(
            b.resource.title,
            "en",
            { sensitivity: "base" }
        );

    if (sortBy === "az") {

        sorted.sort(compareTitles);

    } else if (sortBy === "za") {

        sorted.sort((a, b) =>
            compareTitles(b, a)
        );

    } else {

        sorted.sort((a, b) =>
            b.savedAt - a.savedAt ||
            compareTitles(a, b)
        );

    }

    return sorted;

}


/* ==========================================
   Render Language and Qualification Tags
========================================== */

function renderSavedResourceTags(resource) {

    const languageTags =
        (resource.languages || []).map(language => {

            const config =
                savedResourceLanguageConfig[language];

            const flag = config?.flag || "";

            return `
                <span class="saved-card-tag">

                    ${flag ? `<span>${flag}</span>` : ""}

                    ${escapeSavedResourceText(language)}

                </span>
            `;

        });

    const qualificationTags =
        (resource.qualifications || []).map(
            qualification => `
                <span class="saved-card-tag">
                    ${escapeSavedResourceText(qualification)}
                </span>
            `
        );

    return [
        ...languageTags,
        ...qualificationTags
    ].join("");

}


/* ==========================================
   Render Resource Metadata
========================================== */

function renderSavedResourceMetadata(resource) {

    const values = [

        ...(resource.resourceTypes || []),

        ...(resource.skills || []),

        ...(resource.languageFocus || [])

    ];

    return escapeSavedResourceText(
        [...new Set(values)].join(" · ")
    );

}


/* ==========================================
   Render Saved Resource Card
========================================== */

function renderSavedResourceCard(item) {

    const resource = item.resource;

    const appearance =
        getSavedResourceAppearance(resource);

    const safeId =
        escapeSavedResourceText(resource.id);

    const safeTitle =
        escapeSavedResourceText(resource.title);

    const url =
        escapeSavedResourceText(
            getSavedResourceUrl(resource)
        );

    const favouriteLabel =
        item.favourite
            ? "Remove from Favourites"
            : "Add to Favourites";

    const folderIds =
        item.folderIds || [];

    const hasFolders =
        folderIds.length > 0;

    return `

        <article
            class="saved-resource-card"
            data-saved-resource-id="${safeId}"
            style="--resource-language-colour: ${appearance.colour}">

            <div class="saved-card-header">

                <div class="saved-card-icon">

                    ${getSavedResourceIcon(appearance.icon)}

                </div>

                <div class="saved-card-controls">

                    <button
                        type="button"
                        class="saved-card-control saved-favourite-button
                            ${item.favourite ? "is-favourite" : ""}"
                        data-saved-action="favourite"
                        aria-pressed="${item.favourite}"
                        aria-label="Favourite: ${safeTitle}"
                        title="${favouriteLabel}">

                        ${getSavedResourceIcon("heart")}

                    </button>

                    <div class="saved-card-menu-wrapper">

                        <button
                            type="button"
                            class="saved-card-control"
                            data-saved-action="menu"
                            aria-label="Options for ${safeTitle}"
                            aria-expanded="false"
                            aria-controls="saved-menu-${safeId}"
                            title="Resource options">

                            ${getSavedResourceIcon("more")}

                        </button>

                        <div
                            class="saved-card-menu"
                            id="saved-menu-${safeId}"
                            hidden>

                            <button
                                type="button"
                                class="saved-card-menu-button"
                                data-saved-action="favourite">

                                ${getSavedResourceIcon("heart")}

                                <span>${favouriteLabel}</span>

                            </button>

                            <button
                                type="button"
                                class="saved-card-menu-button"
                                data-saved-action="add-folder">

                                ${getSavedResourceIcon("folderPlus")}

                                <span>
                                    ${hasFolders
                                        ? "Add to Another Folder"
                                        : "Add to Folder"}
                                </span>

                            </button>

                            ${activeFolderId ? `

                                <button
                                    type="button"
                                    class="saved-card-menu-button"
                                    data-saved-action="move-folder">

                                    ${getSavedResourceIcon("folderMove")}

                                    <span>Move to Folder</span>

                                </button>

                            ` : ""}

                            ${hasFolders ? `

                                <button
                                    type="button"
                                    class="saved-card-menu-button"
                                    data-saved-action="folder">

                                    ${getSavedResourceIcon("folders")}

                                    <span>Manage Folders</span>

                                </button>

                            ` : ""}

                            <div class="saved-card-menu-divider"></div>

                            ${activeFolderId ? `

                                <button
                                    type="button"
                                    class="saved-card-menu-button"
                                    data-saved-action="remove-folder">

                                    ${getSavedResourceIcon("folderMinus")}

                                    <span>Remove from This Folder</span>

                                </button>

                            ` : ""}

                            <button
                                type="button"
                                class="saved-card-menu-button remove-action"
                                data-saved-action="remove">

                                ${getSavedResourceIcon("trash")}

                                <span>Remove from My Resources</span>

                            </button>

                        </div>

                    </div>

                </div>

            </div>

            <h3 class="saved-card-title">

                <a href="${url}">
                    ${safeTitle}
                </a>

            </h3>

            <div class="saved-card-tags">

                ${renderSavedResourceTags(resource)}

            </div>

            <p class="saved-card-meta">

                ${renderSavedResourceMetadata(resource)}

            </p>

            ${hasFolders ? `

                <div class="saved-card-tags">

                    <span class="saved-card-tag">

                        📁 ${folderIds.length}
                        ${folderIds.length === 1
                            ? "folder"
                            : "folders"}

                    </span>

                </div>

            ` : ""}

            <div class="saved-card-actions">

                <a
                    href="${url}"
                    class="btn saved-card-view">

                    View Resource

                </a>

                <button
                    type="button"
                    class="btn saved-card-assign"
                    data-saved-action="assign"
                    ${resource.pupilAccess
                        ? ""
                        : 'disabled title="This resource is not available for pupil assignment"'
                    }>

                    Assign

                </button>

            </div>

        </article>

    `;

}


/* ==========================================
   Render Empty Collection
========================================== */

function renderEmptyCollection(
    hasSearch = false,
    hasError = false
) {

    const collection =
        collectionDetails[activeCollection];

    let title = collection.emptyTitle;

    let message = collection.emptyMessage;

    let icon = collection.icon;

    let buttonText = collection.buttonText;

    let buttonPath = collection.buttonPath;

    if (hasSearch) {

        title = "No matching resources";

        message =
            "Try a different search term or clear your search to see all resources in this collection.";

        icon = "search";

        buttonText = "Clear Search";

        buttonPath = null;

    }

    if (hasError) {

        title = "Collection unavailable";

        message =
            "Your saved resources could not be loaded. Please check that browser storage is available.";

        icon = "warning";

        buttonText = "Try Again";

        buttonPath = null;

    }

    myCollectionEmptyState.innerHTML = `

        <div class="empty-state-icon">

            ${getSavedResourceIcon(icon)}

        </div>

        <h3>${escapeSavedResourceText(title)}</h3>

        <p>${escapeSavedResourceText(message)}</p>

        ${buttonPath
            ? `
                <a href="${buttonPath}"
                   class="btn btn-primary">

                    ${buttonText}

                </a>
            `
            : `
                <button
                    type="button"
                    class="btn btn-primary"
                    id="empty-collection-action">

                    ${buttonText}

                </button>
            `
        }

    `;

    myCollectionEmptyState.hidden = false;

    const emptyAction =
        document.getElementById(
            "empty-collection-action"
        );

    emptyAction?.addEventListener("click", () => {

        if (hasError) {

            renderCollection();

        } else if (hasSearch) {

            myResourcesSearch.value = "";

            updateCollectionUrl();

            renderCollection();

            myResourcesSearch.focus();

        } else if (activeCollection === "favourites") {

            selectCollection("all");

        } else {

            showMyResourcesDevelopmentDialog(

                "Create an Activity",

                "The Activity Creation Studio is currently under development."

            );

        }

    });

}


/* ==========================================
   Update Resource Count
========================================== */

function updateCollectionCount(
    visibleCount,
    totalCount
) {

    const resourceLabel =
        totalCount === 1
            ? "resource"
            : "resources";

    if (visibleCount !== totalCount) {

        myCollectionCount.textContent =
            `${visibleCount} of ${totalCount} ${resourceLabel}`;

        return;

    }

    const prefix =
        activeCollection === "created"
            ? "created"
            : activeCollection === "favourites"
                ? "favourite"
                : "saved";

    myCollectionCount.textContent =
        `${totalCount} ${prefix} ${resourceLabel}`;

}


/* ==========================================
   Render Collection
========================================== */

function renderCollection() {

    closeSavedResourceMenus();

    try {

        if (activeFolderId) {

            const folder = foldersStore.get(activeFolderId);

            if (!folder) {

                selectCollection("all", false);

                return;

            }

            myCollectionTitle.textContent = folder.name;

            renderFolderBreadcrumbs();

        } else {

            collectionBreadcrumbs.innerHTML = "";

            myCollectionTitle.textContent =
                collectionDetails[activeCollection].title;

        }

        const allItems = getCollectionResources();

        const filteredItems =
            filterSavedResources(allItems);

        const sortedItems =
            sortSavedResources(filteredItems);

        updateCollectionCount(
            sortedItems.length,
            allItems.length
        );

        savedResourceGrid.innerHTML =
            sortedItems.map(item =>
                renderSavedResourceCard(item)
            ).join("");

        if (sortedItems.length) {

            myCollectionEmptyState.hidden = true;

        } else {

            const hasSearch =
                Boolean(myResourcesSearch.value.trim()) &&
                allItems.length > 0;

            if (activeFolderId && !hasSearch) {

                renderEmptyFolder();

            } else {

                renderEmptyCollection(hasSearch);

            }

        }

    } catch (error) {

        savedResourceGrid.innerHTML = "";

        myCollectionCount.textContent =
            "Resources unavailable";

        renderEmptyCollection(false, true);

        console.warn(
            "Saved resources could not be loaded.",
            error
        );

    }

}

/* ==========================================
   Select Collection
========================================== */

function selectCollection(
    collectionId,
    resetSearch = true
) {

    if (
        !Object.prototype.hasOwnProperty.call(
            collectionDetails,
            collectionId
        )
    ) {

        return;

    }

    activeCollection = collectionId;

    activeFolderId = null;

    myCollectionLinks.forEach(button => {

        const isActive =
            button.dataset.collection === collectionId;

        button.classList.toggle(
            "active",
            isActive
        );

        button.setAttribute(
            "aria-pressed",
            String(isActive)
        );

    });

    if (resetSearch) {

        myResourcesSearch.value = "";

    }

    clearCollectionStatus();

    updateCollectionUrl();

    renderFolderTree();

    renderCollection();

    if (
        mobileCollectionMedia.matches &&
        isMobileCollectionOpen()
    ) {

        setMobileCollectionOpen(false, true);

    }

}


/* ==========================================
   Close Resource Menus
========================================== */

function closeSavedResourceMenus(
    restoreFocus = false
) {

    if (!openResourceMenu) return;

    const menu = openResourceMenu;

    const toggle =
        menu.parentElement.querySelector(
            '[data-saved-action="menu"]'
        );

    menu.hidden = true;

    toggle?.setAttribute(
        "aria-expanded",
        "false"
    );

    openResourceMenu = null;

    if (restoreFocus) {

        toggle?.focus();

    }

}


/* ==========================================
   Toggle Resource Menu
========================================== */

function toggleSavedResourceMenu(button) {

    const menu =
        button.parentElement.querySelector(
            ".saved-card-menu"
        );

    if (!menu) return;

    const alreadyOpen =
        openResourceMenu === menu;

    closeSavedResourceMenus();

    if (alreadyOpen) return;

    menu.hidden = false;

    button.setAttribute(
        "aria-expanded",
        "true"
    );

    openResourceMenu = menu;

}


/* ==========================================
   Restore Card Focus
========================================== */

function focusSavedResourceControl(
    resourceId,
    actionName
) {

    const cards =
        savedResourceGrid.querySelectorAll(
            ".saved-resource-card"
        );

    const card = Array.from(cards).find(item =>
        item.dataset.savedResourceId === resourceId
    );

    const control = card?.querySelector(
        `[data-saved-action="${actionName}"]`
    );

    if (control) {

        control.focus();

    } else {

        myResourcesSearch.focus();

    }

}


/* ==========================================
   Toggle Favourite
========================================== */

function toggleSavedResourceFavourite(resourceId) {

    try {

        const favourite =
            savedResourcesStore.toggleFavourite(
                resourceId
            );

        if (favourite === null) {

            renderCollection();

            return;

        }

        showCollectionStatus(

            favourite
                ? "Resource added to Favourites."
                : "Resource removed from Favourites."

        );

        focusSavedResourceControl(
            resourceId,
            "favourite"
        );

    } catch (error) {

        showCollectionStatus(
            "Your favourite could not be updated.",
            true
        );

        console.warn(
            "Favourite update failed.",
            error
        );

    }

}


/* ==========================================
   Open Remove Resource Dialog
========================================== */

function openRemoveResourceDialog(resourceId) {

    const resource =
        getResourceById(resourceId);

    if (!resource) return;

    pendingRemovalId = resourceId;

    removeResourceDescription.textContent =
        `Are you sure you want to remove "${resource.title}" from My Resources?`;

    removeResourceDialog.returnValue = "cancel";

    removeResourceDialog.showModal();

}


/* ==========================================
   Confirm Resource Removal
========================================== */

removeResourceDialog.addEventListener(
    "close",
    () => {

        const resourceId =
            pendingRemovalId;

        pendingRemovalId = null;

        if (
            removeResourceDialog.returnValue !== "remove" ||
            !resourceId
        ) {

            if (resourceId) {

                focusSavedResourceControl(
                    resourceId,
                    "menu"
                );

            }

            return;

        }

        try {

            const removed =
                savedResourcesStore.remove(
                    resourceId
                );

            if (removed) {

                showCollectionStatus(
                    "Resource removed from My Resources."
                );

            } else {

                renderCollection();

            }

            myResourcesSearch.focus();

        } catch (error) {

            showCollectionStatus(
                "The resource could not be removed.",
                true
            );

            console.warn(
                "Resource removal failed.",
                error
            );

        }

    }
);


/* ==========================================
   Saved Resource Card Events
========================================== */

savedResourceGrid.addEventListener("click", event => {

    const button = event.target.closest(
        "[data-saved-action]"
    );

    if (!button || button.disabled) return;

    const card = button.closest(
        "[data-saved-resource-id]"
    );

    if (!card) return;

    const resourceId =
        card.dataset.savedResourceId;

    const action =
        button.dataset.savedAction;

    if (action === "menu") {

        toggleSavedResourceMenu(button);

        return;

    }

    closeSavedResourceMenus();

    switch (action) {

        case "favourite":

            toggleSavedResourceFavourite(resourceId);

            break;

        case "remove":

            openRemoveResourceDialog(resourceId);

            break;

        case "folder":

            openResourceFolderDialog(resourceId);

            break;

        case "add-folder":

            openResourceFolderActionDialog(
                resourceId,
                "add"
            );

            break;

        case "move-folder":

            openResourceFolderActionDialog(
                resourceId,
                "move"
            );

            break;

        case "remove-folder":

            removeResourceFromCurrentFolder(resourceId);

            break;

        case "assign":

            const resource =
                getResourceById(resourceId);

            if (!resource?.pupilAccess) return;

            showMyResourcesDevelopmentDialog(

                "Assign to a Class",

                "Class assignments are currently under development."

            );

            break;

    }

});

/* ==========================================
   Close Menus When Clicking Outside
========================================== */

document.addEventListener("click", event => {

    if (
        openResourceMenu &&
        !event.target.closest(
            ".saved-card-menu-wrapper"
        )
    ) {

        closeSavedResourceMenus();

    }

});


/* ==========================================
   Keyboard Navigation
========================================== */

document.addEventListener("keydown", event => {

    if (event.key !== "Escape") return;

    const openDialog =
        document.querySelector("dialog[open]");

    if (openDialog) {
        return;
    }

    if (openResourceMenu) {

        closeSavedResourceMenus(true);

        return;

    }

    if (
        mobileCollectionMedia.matches &&
        isMobileCollectionOpen()
    ) {

        setMobileCollectionOpen(false, true);

    }

});


/* ==========================================
   Collection Navigation Events
========================================== */

myCollectionLinks.forEach(button => {

    button.addEventListener("click", () => {

        selectCollection(
            button.dataset.collection
        );

    });

});


/* ==========================================
   Search and Sort Events
========================================== */

myResourcesSearch.addEventListener(
    "input",
    () => {

        updateCollectionUrl();

        renderCollection();

    }
);


myResourcesSort.addEventListener(
    "change",
    () => {

        updateCollectionUrl();

        renderCollection();

    }
);


/* ==========================================
   Folder Interface Elements
========================================== */

const folderTree =
    document.getElementById("folder-tree");

const collectionBreadcrumbs =
    document.getElementById("collection-breadcrumbs");

const createFolderDialog =
    document.getElementById("create-folder-dialog");

const createFolderForm =
    document.getElementById("create-folder-form");

const folderNameInput =
    document.getElementById("folder-name");

const folderParentSelect =
    document.getElementById("folder-parent");

const folderNameCount =
    document.getElementById("folder-name-count");

const folderFormError =
    document.getElementById("folder-form-error");

const cancelFolderButton =
    document.getElementById("cancel-folder-button");

const confirmFolderButton =
    document.getElementById("confirm-folder-button");

let folderDialogTrigger = null;


/* ==========================================
   Folder Navigation Icons
========================================== */

const folderNavigationIcons = {

    closed: `
        <path d="M3 7V5a2 2 0 0 1 2-2h5l3 4h6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    `,

    open: `
        <path d="M3 19V5a2 2 0 0 1 2-2h5l3 4h6a2 2 0 0 1 2 2"/>
        <path d="M3 19l3-9h16l-3 9z"/>
    `,

    right: `
        <path d="m9 6 6 6-6 6"/>
    `,

    down: `
        <path d="m6 9 6 6 6-6"/>
    `,

    more: `
        <circle cx="12" cy="5" r="1"/>
        <circle cx="12" cy="12" r="1"/>
        <circle cx="12" cy="19" r="1"/>
    `,

    create: `
        <path d="M3 7V5a2 2 0 0 1 2-2h5l3 4h6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <path d="M12 10v7M8.5 13.5h7"/>
    `,

    rename: `
        <path d="m16 3 5 5"/>
        <path d="M4 15 16 3a2.1 2.1 0 0 1 3 0l2 2a2.1 2.1 0 0 1 0 3L9 20l-6 1z"/>
    `,

    move: `
        <path d="M3 7V5a2 2 0 0 1 2-2h5l3 4h6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5"/>
        <path d="M2 12h12"/>
        <path d="m10 8 4 4-4 4"/>
    `,

    delete: `
        <path d="M3 6h18"/>
        <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/>
        <path d="m5 6 1 14a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1l1-14"/>
        <path d="M10 10v7M14 10v7"/>
    `

};


function getFolderNavigationIcon(name) {

    return `

        <svg viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.8"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">

            ${folderNavigationIcons[name] || ""}

        </svg>

    `;

}


/* ==========================================
   Save Folder Expansion State
========================================== */

function saveFolderExpansionState() {

    try {

        localStorage.setItem(
            FOLDER_EXPANSION_KEY,
            JSON.stringify(
                [...expandedFolderIds]
            )
        );

    } catch (error) {

        console.warn(
            "Folder expansion state could not be saved.",
            error
        );

    }

}


/* ==========================================
   Expand Folder Ancestors
========================================== */

function expandFolderAncestors(folderId) {

    const ancestors =
        foldersStore.getAncestors(folderId);

    ancestors.forEach(folder => {

        expandedFolderIds.add(folder.id);

    });

    saveFolderExpansionState();

}


/* ==========================================
   Build Folder Hierarchy
========================================== */

function buildFolderHierarchy() {

    const folders = foldersStore.getAll();

    const childrenByParent = new Map();

    folders.forEach(folder => {

        if (!childrenByParent.has(folder.parentId)) {

            childrenByParent.set(
                folder.parentId,
                []
            );

        }

        childrenByParent
            .get(folder.parentId)
            .push(folder);

    });

    childrenByParent.forEach(children => {

        children.sort((a, b) =>

            a.name.localeCompare(
                b.name,
                "en",
                {
                    sensitivity: "base",
                    numeric: true
                }
            )

        );

    });

    return childrenByParent;

}


/* ==========================================
   Render Folder Branch
========================================== */

function renderFolderBranch(parentId, hierarchy) {

    const folders = hierarchy.get(parentId) || [];

    if (!folders.length) return "";

    return `

        <ul class="folder-tree-list">

            ${folders.map(folder => {

                const safeId =
                    escapeSavedResourceText(folder.id);

                const safeName =
                    escapeSavedResourceText(folder.name);

                const children =
                    hierarchy.get(folder.id) || [];

                const hasChildren =
                    children.length > 0;

                const isExpanded =
                    hasChildren &&
                    expandedFolderIds.has(folder.id);

                const isSelected =
                    activeFolderId === folder.id;

                const resourceCount =
                    savedResourcesStore.getFolderCount(folder.id);

                return `

                    <li
                        class="folder-tree-item"
                        data-folder-id="${safeId}">

                        <div class="folder-tree-row">

                            ${hasChildren ? `

                                <button
                                    type="button"
                                    class="folder-expand-button"
                                    data-folder-action="toggle"
                                    aria-expanded="${isExpanded}"
                                    aria-controls="folder-children-${safeId}"
                                    aria-label="${isExpanded ? "Collapse" : "Expand"} ${safeName}">

                                    ${getFolderNavigationIcon(
                                        isExpanded ? "down" : "right"
                                    )}

                                </button>

                            ` : `

                                <span
                                    class="folder-expand-spacer"
                                    aria-hidden="true">
                                </span>

                            `}

                            <button
                                type="button"
                                class="folder-select-button
                                    ${isSelected ? "active" : ""}"
                                data-folder-action="select"
                                aria-pressed="${isSelected}">

                                ${getFolderNavigationIcon(
                                    isExpanded || isSelected
                                        ? "open"
                                        : "closed"
                                )}

                                <span class="folder-tree-name">
                                    ${safeName}
                                </span>

                                <span class="folder-resource-count">
                                    ${resourceCount}
                                </span>

                            </button>

                            <button
                                type="button"
                                class="folder-options-button"
                                data-folder-action="menu"
                                aria-expanded="false"
                                aria-controls="folder-menu-${safeId}"
                                aria-label="Options for ${safeName}">

                                ${getFolderNavigationIcon("more")}

                            </button>

                        </div>

                        <div
                            id="folder-menu-${safeId}"
                            class="folder-options-menu"
                            hidden>

                            <button
                                type="button"
                                class="folder-options-menu-button"
                                data-folder-action="create">

                                ${getFolderNavigationIcon("create")}

                                <span>Create Subfolder</span>

                            </button>

                            <button
                                type="button"
                                class="folder-options-menu-button"
                                data-folder-action="rename">

                                ${getFolderNavigationIcon("rename")}

                                <span>Rename Folder</span>

                            </button>

                            <button
                                type="button"
                                class="folder-options-menu-button"
                                data-folder-action="move">

                                ${getFolderNavigationIcon("move")}

                                <span>Move Folder</span>

                            </button>

                            <div class="folder-options-menu-divider"></div>

                            <button
                                type="button"
                                class="folder-options-menu-button delete-action"
                                data-folder-action="delete">

                                ${getFolderNavigationIcon("delete")}

                                <span>Delete Folder</span>

                            </button>

                        </div>

                        ${hasChildren ? `

                            <div
                                id="folder-children-${safeId}"
                                class="folder-tree-children"
                                ${isExpanded ? "" : "hidden"}>

                                ${renderFolderBranch(
                                    folder.id,
                                    hierarchy
                                )}

                            </div>

                        ` : ""}

                    </li>

                `;

            }).join("")}

        </ul>

    `;

}

/* ==========================================
   Render Folder Tree
========================================== */

function renderFolderTree() {

    try {

        const hierarchy =
            buildFolderHierarchy();

        const rootFolders =
            hierarchy.get(null) || [];

        if (!rootFolders.length) {

            folderTree.innerHTML = `

                <p class="folder-empty-message">
                    No folders created yet.
                </p>

            `;

            return;

        }

        folderTree.innerHTML =
            renderFolderBranch(
                null,
                hierarchy
            );

    } catch (error) {

        folderTree.innerHTML = `

            <p class="folder-tree-error">

                Your folders could not be loaded.
                Please check that browser storage
                is available.

            </p>

        `;

        console.warn(
            "Folder tree could not be loaded.",
            error
        );

    }

}


/* ==========================================
   Restore Folder Button Focus
========================================== */

function focusFolderControl(
    folderId,
    action
) {

    const folderItem = Array.from(
        folderTree.querySelectorAll(
            ".folder-tree-item"
        )
    ).find(item =>
        item.dataset.folderId === folderId
    );

    const row =
        folderItem?.firstElementChild;

    const control =
        row?.querySelector(
            `[data-folder-action="${action}"]`
        );

    control?.focus();

}


/* ==========================================
   Toggle Folder Expansion
========================================== */

function toggleFolderExpansion(folderId) {

    if (expandedFolderIds.has(folderId)) {

        expandedFolderIds.delete(folderId);

    } else {

        expandedFolderIds.add(folderId);

    }

    saveFolderExpansionState();

    renderFolderTree();

    focusFolderControl(
        folderId,
        "toggle"
    );

}


/* ==========================================
   Select Folder
========================================== */

function selectFolder(
    folderId,
    resetSearch = true
) {

    try {

        if (!foldersStore.exists(folderId)) {

            selectCollection("all", false);

            return;

        }

        activeFolderId = folderId;

        activeCollection = "all";

        expandFolderAncestors(folderId);

        myCollectionLinks.forEach(button => {

            button.classList.remove("active");

            button.setAttribute(
                "aria-pressed",
                "false"
            );

        });

        if (resetSearch) {

            myResourcesSearch.value = "";

        }

        clearCollectionStatus();

        updateCollectionUrl();

        renderFolderTree();

        renderCollection();

        if (
            mobileCollectionMedia.matches &&
            isMobileCollectionOpen()
        ) {

            setMobileCollectionOpen(false, true);

        } else if (!mobileCollectionMedia.matches) {

            focusFolderControl(
                folderId,
                "select"
            );

        }

    } catch (error) {

        showCollectionStatus(
            "The folder could not be opened.",
            true
        );

        console.warn(
            "Folder selection failed.",
            error
        );

    }

}


/* ==========================================
   Folder Tree Events
========================================== */

folderTree.addEventListener(
    "click",
    event => {

        const button =
            event.target.closest(
                "[data-folder-action]"
            );

        if (!button) return;

        const folderItem =
            button.closest(
                ".folder-tree-item"
            );

        if (!folderItem) return;

        const folderId =
            folderItem.dataset.folderId;

        const action =
            button.dataset.folderAction;

        event.preventDefault();
        event.stopPropagation();

        if (action === "menu") {

            toggleFolderOptionsMenu(button);

            return;

        }

        closeFolderOptionsMenus();

        switch (action) {

            case "toggle":

                toggleFolderExpansion(folderId);

                break;

            case "select":

                selectFolder(folderId);

                break;

            case "create":

                openCreateFolderDialog(
                    folderId,
                    folderItem.querySelector(
                        ".folder-options-button"
                    )
                );

                break;

            case "rename":

                openRenameFolderDialog(folderId);

                break;

            case "move":

                openMoveFolderDialog(folderId);

                break;

            case "delete":

                openDeleteFolderDialog(folderId);

                break;

        }

    }
);


/* ==========================================
   Render Folder Breadcrumbs
========================================== */

function renderFolderBreadcrumbs() {

    if (!activeFolderId) {

        collectionBreadcrumbs.innerHTML = "";

        return;

    }

    const path =
        foldersStore.getPath(activeFolderId);

    collectionBreadcrumbs.innerHTML = `

        <button
            type="button"
            class="folder-breadcrumb-link"
            data-breadcrumb-action="root">

            My Folders

        </button>

        ${path.map((folder, index) => {

            const isLast =
                index === path.length - 1;

            const safeName =
                escapeSavedResourceText(folder.name);

            const safeId =
                escapeSavedResourceText(folder.id);

            return `

                <span class="folder-breadcrumb-separator"
                      aria-hidden="true">

                    ${getFolderNavigationIcon("right")}

                </span>

                ${isLast

                    ? `

                        <span
                            class="folder-breadcrumb-current"
                            aria-current="page">

                            ${safeName}

                        </span>

                    `

                    : `

                        <button
                            type="button"
                            class="folder-breadcrumb-link"
                            data-breadcrumb-action="folder"
                            data-breadcrumb-folder="${safeId}">

                            ${safeName}

                        </button>

                    `

                }

            `;

        }).join("")}

    `;

}


/* ==========================================
   Breadcrumb Navigation Events
========================================== */

collectionBreadcrumbs.addEventListener(
    "click",
    event => {

        const button =
            event.target.closest(
                "[data-breadcrumb-action]"
            );

        if (!button) return;

        if (
            button.dataset.breadcrumbAction === "root"
        ) {

            selectCollection("all");

        } else {

            selectFolder(
                button.dataset.breadcrumbFolder
            );

        }

    }
);


/* ==========================================
   Render Empty Folder
========================================== */

function renderEmptyFolder() {

    myCollectionEmptyState.innerHTML = `

        <div class="empty-state-icon">

            ${getFolderNavigationIcon("open")}

        </div>

        <h3>This folder is empty</h3>

        <p>

            Add saved resources to this folder
            to organise your collection.

        </p>

        <button
            type="button"
            class="btn btn-primary"
            id="empty-folder-browse">

            View All Resources

        </button>

    `;

    myCollectionEmptyState.hidden = false;

    document.getElementById(
        "empty-folder-browse"
    ).addEventListener(
        "click",
        () => {

            selectCollection("all");

        }
    );

}


/* ==========================================
   Build Folder Location Options
========================================== */

function populateFolderParentOptions(
    selectedParentId = ""
) {

    const hierarchy =
        buildFolderHierarchy();

    const options = [];

    options.push(
        new Option(
            "My Folders (top level)",
            ""
        )
    );

    function addChildren(
        parentId,
        parentPath = []
    ) {

        const children =
            hierarchy.get(parentId) || [];

        children.forEach(folder => {

            const path = [
                ...parentPath,
                folder.name
            ];

            options.push(

                new Option(
                    path.join(" / "),
                    folder.id
                )

            );

            addChildren(
                folder.id,
                path
            );

        });

    }

    addChildren(null);

    folderParentSelect.replaceChildren(
        ...options
    );

    const parentExists =
        options.some(option =>

            option.value === selectedParentId

        );

    folderParentSelect.value =
        parentExists
            ? selectedParentId
            : "";

}


/* ==========================================
   Folder Name Character Count
========================================== */

function updateFolderNameCount() {

    folderNameCount.textContent =

        `${folderNameInput.value.length}/${foldersStore.maxNameLength} characters`;

}


/* ==========================================
   Folder Form Errors
========================================== */

function showFolderFormError(
    message,
    invalidName = false
) {

    folderFormError.textContent =
        message;

    folderFormError.hidden = false;

    folderNameInput.setAttribute(
        "aria-invalid",
        String(invalidName)
    );

}


function clearFolderFormError() {

    folderFormError.textContent = "";

    folderFormError.hidden = true;

    folderNameInput.removeAttribute(
        "aria-invalid"
    );

}


/* ==========================================
   Open Create Folder Dialog
========================================== */

function openCreateFolderDialog(
    parentId = null,
    trigger = null
) {

    if (createFolderDialog.open) {
        return;
    }

    closeSavedResourceMenus();

    folderDialogTrigger =
        trigger || document.activeElement;

    createFolderForm.reset();

    clearFolderFormError();

    updateFolderNameCount();

    confirmFolderButton.disabled = false;

    folderNameInput.maxLength =
        foldersStore.maxNameLength;

    try {

        populateFolderParentOptions(
            parentId || ""
        );

    } catch (error) {

        showCollectionStatus(
            "Your folders could not be loaded.",
            true
        );

        console.warn(
            "Folder locations could not be loaded.",
            error
        );

        folderDialogTrigger = null;

        return;

    }

    createFolderDialog.showModal();

    folderNameInput.focus();

}


/* ==========================================
   Submit Create Folder Form
========================================== */

createFolderForm.addEventListener(
    "submit",
    event => {

        event.preventDefault();

        clearFolderFormError();

        const name =
            folderNameInput.value;

        const parentId =
            folderParentSelect.value || null;

        confirmFolderButton.disabled = true;

        try {

            const validation =
                foldersStore.validateName(
                    name,
                    parentId
                );

            if (!validation.valid) {

                showFolderFormError(
                    validation.message,
                    true
                );

                folderNameInput.focus();

                return;

            }

            const folder =
                foldersStore.create(
                    validation.name,
                    parentId
                );

            createFolderDialog.close(
                "created"
            );

            selectFolder(folder.id);

            showCollectionStatus(

                parentId

                    ? `Subfolder "${folder.name}" created successfully.`

                    : `Folder "${folder.name}" created successfully.`

            );

        } catch (error) {

            showFolderFormError(

                error.message ||
                "Your folder could not be created. Please try again."

            );

            console.warn(
                "Folder creation failed.",
                error
            );

        } finally {

            confirmFolderButton.disabled = false;

        }

    }
);


/* ==========================================
   Folder Form Input Events
========================================== */

folderNameInput.addEventListener(
    "input",
    () => {

        updateFolderNameCount();

        clearFolderFormError();

    }
);


folderParentSelect.addEventListener(
    "change",
    clearFolderFormError
);


/* ==========================================
   Cancel Folder Creation
========================================== */

cancelFolderButton.addEventListener(
    "click",
    () => {

        createFolderDialog.close(
            "cancel"
        );

    }
);


createFolderDialog.addEventListener(
    "cancel",
    () => {

        createFolderDialog.returnValue =
            "cancel";

    }
);


/* ==========================================
   Restore Focus After Dialog Closes
========================================== */

createFolderDialog.addEventListener(
    "close",
    () => {

        createFolderForm.reset();

        clearFolderFormError();

        updateFolderNameCount();

        if (
            createFolderDialog.returnValue === "created" &&
            activeFolderId
        ) {

            if (mobileCollectionMedia.matches) {

                mobileCollectionToggle.focus();

            } else {

                focusFolderControl(
                    activeFolderId,
                    "select"
                );

            }

        } else if (
            folderDialogTrigger &&
            folderDialogTrigger.isConnected &&
            folderDialogTrigger.getClientRects().length
        ) {

            folderDialogTrigger.focus();

        } else {

            newFolderButton.focus();

        }

        folderDialogTrigger = null;

    }
);


/* ==========================================
   New Folder Button Events
========================================== */

newFolderButton.addEventListener(
    "click",
    event => {

        openCreateFolderDialog(
            activeFolderId,
            event.currentTarget
        );

    }
);


addFolderButton.addEventListener(
    "click",
    event => {

        openCreateFolderDialog(
            null,
            event.currentTarget
        );

    }
);


/* ==========================================
   Folder Options Menus
========================================== */

function closeFolderOptionsMenus(
    restoreFocus = false
) {

    const openButtons =
        folderTree.querySelectorAll(
            '.folder-options-button[aria-expanded="true"]'
        );

    openButtons.forEach(button => {

        button.setAttribute(
            "aria-expanded",
            "false"
        );

        const menu =
            document.getElementById(
                button.getAttribute("aria-controls")
            );

        if (menu) {

            menu.hidden = true;

        }

        if (restoreFocus) {

            button.focus();

        }

    });

}


function toggleFolderOptionsMenu(button) {

    const wasOpen =
        button.getAttribute(
            "aria-expanded"
        ) === "true";

    closeFolderOptionsMenus();

    closeSavedResourceMenus();

    if (wasOpen) return;

    const menu =
        document.getElementById(
            button.getAttribute("aria-controls")
        );

    if (!menu) return;

    menu.hidden = false;

    button.setAttribute(
        "aria-expanded",
        "true"
    );

}


/* ==========================================
   Close Folder Menus Outside Click
========================================== */

document.addEventListener(
    "click",
    event => {

        if (
            !event.target.closest(
                ".folder-options-button, .folder-options-menu"
            )
        ) {

            closeFolderOptionsMenus();

        }

    }
);


/* ==========================================
   Folder Menu Keyboard Navigation
========================================== */

document.addEventListener(
    "keydown",
    event => {

        if (event.key !== "Escape") {
            return;
        }

        if (
            document.querySelector("dialog[open]")
        ) {

            return;

        }

        const openMenu =
            folderTree.querySelector(
                '.folder-options-button[aria-expanded="true"]'
            );

        if (!openMenu) return;

        event.preventDefault();

        event.stopImmediatePropagation();

        closeFolderOptionsMenus(true);

    },
    true
);


/* ==========================================
   Folder Management Elements
========================================== */

const renameFolderDialog =
    document.getElementById("rename-folder-dialog");

const renameFolderForm =
    document.getElementById("rename-folder-form");

const renameFolderName =
    document.getElementById("rename-folder-name");

const renameFolderNameCount =
    document.getElementById("rename-folder-name-count");

const renameFolderError =
    document.getElementById("rename-folder-error");

const cancelRenameFolderButton =
    document.getElementById("cancel-rename-folder-button");

const confirmRenameFolderButton =
    document.getElementById("confirm-rename-folder-button");


const moveFolderDialog =
    document.getElementById("move-folder-dialog");

const moveFolderForm =
    document.getElementById("move-folder-form");

const moveFolderName =
    document.getElementById("move-folder-name");

const moveFolderCurrentLocation =
    document.getElementById("move-folder-current-location");

const moveFolderDestination =
    document.getElementById("move-folder-destination");

const moveFolderError =
    document.getElementById("move-folder-error");

const cancelMoveFolderButton =
    document.getElementById("cancel-move-folder-button");

const confirmMoveFolderButton =
    document.getElementById("confirm-move-folder-button");


const deleteFolderDialog =
    document.getElementById("delete-folder-dialog");

const deleteFolderForm =
    document.getElementById("delete-folder-form");

const deleteFolderName =
    document.getElementById("delete-folder-name");

const deleteFolderDescendantsRow =
    document.getElementById("delete-folder-descendants-row");

const deleteFolderDescendants =
    document.getElementById("delete-folder-descendants");

const deleteFolderError =
    document.getElementById("delete-folder-error");

const cancelDeleteFolderButton =
    document.getElementById("cancel-delete-folder-button");

const confirmDeleteFolderButton =
    document.getElementById("confirm-delete-folder-button");


/* ==========================================
   Folder Management State
========================================== */

let pendingRenameFolderId = null;

let pendingMoveFolderId = null;

let pendingDeleteFolderId = null;

let pendingDeletionSignature = null;


/* ==========================================
   Shared Management Error Handling
========================================== */

function showFolderManagementError(
    element,
    message,
    field = null
) {

    element.textContent = message;

    element.hidden = false;

    if (field) {

        field.setAttribute(
            "aria-invalid",
            "true"
        );

    }

}


function clearFolderManagementError(
    element,
    field = null
) {

    element.textContent = "";

    element.hidden = true;

    if (field) {

        field.removeAttribute(
            "aria-invalid"
        );

    }

}


/* ==========================================
   Restore Management Focus
========================================== */

function restoreFolderManagementFocus(
    folderId
) {

    const sidebarVisible =
        !mobileCollectionMedia.matches ||
        isMobileCollectionOpen();

    if (!sidebarVisible) {

        mobileCollectionToggle.focus();

        return;

    }

    if (folderId) {

        const item = Array.from(
            folderTree.querySelectorAll(
                ".folder-tree-item"
            )
        ).find(element =>

            element.dataset.folderId === folderId

        );

        const button =
            item?.firstElementChild?.querySelector(
                ".folder-options-button"
            );

        if (
            button &&
            button.getClientRects().length
        ) {

            button.focus();

            return;

        }

    }

    addFolderButton.focus();

}


/* ==========================================
   Rename Folder Character Counter
========================================== */

function updateRenameFolderNameCount() {

    renameFolderNameCount.textContent =

        `${renameFolderName.value.length}/${foldersStore.maxNameLength} characters`;

}


/* ==========================================
   Open Rename Folder Dialog
========================================== */

function openRenameFolderDialog(folderId) {

    try {

        const folder =
            foldersStore.get(folderId);

        if (!folder) {

            throw new Error(
                "The selected folder no longer exists."
            );

        }

        pendingRenameFolderId = folderId;

        renameFolderForm.reset();

        clearFolderManagementError(
            renameFolderError,
            renameFolderName
        );

        renameFolderName.maxLength =
            foldersStore.maxNameLength;

        renameFolderName.value =
            folder.name;

        confirmRenameFolderButton.disabled =
            false;

        updateRenameFolderNameCount();

        renameFolderDialog.returnValue =
            "cancel";

        renameFolderDialog.showModal();

        renameFolderName.focus();

        renameFolderName.select();

    } catch (error) {

        pendingRenameFolderId = null;

        showCollectionStatus(
            error.message ||
            "The folder could not be opened.",
            true
        );

    }

}


/* ==========================================
   Rename Folder Form Events
========================================== */

renameFolderName.addEventListener(
    "input",
    () => {

        updateRenameFolderNameCount();

        clearFolderManagementError(
            renameFolderError,
            renameFolderName
        );

    }
);


renameFolderForm.addEventListener(
    "submit",
    event => {

        event.preventDefault();

        clearFolderManagementError(
            renameFolderError,
            renameFolderName
        );

        confirmRenameFolderButton.disabled =
            true;

        try {

            const folder =
                foldersStore.get(
                    pendingRenameFolderId
                );

            if (!folder) {

                throw new Error(
                    "The selected folder no longer exists."
                );

            }

            const validation =
                foldersStore.validateName(

                    renameFolderName.value,

                    folder.parentId,

                    folder.id

                );

            if (!validation.valid) {

                showFolderManagementError(

                    renameFolderError,

                    validation.message,

                    renameFolderName

                );

                renameFolderName.focus();

                return;

            }

            const updatedFolder =
                foldersStore.rename(

                    folder.id,

                    validation.name

                );

            renameFolderDialog.close(
                "renamed"
            );

            showCollectionStatus(

                `Folder renamed to "${updatedFolder.name}".`

            );

        } catch (error) {

            showFolderManagementError(

                renameFolderError,

                error.message ||
                "The folder could not be renamed."

            );

        } finally {

            confirmRenameFolderButton.disabled =
                false;

        }

    }
);


/* ==========================================
   Close Rename Folder Dialog
========================================== */

cancelRenameFolderButton.addEventListener(
    "click",
    () => {

        renameFolderDialog.close("cancel");

    }
);


renameFolderDialog.addEventListener(
    "close",
    () => {

        const folderId =
            pendingRenameFolderId;

        pendingRenameFolderId = null;

        renameFolderForm.reset();

        clearFolderManagementError(
            renameFolderError,
            renameFolderName
        );

        restoreFolderManagementFocus(
            folderId
        );

    }
);


/* ==========================================
   Populate Move Folder Destinations
========================================== */

function populateMoveFolderDestinations(
    folderId,
    selectedParentId = null
) {

    const destinations =
        foldersStore.getMoveDestinations(
            folderId
        );

    const options =
        destinations.map(destination => {

            const label =
                destination.path +

                (
                    destination.isCurrentLocation
                        ? " (current location)"
                        : ""
                );

            return new Option(

                label,

                destination.id || ""

            );

        });

    moveFolderDestination.replaceChildren(
        ...options
    );

    const selectedValue =
        selectedParentId || "";

    const selectionExists =
        options.some(option =>

            option.value === selectedValue

        );

    if (selectionExists) {

        moveFolderDestination.value =
            selectedValue;

    } else {

        moveFolderDestination.selectedIndex =
            -1;

    }

}


/* ==========================================
   Validate Move Folder Selection
========================================== */

function updateMoveFolderValidation() {

    clearFolderManagementError(
        moveFolderError,
        moveFolderDestination
    );

    confirmMoveFolderButton.disabled =
        true;

    try {

        if (
            moveFolderDestination.selectedIndex === -1
        ) {

            showFolderManagementError(

                moveFolderError,

                "Please select a destination.",

                moveFolderDestination

            );

            return false;

        }

        const destinationId =
            moveFolderDestination.value || null;

        const validation =
            foldersStore.validateMove(

                pendingMoveFolderId,

                destinationId

            );

        if (!validation.valid) {

            showFolderManagementError(

                moveFolderError,

                validation.message,

                moveFolderDestination

            );

            return false;

        }

        if (validation.unchanged) {

            return false;

        }

        confirmMoveFolderButton.disabled =
            false;

        return true;

    } catch (error) {

        showFolderManagementError(

            moveFolderError,

            error.message ||
            "The destination could not be checked."

        );

        return false;

    }

}


/* ==========================================
   Open Move Folder Dialog
========================================== */

function openMoveFolderDialog(folderId) {

    try {

        const folder =
            foldersStore.get(folderId);

        if (!folder) {

            throw new Error(
                "The selected folder no longer exists."
            );

        }

        pendingMoveFolderId = folderId;

        moveFolderForm.reset();

        clearFolderManagementError(
            moveFolderError,
            moveFolderDestination
        );

        moveFolderName.textContent =
            folder.name;

        moveFolderCurrentLocation.textContent =

            folder.parentId

                ? foldersStore.getPathText(
                    folder.parentId
                )

                : "My Folders (top level)";

        populateMoveFolderDestinations(

            folderId,

            folder.parentId

        );

        updateMoveFolderValidation();

        moveFolderDialog.returnValue =
            "cancel";

        moveFolderDialog.showModal();

        moveFolderDestination.focus();

    } catch (error) {

        pendingMoveFolderId = null;

        showCollectionStatus(

            error.message ||
            "The folder could not be opened.",

            true

        );

    }

}


/* ==========================================
   Move Folder Form Events
========================================== */

moveFolderDestination.addEventListener(
    "change",
    updateMoveFolderValidation
);


moveFolderForm.addEventListener(
    "submit",
    event => {

        event.preventDefault();

        if (!updateMoveFolderValidation()) {

            return;

        }

        confirmMoveFolderButton.disabled =
            true;

        try {

            const folderId =
                pendingMoveFolderId;

            const destinationId =
                moveFolderDestination.value || null;

            const updatedFolder =
                foldersStore.move(

                    folderId,

                    destinationId

                );

            expandFolderAncestors(folderId);

            if (activeFolderId) {

                expandFolderAncestors(
                    activeFolderId
                );

            }

            renderFolderTree();

            renderCollection();

            moveFolderDialog.close("moved");

            const destinationName =
                destinationId

                    ? foldersStore.getPathText(
                        destinationId
                    )

                    : "My Folders";

            showCollectionStatus(

                `"${updatedFolder.name}" moved to ${destinationName}.`

            );

        } catch (error) {

            showFolderManagementError(

                moveFolderError,

                error.message ||
                "The folder could not be moved."

            );

            confirmMoveFolderButton.disabled =
                false;

        }

    }
);


/* ==========================================
   Close Move Folder Dialog
========================================== */

cancelMoveFolderButton.addEventListener(
    "click",
    () => {

        moveFolderDialog.close("cancel");

    }
);


moveFolderDialog.addEventListener(
    "close",
    () => {

        const folderId =
            pendingMoveFolderId;

        pendingMoveFolderId = null;

        moveFolderForm.reset();

        clearFolderManagementError(
            moveFolderError,
            moveFolderDestination
        );

        restoreFolderManagementFocus(
            folderId
        );

    }
);


/* ==========================================
   Folder Deletion Signature
========================================== */

function getFolderDeletionSignature(summary) {

    return JSON.stringify({

        folderId: summary.folder.id,

        name: summary.folder.name,

        parentId: summary.parentId,

        deletedIds:
            [...summary.deletedFolderIds].sort()

    });

}


/* ==========================================
   Update Folder Deletion Summary
========================================== */

function updateDeleteFolderSummary(summary) {

    deleteFolderName.textContent =
        summary.folder.name;

    const count =
        summary.descendantCount;

    deleteFolderDescendantsRow.hidden =
        count === 0;

    deleteFolderDescendants.textContent =

        count === 1

            ? "1 subfolder will also be deleted."

            : `${count} subfolders will also be deleted.`;

}


/* ==========================================
   Open Delete Folder Dialog
========================================== */

function openDeleteFolderDialog(folderId) {

    try {

        const summary =
            foldersStore.getDeletionSummary(
                folderId
            );

        pendingDeleteFolderId = folderId;

        pendingDeletionSignature =
            getFolderDeletionSignature(
                summary
            );

        clearFolderManagementError(
            deleteFolderError
        );

        updateDeleteFolderSummary(summary);

        confirmDeleteFolderButton.disabled =
            false;

        deleteFolderDialog.returnValue =
            "cancel";

        deleteFolderDialog.showModal();

        cancelDeleteFolderButton.focus();

    } catch (error) {

        pendingDeleteFolderId = null;

        pendingDeletionSignature = null;

        showCollectionStatus(

            error.message ||
            "The folder could not be opened.",

            true

        );

    }

}


/* ==========================================
   Delete Folder Form Events
========================================== */

deleteFolderForm.addEventListener(
    "submit",
    event => {

        event.preventDefault();

        clearFolderManagementError(
            deleteFolderError
        );

        confirmDeleteFolderButton.disabled =
            true;

        try {

            const summary =
                foldersStore.getDeletionSummary(
                    pendingDeleteFolderId
                );

            const currentSignature =
                getFolderDeletionSignature(
                    summary
                );

            if (
                currentSignature !==
                pendingDeletionSignature
            ) {

                pendingDeletionSignature =
                    currentSignature;

                updateDeleteFolderSummary(
                    summary
                );

                showFolderManagementError(

                    deleteFolderError,

                    "The folder structure has changed. Please review the updated details before confirming deletion."

                );

                return;

            }

            const deletedIds =
                new Set(
                    summary.deletedFolderIds
                );

            const selectedFolderWillBeDeleted =
                activeFolderId !== null &&
                deletedIds.has(activeFolderId);

            const result =
                foldersStore.remove(
                    pendingDeleteFolderId
                );

            result.deletedFolderIds.forEach(id => {

                expandedFolderIds.delete(id);

            });

            saveFolderExpansionState();

            deleteFolderDialog.close("deleted");

            if (selectedFolderWillBeDeleted) {

                if (
                    result.parentId &&
                    foldersStore.exists(result.parentId)
                ) {

                    selectFolder(result.parentId);

                } else {

                    selectCollection("all");

                }

            } else {

                renderFolderTree();

                renderCollection();

            }

            const deletedMessage =

                result.descendantCount === 0

                    ? `Folder "${result.folder.name}" deleted.`

                    : `Folder "${result.folder.name}" and ${result.descendantCount} ${result.descendantCount === 1 ? "subfolder" : "subfolders"} deleted.`;

            showCollectionStatus(

                `${deletedMessage} Your saved resources have been retained.`

            );

        } catch (error) {

            showFolderManagementError(

                deleteFolderError,

                error.message ||
                "The folder could not be deleted."

            );

        } finally {

            confirmDeleteFolderButton.disabled =
                false;

        }

    }
);


/* ==========================================
   Close Delete Folder Dialog
========================================== */

cancelDeleteFolderButton.addEventListener(
    "click",
    () => {

        deleteFolderDialog.close("cancel");

    }
);


deleteFolderDialog.addEventListener(
    "close",
    () => {

        const folderId =
            pendingDeleteFolderId;

        const wasDeleted =
            deleteFolderDialog.returnValue ===
            "deleted";

        pendingDeleteFolderId = null;

        pendingDeletionSignature = null;

        clearFolderManagementError(
            deleteFolderError
        );

        restoreFolderManagementFocus(

            wasDeleted
                ? activeFolderId
                : folderId

        );

    }
);


/* ==========================================
   Folder Synchronisation
========================================== */

window.addEventListener(
    foldersStore.changeEvent,
    () => {

        try {

            const existingFolders =
                foldersStore.getAll();

            const existingIds =
                new Set(
                    existingFolders.map(folder =>
                        folder.id
                    )
                );

            expandedFolderIds =
                new Set(

                    [...expandedFolderIds].filter(id =>

                        existingIds.has(id)

                    )

                );

            saveFolderExpansionState();

            if (
                activeFolderId &&
                existingIds.has(activeFolderId)
            ) {

                expandFolderAncestors(
                    activeFolderId
                );

            }

        } catch (error) {

            console.warn(
                "Folder expansion state could not be updated.",
                error
            );

        }

        renderFolderTree();

        renderCollection();

        if (createFolderDialog.open) {

            const previousParent =
                folderParentSelect.value;

            try {

                populateFolderParentOptions(
                    previousParent
                );

                if (
                    previousParent &&
                    folderParentSelect.value !== previousParent
                ) {

                    showFolderFormError(
                        "The selected folder is no longer available. Please choose another location."
                    );

                }

            } catch (error) {

                showFolderFormError(
                    "Folder locations could not be refreshed."
                );

            }

        }

        if (renameFolderDialog.open) {

            try {

                if (
                    !foldersStore.exists(
                        pendingRenameFolderId
                    )
                ) {

                    confirmRenameFolderButton.disabled =
                        true;

                    showFolderManagementError(

                        renameFolderError,

                        "This folder no longer exists."

                    );

                }

            } catch (error) {

                confirmRenameFolderButton.disabled =
                    true;

                showFolderManagementError(

                    renameFolderError,

                    "The folder could not be refreshed."

                );

            }

        }

        if (moveFolderDialog.open) {

            try {

                const previousDestination =

                    moveFolderDestination.selectedIndex === -1

                        ? undefined

                        : moveFolderDestination.value || null;

                const folder =
                    foldersStore.get(
                        pendingMoveFolderId
                    );

                if (!folder) {

                    throw new Error(
                        "This folder no longer exists."
                    );

                }

                moveFolderName.textContent =
                    folder.name;

                moveFolderCurrentLocation.textContent =

                    folder.parentId

                        ? foldersStore.getPathText(
                            folder.parentId
                        )

                        : "My Folders (top level)";

                populateMoveFolderDestinations(

                    folder.id,

                    previousDestination

                );

                if (previousDestination === undefined) {

                    moveFolderDestination.selectedIndex =
                        -1;

                }

                updateMoveFolderValidation();

            } catch (error) {

                confirmMoveFolderButton.disabled =
                    true;

                showFolderManagementError(

                    moveFolderError,

                    error.message ||
                    "The available destinations could not be refreshed."

                );

            }

        }

    }
);


window.addEventListener(
    "pageshow",
    renderFolderTree
);


/* ==========================================
   Initialise Folder Interface
========================================== */

renderFolderTree();

console.log(
    "MFL Resource Hub: Folder interface initialised."
);


/* ==========================================
   Resource Folder Membership Dialog
========================================== */

let pendingResourceFolderId = null;

const resourceFolderDialog =
    document.createElement("dialog");

resourceFolderDialog.id =
    "resource-folder-dialog";

resourceFolderDialog.className =
    "create-folder-dialog folder-management-dialog";

resourceFolderDialog.setAttribute(
    "aria-labelledby",
    "resource-folder-heading"
);

resourceFolderDialog.innerHTML = `

    <div class="folder-dialog-header">

        ${getSavedResourceIcon("folderPlus")}

        <h2 id="resource-folder-heading">
            Manage Folders
        </h2>

    </div>

    <form
        id="resource-folder-form"
        class="create-folder-form"
        novalidate>

        <div class="folder-management-summary">

            <span class="folder-summary-label">
                Selected resource
            </span>

            <div class="folder-summary-name">

                <strong id="resource-folder-name"></strong>

            </div>

        </div>

        <p>

            Select all the folders in which you would
            like this resource to appear.

        </p>

        <div
            id="resource-folder-options"
            class="resource-folder-options"
            role="group"
            aria-label="Available folders">

        </div>

        <div class="resource-folder-footer">

            <span
                id="resource-folder-selection-count"
                aria-live="polite">

                0 folders selected

            </span>

            <button
                type="button"
                id="resource-folder-clear"
                class="resource-folder-clear">

                Clear Selection

            </button>

        </div>

        <p class="folder-form-help">

            Removing a folder selection will not
            remove the resource from My Resources.

        </p>

        <p
            id="resource-folder-error"
            class="folder-form-error"
            role="alert"
            hidden>

        </p>

        <div class="folder-dialog-actions">

            <button
                type="button"
                id="cancel-resource-folder-button"
                class="btn cancel-remove-button">

                Cancel

            </button>

            <button
                type="submit"
                id="confirm-resource-folder-button"
                class="btn btn-primary">

                Save Changes

            </button>

        </div>

    </form>

`;

document.body.appendChild(resourceFolderDialog);


/* ==========================================
   Resource Folder Dialog Styling
========================================== */

const resourceFolderStyles =
    document.createElement("style");

resourceFolderStyles.textContent = `

    .resource-folder-options {

        display: flex;
        flex-direction: column;
        gap: 4px;

        max-height: 280px;
        overflow: auto;

        padding: 10px;

        border: 2px solid #000;
        border-radius: 12px;

        background: #f5f7ff;

    }

    .resource-folder-option {

        display: flex;
        align-items: center;
        gap: 10px;

        min-height: 44px;
        padding: 10px;

        background: #fff;

        border: 1px solid transparent;
        border-radius: 8px;

        cursor: pointer;

    }

    .resource-folder-option:hover {

        background: #e8edff;
        border-color: #3155d9;

    }

    .resource-folder-option:has(input:checked) {

        background: #e8edff;
        border-color: #3155d9;

    }

    .resource-folder-option input {

        width: 19px;
        height: 19px;

        flex-shrink: 0;

        accent-color: #3155d9;
        cursor: pointer;

    }

    .resource-folder-option svg {

        width: 21px;
        height: 21px;

        flex-shrink: 0;

        color: #3155d9;

    }

    .resource-folder-option-name {

        font-size: 0.9rem;
        font-weight: 700;

        overflow-wrap: anywhere;

    }

    .resource-folder-footer {

        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;

        gap: 10px;

        font-size: 0.85rem;
        font-weight: 700;

    }

    .resource-folder-clear {

        font: inherit;
        color: #3155d9;

        background: transparent;
        border: none;

        text-decoration: underline;
        cursor: pointer;

    }

    .resource-folder-empty {

        padding: 20px 10px;
        text-align: center;

        font-size: 0.9rem;

    }

    .resource-folder-empty p {

        margin-bottom: 10px;

    }

    @media (max-width: 600px) {

        .resource-folder-options {

            max-height: 220px;

        }

        .resource-folder-option {

            min-height: 48px;

        }

    }

`;

document.head.appendChild(resourceFolderStyles);


/* ==========================================
   Resource Folder Dialog Elements
========================================== */

const resourceFolderForm =
    document.getElementById("resource-folder-form");

const resourceFolderName =
    document.getElementById("resource-folder-name");

const resourceFolderHeading =
    document.getElementById("resource-folder-heading");

const resourceFolderOptions =
    document.getElementById("resource-folder-options");

const resourceFolderSelectionCount =
    document.getElementById("resource-folder-selection-count");

const resourceFolderClear =
    document.getElementById("resource-folder-clear");

const resourceFolderError =
    document.getElementById("resource-folder-error");

const cancelResourceFolderButton =
    document.getElementById("cancel-resource-folder-button");

const confirmResourceFolderButton =
    document.getElementById("confirm-resource-folder-button");


/* ==========================================
   Get Selected Folder Memberships
========================================== */

function getSelectedResourceFolderIds() {

    return Array.from(

        resourceFolderOptions.querySelectorAll(
            'input[type="checkbox"]:checked'
        )

    ).map(input => input.value);

}


/* ==========================================
   Update Folder Selection Count
========================================== */

function updateResourceFolderSelectionCount() {

    const count =
        getSelectedResourceFolderIds().length;

    resourceFolderSelectionCount.textContent =
        `${count} ${count === 1 ? "folder" : "folders"} selected`;

    resourceFolderClear.disabled =
        count === 0;

}


/* ==========================================
   Render Folder Membership Options
========================================== */

function renderResourceFolderOptions(selectedIds = []) {

    const hierarchy =
        buildFolderHierarchy();

    const rootFolders =
        hierarchy.get(null) || [];

    const selected =
        new Set(selectedIds);

    if (!rootFolders.length) {

        resourceFolderOptions.innerHTML = `

            <div class="resource-folder-empty">

                <p>You have not created any folders yet.</p>

                <p>
                    Use New Folder in My Resources
                    to create your first folder.
                </p>

            </div>

        `;

        confirmResourceFolderButton.disabled = true;

        updateResourceFolderSelectionCount();

        return;

    }

    function renderOptions(parentId, depth = 0) {

        const folders =
            hierarchy.get(parentId) || [];

        return folders.map(folder => {

            const safeId =
                escapeSavedResourceText(folder.id);

            const safeName =
                escapeSavedResourceText(folder.name);

            const indentation =
                Math.min(depth, 8) * 18;

            return `

                <label
                    class="resource-folder-option"
                    style="margin-left: ${indentation}px">

                    <input
                        type="checkbox"
                        name="resourceFolders"
                        value="${safeId}"
                        ${selected.has(folder.id) ? "checked" : ""}>

                    ${getFolderNavigationIcon("closed")}

                    <span class="resource-folder-option-name">

                        ${safeName}

                    </span>

                </label>

                ${renderOptions(folder.id, depth + 1)}

            `;

        }).join("");

    }

    resourceFolderOptions.innerHTML =
        renderOptions(null);

    confirmResourceFolderButton.disabled = false;

    updateResourceFolderSelectionCount();

}


/* ==========================================
   Resource Folder Dialog Errors
========================================== */

function clearResourceFolderError() {

    resourceFolderError.textContent = "";

    resourceFolderError.hidden = true;

}


function showResourceFolderError(message) {

    resourceFolderError.textContent = message;

    resourceFolderError.hidden = false;

}


/* ==========================================
   Open Resource Folder Dialog
========================================== */

function openResourceFolderDialog(resourceId) {

    try {

        const resource =
            getResourceById(resourceId);

        if (!resource || !savedResourcesStore.isSaved(resourceId)) {

            throw new Error(
                "This resource is no longer saved."
            );

        }

        const folderIds =
            savedResourcesStore.getFolderIds(resourceId);

        pendingResourceFolderId = resourceId;

        resourceFolderName.textContent =
            resource.title;

        resourceFolderHeading.textContent =
            folderIds.length
                ? "Manage Folders"
                : "Add to Folder";

        clearResourceFolderError();

        renderResourceFolderOptions(folderIds);

        resourceFolderDialog.returnValue = "cancel";

        resourceFolderDialog.showModal();

        const firstCheckbox =
            resourceFolderOptions.querySelector(
                'input[type="checkbox"]'
            );

        if (firstCheckbox) {

            firstCheckbox.focus();

        } else {

            cancelResourceFolderButton.focus();

        }

    } catch (error) {

        pendingResourceFolderId = null;

        showCollectionStatus(
            error.message || "Folder options could not be opened.",
            true
        );

    }

}


/* ==========================================
   Folder Membership Selection Events
========================================== */

resourceFolderOptions.addEventListener("change", () => {

    clearResourceFolderError();

    updateResourceFolderSelectionCount();

});


resourceFolderClear.addEventListener("click", () => {

    resourceFolderOptions.querySelectorAll(
        'input[type="checkbox"]'
    ).forEach(input => {

        input.checked = false;

    });

    clearResourceFolderError();

    updateResourceFolderSelectionCount();

});


/* ==========================================
   Save Resource Folder Memberships
========================================== */

resourceFolderForm.addEventListener("submit", event => {

    event.preventDefault();

    if (!pendingResourceFolderId) return;

    clearResourceFolderError();

    const resourceId =
        pendingResourceFolderId;

    const selectedIds =
        getSelectedResourceFolderIds();

    confirmResourceFolderButton.disabled = true;

    try {

        savedResourcesStore.setFolderIds(
            resourceId,
            selectedIds
        );

        resourceFolderDialog.close("saved");

        showCollectionStatus(

            selectedIds.length

                ? `Resource saved in ${selectedIds.length} ${
                    selectedIds.length === 1
                        ? "folder"
                        : "folders"
                }.`

                : "Resource removed from all folders. It remains in My Resources."

        );

    } catch (error) {

        showResourceFolderError(

            error.message ||
            "Folder changes could not be saved."

        );

    } finally {

        confirmResourceFolderButton.disabled = false;

    }

});


/* ==========================================
   Cancel and Close Resource Folder Dialog
========================================== */

cancelResourceFolderButton.addEventListener("click", () => {

    resourceFolderDialog.close("cancel");

});


resourceFolderDialog.addEventListener("cancel", () => {

    resourceFolderDialog.returnValue = "cancel";

});


resourceFolderDialog.addEventListener("close", () => {

    const resourceId =
        pendingResourceFolderId;

    pendingResourceFolderId = null;

    resourceFolderOptions.innerHTML = "";

    clearResourceFolderError();

    if (resourceId) {

        focusSavedResourceControl(
            resourceId,
            "menu"
        );

    }

});


/* ==========================================
   Resource Folder Action Dialog
========================================== */

let pendingResourceFolderAction = null;

const resourceFolderActionDialog =
    document.createElement("dialog");

resourceFolderActionDialog.className =
    "create-folder-dialog folder-management-dialog";

resourceFolderActionDialog.id =
    "resource-folder-action-dialog";

resourceFolderActionDialog.setAttribute(
    "aria-labelledby",
    "resource-folder-action-heading"
);

resourceFolderActionDialog.innerHTML = `

    <div class="folder-dialog-header">

        <span id="resource-folder-action-icon"></span>

        <h2 id="resource-folder-action-heading"></h2>

    </div>

    <form class="create-folder-form"
          id="resource-folder-action-form">

        <div class="folder-management-summary">

            <span class="folder-summary-label">
                Selected resource
            </span>

            <div class="folder-summary-name">

                <strong id="resource-folder-action-name"></strong>

            </div>

        </div>

        <p id="resource-folder-action-description"></p>

        <div class="folder-form-field"
             id="resource-folder-action-field">

            <label for="resource-folder-action-destination">

                Destination folder

            </label>

            <select id="resource-folder-action-destination">

            </select>

        </div>

        <p class="folder-form-help"
           id="resource-folder-action-help">

        </p>

        <p class="folder-form-error"
           id="resource-folder-action-error"
           role="alert"
           hidden>

        </p>

        <div class="folder-dialog-actions">

            <button
                type="button"
                class="btn cancel-remove-button"
                id="cancel-resource-folder-action">

                Cancel

            </button>

            <button
                type="submit"
                class="btn btn-primary"
                id="confirm-resource-folder-action">

                Confirm

            </button>

        </div>

    </form>

`;

document.body.appendChild(
    resourceFolderActionDialog
);


/* ==========================================
   Resource Folder Action Elements
========================================== */

const resourceFolderActionForm =
    document.getElementById(
        "resource-folder-action-form"
    );

const resourceFolderActionHeading =
    document.getElementById(
        "resource-folder-action-heading"
    );

const resourceFolderActionIcon =
    document.getElementById(
        "resource-folder-action-icon"
    );

const resourceFolderActionName =
    document.getElementById(
        "resource-folder-action-name"
    );

const resourceFolderActionDescription =
    document.getElementById(
        "resource-folder-action-description"
    );

const resourceFolderActionField =
    document.getElementById(
        "resource-folder-action-field"
    );

const resourceFolderActionDestination =
    document.getElementById(
        "resource-folder-action-destination"
    );

const resourceFolderActionHelp =
    document.getElementById(
        "resource-folder-action-help"
    );

const resourceFolderActionError =
    document.getElementById(
        "resource-folder-action-error"
    );

const cancelResourceFolderAction =
    document.getElementById(
        "cancel-resource-folder-action"
    );

const confirmResourceFolderAction =
    document.getElementById(
        "confirm-resource-folder-action"
    );


/* ==========================================
   Resource Folder Action Errors
========================================== */

function clearResourceFolderActionError() {

    resourceFolderActionError.textContent = "";

    resourceFolderActionError.hidden = true;

}


function showResourceFolderActionError(message) {

    resourceFolderActionError.textContent = message;

    resourceFolderActionError.hidden = false;

}


/* ==========================================
   Populate Resource Folder Destinations
========================================== */

function populateResourceFolderActionDestinations(
    resourceId,
    mode,
    sourceFolderId
) {

    const hierarchy =
        buildFolderHierarchy();

    const existingMemberships =
        savedResourcesStore.getFolderIds(resourceId);

    const options = [

        new Option("Select a folder...", "")

    ];

    function addFolders(parentId, parentPath = []) {

        const folders =
            hierarchy.get(parentId) || [];

        folders.forEach(folder => {

            const path = [
                ...parentPath,
                folder.name
            ];

            const alreadyMember =
                existingMemberships.includes(folder.id);

            const isSource =
                folder.id === sourceFolderId;

            const allowed =

                mode === "add"
                    ? !alreadyMember
                    : !isSource;

            if (allowed) {

                const label =

                    path.join(" / ") +

                    (
                        mode === "move" && alreadyMember

                            ? " (already contains resource)"

                            : ""
                    );

                options.push(

                    new Option(label, folder.id)

                );

            }

            addFolders(folder.id, path);

        });

    }

    addFolders(null);

    resourceFolderActionDestination.replaceChildren(
        ...options
    );

    resourceFolderActionDestination.value = "";

    confirmResourceFolderAction.disabled = true;

    return options.length - 1;

}


/* ==========================================
   Open Resource Folder Action Dialog
========================================== */

function openResourceFolderActionDialog(
    resourceId,
    mode
) {

    if (resourceFolderActionDialog.open) return;

    try {

        if (!["add", "move", "remove"].includes(mode)) {

            throw new Error("Invalid folder action.");

        }

        const resource =
            getResourceById(resourceId);

        if (
            !resource ||
            !savedResourcesStore.isSaved(resourceId)
        ) {

            throw new Error(
                "This resource is no longer saved."
            );

        }

        const sourceFolderId =
            activeFolderId;

        const sourceFolder =
            sourceFolderId
                ? foldersStore.get(sourceFolderId)
                : null;

        if (
            mode !== "add" &&
            (
                !sourceFolder ||
                !savedResourcesStore.isInFolder(
                    resourceId,
                    sourceFolderId
                )
            )
        ) {

            throw new Error(
                "The resource is not in the selected folder."
            );

        }

        pendingResourceFolderAction = {

            resourceId,

            mode,

            sourceFolderId

        };

        clearResourceFolderActionError();

        resourceFolderActionName.textContent =
            resource.title;

        resourceFolderActionField.hidden = false;

        resourceFolderActionField.style.display = "";

        confirmResourceFolderAction.className =
            "btn btn-primary";

        if (mode === "add") {

            resourceFolderActionHeading.textContent =
                savedResourcesStore.getFolderIds(
                    resourceId
                ).length
                    ? "Add to Another Folder"
                    : "Add to Folder";

            resourceFolderActionIcon.innerHTML =
                getSavedResourceIcon("folderPlus");

            resourceFolderActionDescription.textContent =
                "Choose a folder for this resource.";

            resourceFolderActionHelp.textContent =
                "All existing folder memberships will be retained.";

            confirmResourceFolderAction.textContent =
                "Add to Folder";

        }

        if (mode === "move") {

            resourceFolderActionHeading.textContent =
                "Move to Folder";

            resourceFolderActionIcon.innerHTML =
                getSavedResourceIcon("folderMove");

            resourceFolderActionDescription.textContent =
                `Move this resource from "${sourceFolder.name}" to another folder.`;

            resourceFolderActionHelp.textContent =
                "Other folder memberships and favourites will not be affected.";

            confirmResourceFolderAction.textContent =
                "Move Resource";

        }

        if (mode === "remove") {

            resourceFolderActionHeading.textContent =
                "Remove from This Folder";

            resourceFolderActionIcon.innerHTML =
                getSavedResourceIcon("folderMinus");

            resourceFolderActionDescription.textContent =
                `Remove this resource from "${sourceFolder.name}"?`;

            resourceFolderActionHelp.textContent =
                "The resource will remain in All Resources and any other folders.";

            resourceFolderActionField.hidden = true;

            resourceFolderActionField.style.display =
                "none";

            confirmResourceFolderAction.textContent =
                "Remove from Folder";

            confirmResourceFolderAction.className =
                "btn confirm-remove-button";

            confirmResourceFolderAction.disabled =
                false;

        } else {

            const destinationCount =
                populateResourceFolderActionDestinations(
                    resourceId,
                    mode,
                    sourceFolderId
                );

            if (!destinationCount) {

                showResourceFolderActionError(

                    mode === "add"

                        ? "There are no additional folders available. Create a new folder first."

                        : "There are no other folders available."

                );

            }

        }

        resourceFolderActionDialog.returnValue =
            "cancel";

        resourceFolderActionDialog.showModal();

        if (mode === "remove") {

            cancelResourceFolderAction.focus();

        } else {

            resourceFolderActionDestination.focus();

        }

    } catch (error) {

        pendingResourceFolderAction = null;

        showCollectionStatus(

            error.message ||
            "The folder action could not be opened.",

            true

        );

    }

}


/* ==========================================
   Resource Folder Destination Selection
========================================== */

resourceFolderActionDestination.addEventListener(
    "change",
    () => {

        clearResourceFolderActionError();

        confirmResourceFolderAction.disabled =
            !resourceFolderActionDestination.value;

    }
);


/* ==========================================
   Confirm Resource Folder Action
========================================== */

resourceFolderActionForm.addEventListener(
    "submit",
    event => {

        event.preventDefault();

        if (!pendingResourceFolderAction) return;

        clearResourceFolderActionError();

        const {

            resourceId,

            mode,

            sourceFolderId

        } = pendingResourceFolderAction;

        const destinationId =
            resourceFolderActionDestination.value;

        confirmResourceFolderAction.disabled =
            true;

        try {

            if (!savedResourcesStore.isSaved(resourceId)) {

                throw new Error(
                    "This resource is no longer saved."
                );

            }

            let message = "";

            if (mode === "add" || mode === "move") {

                if (!destinationId) {

                    throw new Error(
                        "Please select a destination folder."
                    );

                }

                const destination =
                    foldersStore.get(destinationId);

                if (!destination) {

                    throw new Error(
                        "The destination folder no longer exists."
                    );

                }

                if (mode === "add") {

                    savedResourcesStore.addToFolder(
                        resourceId,
                        destinationId
                    );

                    message =
                        `Resource added to "${destination.name}".`;

                }

                if (mode === "move") {

                    if (
                        !foldersStore.exists(sourceFolderId) ||
                        sourceFolderId === destinationId
                    ) {

                        throw new Error(
                            "The source or destination folder is invalid."
                        );

                    }

                    savedResourcesStore.moveBetweenFolders(
                        resourceId,
                        sourceFolderId,
                        destinationId
                    );

                    message =
                        `Resource moved to "${destination.name}".`;

                }

            }

            if (mode === "remove") {

                const source =
                    foldersStore.get(sourceFolderId);

                if (!source) {

                    throw new Error(
                        "The selected folder no longer exists."
                    );

                }

                const removed =
                    savedResourcesStore.removeFromFolder(
                        resourceId,
                        sourceFolderId
                    );

                if (!removed) {

                    throw new Error(
                        "The resource is no longer in this folder."
                    );

                }

                message =
                    `Resource removed from "${source.name}". It remains in My Resources.`;

            }

            resourceFolderActionDialog.close(
                "confirmed"
            );

            showCollectionStatus(message);

        } catch (error) {

            showResourceFolderActionError(

                error.message ||
                "The folder action could not be completed."

            );

        } finally {

            confirmResourceFolderAction.disabled =
                false;

        }

    }
);


/* ==========================================
   Cancel Resource Folder Action
========================================== */

cancelResourceFolderAction.addEventListener(
    "click",
    () => {

        resourceFolderActionDialog.close(
            "cancel"
        );

    }
);


resourceFolderActionDialog.addEventListener(
    "cancel",
    () => {

        resourceFolderActionDialog.returnValue =
            "cancel";

    }
);


resourceFolderActionDialog.addEventListener(
    "close",
    () => {

        const previousAction =
            pendingResourceFolderAction;

        pendingResourceFolderAction = null;

        clearResourceFolderActionError();

        resourceFolderActionForm.reset();

        if (previousAction) {

            focusSavedResourceControl(
                previousAction.resourceId,
                "menu"
            );

        }

    }
);


/* ==========================================
   Remove Resource from Current Folder
========================================== */

function removeResourceFromCurrentFolder(resourceId) {

    if (!activeFolderId) return;

    openResourceFolderActionDialog(
        resourceId,
        "remove"
    );

}


/* ==========================================
   Refresh Open Resource Folder Dialog
========================================== */

function refreshResourceFolderDialog() {

    if (!resourceFolderDialog.open) return;

    try {

        if (
            !pendingResourceFolderId ||
            !savedResourcesStore.isSaved(pendingResourceFolderId)
        ) {

            showResourceFolderError(
                "This resource is no longer saved."
            );

            confirmResourceFolderButton.disabled = true;

            return;

        }

        const selectedIds =
            getSelectedResourceFolderIds();

        renderResourceFolderOptions(selectedIds);

    } catch (error) {

        confirmResourceFolderButton.disabled = true;

        showResourceFolderError(
            "The available folders could not be refreshed."
        );

    }

}


/* ==========================================
   Saved Resource Synchronisation
========================================== */

window.addEventListener(

    savedResourcesStore.changeEvent,

    () => {

        renderFolderTree();

        renderCollection();

        refreshResourceFolderDialog();

    }

);


window.addEventListener(

    foldersStore.changeEvent,

    refreshResourceFolderDialog

);


window.addEventListener(

    "pageshow",

    () => {

        renderFolderTree();

        renderCollection();

    }

);


/* ==========================================
   Restore Previous Collection View
========================================== */

function restoreCollectionView() {

    const parameters =
        new URLSearchParams(
            window.location.search
        );

    const requestedCollection =
        parameters.get("collection");

    const requestedFolder =
        parameters.get("folder");

    const requestedSort =
        parameters.get("sort");

    const validSortOptions = [
        "recent",
        "az",
        "za"
    ];

    myResourcesSort.value =
        validSortOptions.includes(requestedSort)
            ? requestedSort
            : "recent";

    myResourcesSearch.value =
        parameters.get("q") || "";

    if (
        requestedCollection === "folder" &&
        requestedFolder
    ) {

        try {

            if (
                foldersStore.exists(requestedFolder)
            ) {

                selectFolder(
                    requestedFolder,
                    false
                );

                return;

            }

        } catch (error) {

            console.warn(
                "Previous folder could not be restored.",
                error
            );

        }

    }

    const collection =
        Object.prototype.hasOwnProperty.call(
            collectionDetails,
            requestedCollection
        )
            ? requestedCollection
            : "all";

    selectCollection(
        collection,
        false
    );

}


/* ==========================================
   Initialise Page
========================================== */

initialiseCollectionIcons();

restoreCollectionView();

setMobileCollectionOpen(false);

console.log(
    "MFL Resource Hub: My Resources page initialised."
);