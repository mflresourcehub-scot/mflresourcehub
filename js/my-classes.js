
(() => {

    "use strict";

    /* ==========================================
       Class Store
    ========================================== */

    const store = window.classesStore;

    if (!store) {
        console.error("Classes store could not be loaded.");
        return;
    }


    /* ==========================================
       Page Elements
    ========================================== */

    const byId = id => document.getElementById(id);

    const grid = byId("classes-grid");
    const search = byId("classes-search");
    const sort = byId("classes-sort");
    const status = byId("classes-status");

    const emptyState = byId("classes-empty-state");
    const emptyIcon = byId("classes-empty-icon");
    const emptyTitle = byId("classes-empty-title");
    const emptyDescription = byId("classes-empty-description");
    const emptyButton = byId("classes-empty-button");

    const tabs = document.querySelectorAll("[data-class-view]");

    const classDialog = byId("create-class-dialog");
    const classForm = byId("create-class-form");
    const className = byId("class-name");
    const classNameError = byId("class-name-error");
    const classNameCounter = byId("class-name-counter");

    const managementDialog = byId("class-management-dialog");
    const managementTitle = byId("management-dialog-title");
    const managementDescription = byId("management-description");
    const managementSummary = byId("management-class-summary");
    const managementWarning = byId("management-warning");
    const managementReport = byId("management-report-section");
    const managementReportStatus = byId("management-report-status");
    const managementDeleteConfirmation = byId("management-delete-confirmation");
    const managementCheckbox = byId("confirm-permanent-delete");
    const managementConfirm = byId("management-confirm-button");
    const managementError = byId("management-error");


    /* ==========================================
       Page State
    ========================================== */

    let activeView = "active";

    let editingClassId = null;

    let managementAction = null;
    let managementClassId = null;

    let statusTimer = null;


    /* ==========================================
       Icons
    ========================================== */

    const icons = {

        users: `
            <circle cx="9" cy="7" r="3"/>
            <path d="M2 21v-3a7 7 0 0 1 14 0v3"/>
            <path d="M17 4a3 3 0 0 1 0 6"/>
            <path d="M22 21v-3a6 6 0 0 0-4-6"/>
        `,

        assignments: `
            <rect x="5" y="4" width="14" height="17" rx="2"/>
            <path d="M9 2h6v4H9z"/>
            <path d="m8 11 1 1 2-2M13 11h3"/>
            <path d="m8 16 1 1 2-2M13 16h3"/>
        `,

        requests: `
            <circle cx="9" cy="7" r="3"/>
            <path d="M2 21v-3a7 7 0 0 1 14 0v3"/>
            <path d="M19 8v6M16 11h6"/>
        `,

        more: `
            <circle cx="12" cy="5" r="1.3"/>
            <circle cx="12" cy="12" r="1.3"/>
            <circle cx="12" cy="19" r="1.3"/>
        `,

        rename: `
            <path d="m13 6 5 5"/>
            <path d="m4 20 4-1 13-13-4-4L4 15z"/>
        `,

        archive: `
            <rect x="3" y="3" width="18" height="5" rx="1"/>
            <path d="M5 8v13h14V8M9 12h6"/>
        `,

        restore: `
            <path d="M3 11a9 9 0 1 1 3 7"/>
            <path d="M3 4v7h7"/>
        `,

        download: `
            <path d="M12 3v12m-5-5 5 5 5-5"/>
            <path d="M4 16v5h16v-5"/>
        `,

        trash: `
            <path d="M3 6h18M9 6V3h6v3"/>
            <path d="m5 6 1 15h12l1-15"/>
            <path d="M10 10v7M14 10v7"/>
        `,

        arrow: `
            <path d="M4 12h16m-6-6 6 6-6 6"/>
        `,

        search: `
            <circle cx="11" cy="11" r="7"/>
            <path d="m16 16 5 5"/>
        `

    };


    function icon(name) {

        return `
            <svg viewBox="0 0 24 24"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="1.8"
                 stroke-linecap="round"
                 stroke-linejoin="round"
                 aria-hidden="true">

                ${icons[name] || ""}

            </svg>
        `;

    }


    /* ==========================================
       Utility Functions
    ========================================== */

    function escapeText(value) {

        return String(value ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    }


    function formatDate(value) {

        if (!value) return "Not available";

        const date = new Date(value);

        if (Number.isNaN(date.getTime())) {
            return "Not available";
        }

        return date.toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });

    }


    function getClassStats(classItem) {

        return {

            pupils:
                (classItem.pupils || []).length,

            requests:
                (classItem.pendingRequests || [])
                    .filter(request =>
                        !request.status ||
                        request.status === "pending"
                    ).length,

            assignments:
                (classItem.assignments || []).length,

            activeAssignments:
                (classItem.assignments || [])
                    .filter(assignment =>
                        assignment.status === "published" ||
                        assignment.status === "active"
                    ).length,

            resources:
                (classItem.sharedResources || []).length

        };

    }


    function showStatus(message, isError = false) {

        clearTimeout(statusTimer);

        status.textContent = message;

        status.classList.toggle("error", isError);

        status.hidden = false;

        statusTimer = setTimeout(() => {
            status.hidden = true;
        }, 5000);

    }


    /* ==========================================
       Summary Cards
    ========================================== */

    function renderSummary() {

        const activeClasses = store.getActive();
        const archivedClasses = store.getArchived();

        const totals = activeClasses.reduce((result, classItem) => {

            const stats = getClassStats(classItem);

            result.pupils += stats.pupils;
            result.requests += stats.requests;
            result.assignments += stats.activeAssignments;

            return result;

        }, {
            pupils: 0,
            requests: 0,
            assignments: 0
        });

        byId("active-class-count").textContent =
            activeClasses.length;

        byId("total-pupil-count").textContent =
            totals.pupils;

        byId("pending-request-count").textContent =
            totals.requests;

        byId("active-assignment-count").textContent =
            totals.assignments;

        byId("active-tab-count").textContent =
            activeClasses.length;

        byId("archived-tab-count").textContent =
            archivedClasses.length;

    }


    /* ==========================================
       Filtering and Sorting
    ========================================== */

    function getVisibleClasses() {

        const query = search.value.trim().toLowerCase();

        let classes = activeView === "archived"
            ? store.getArchived()
            : store.getActive();

        classes = classes.filter(classItem =>
            classItem.name.toLowerCase().includes(query)
        );

        classes.sort((a, b) => {

            switch (sort.value) {

                case "name-asc":
                    return a.name.localeCompare(b.name, "en", {
                        sensitivity: "base"
                    });

                case "name-desc":
                    return b.name.localeCompare(a.name, "en", {
                        sensitivity: "base"
                    });

                case "updated":
                    return new Date(b.updatedAt) -
                           new Date(a.updatedAt);

                default:
                    return new Date(b.createdAt) -
                           new Date(a.createdAt);

            }

        });

        return classes;

    }


    /* ==========================================
       Management Menu
    ========================================== */

    function menuItem(action, label, iconName, danger = false) {

        return `
            <button type="button"
                    class="class-menu-item${danger ? " danger" : ""}"
                    data-class-action="${action}">

                ${icon(iconName)}

                <span>${label}</span>

            </button>
        `;

    }


    function renderClassMenu(classItem) {

        const archived = classItem.status === "archived";

        const menuId =
            `class-menu-${escapeText(classItem.id)}`;

        return `
            <div class="class-menu-wrapper">

                <button type="button"
                        class="class-menu-toggle"
                        data-class-action="menu"
                        aria-label="Manage ${escapeText(classItem.name)}"
                        aria-expanded="false"
                        aria-controls="${menuId}">

                    ${icon("more")}

                </button>

                <div class="class-menu"
                     id="${menuId}"
                     hidden>

                    ${archived
                        ? menuItem(
                            "restore",
                            "Restore Class",
                            "restore"
                        )
                        : `
                            ${menuItem(
                                "rename",
                                "Rename Class",
                                "rename"
                            )}

                            ${menuItem(
                                "archive",
                                "Archive Class",
                                "archive"
                            )}
                        `
                    }

                    ${menuItem(
                        "download",
                        "Download Report",
                        "download"
                    )}

                    <div class="class-menu-divider"></div>

                    ${menuItem(
                        "delete",
                        "Delete Class",
                        "trash",
                        true
                    )}

                </div>

            </div>
        `;

    }


    function closeMenus(restoreFocus = false) {

        grid.querySelectorAll(".class-menu").forEach(menu => {

            if (!menu.hidden) {

                const card = menu.closest(".class-card");

                const toggle =
                    card.querySelector(".class-menu-toggle");

                menu.hidden = true;

                toggle.setAttribute("aria-expanded", "false");

                card.classList.remove("menu-open");

                if (restoreFocus) {
                    toggle.focus();
                }

            }

        });

    }


    function toggleMenu(button) {

        const card = button.closest(".class-card");

        const menu = card.querySelector(".class-menu");

        const shouldOpen = menu.hidden;

        closeMenus();

        if (shouldOpen) {

            menu.hidden = false;

            button.setAttribute("aria-expanded", "true");

            card.classList.add("menu-open");

        }

    }


    /* ==========================================
       Render Class Cards
    ========================================== */

    function renderClassCard(classItem) {

        const archived = classItem.status === "archived";

        const stats = getClassStats(classItem);

        return `
            <article class="class-card${archived ? " archived" : ""}"
                     data-class-id="${escapeText(classItem.id)}">

                <div class="class-card-header">

                    <div class="class-card-icon">

                        ${icon(archived ? "archive" : "users")}

                    </div>

                    <div class="class-card-heading">

                        <h3>${escapeText(classItem.name)}</h3>

                        <span class="class-card-role">
                            ${archived ? "Archived Class" : "Class Owner"}
                        </span>

                    </div>

                    ${renderClassMenu(classItem)}

                </div>

                <div class="class-card-body">

                    <div class="class-card-stat">

                        ${icon("users")}

                        <span>Pupils</span>

                        <strong>${stats.pupils}</strong>

                    </div>

                    <div class="class-card-stat">

                        ${icon("requests")}

                        <span>Pending Requests</span>

                        <strong>${stats.requests}</strong>

                    </div>

                    <div class="class-card-stat">

                        ${icon("assignments")}

                        <span>
                            ${archived
                                ? "Total Assignments"
                                : "Active Assignments"}
                        </span>

                        <strong>
                            ${archived
                                ? stats.assignments
                                : stats.activeAssignments}
                        </strong>

                    </div>

                </div>

                <div class="class-card-footer">

                    <span class="class-card-date">

                        ${archived
                            ? `Archived ${formatDate(classItem.archivedAt)}`
                            : `Created ${formatDate(classItem.createdAt)}`}

                    </span>

                    <button type="button"
                            class="classes-button classes-primary"
                            data-class-action="${archived ? "restore" : "open"}">

                        ${archived
                            ? "Restore Class"
                            : "Open Class"}

                        ${icon(archived ? "restore" : "arrow")}

                    </button>

                </div>

            </article>
        `;

    }


    /* ==========================================
       Empty States
    ========================================== */

    function renderEmptyState(classes) {

        emptyState.hidden = classes.length > 0;

        if (classes.length) return;

        const hasSearch = search.value.trim().length > 0;

        if (hasSearch) {

            emptyIcon.innerHTML = icon("search");

            emptyTitle.textContent = "No matching classes";

            emptyDescription.textContent =
                "Try searching for a different class name.";

            emptyButton.textContent = "Clear Search";

            emptyButton.dataset.emptyAction = "clear";

            emptyButton.hidden = false;

        } else if (activeView === "archived") {

            emptyIcon.innerHTML = icon("archive");

            emptyTitle.textContent = "No archived classes";

            emptyDescription.textContent =
                "Classes you archive will appear here.";

            emptyButton.hidden = true;

        } else {

            emptyIcon.innerHTML = icon("users");

            emptyTitle.textContent = "No active classes yet";

            emptyDescription.textContent =
                "Create a class to organise your pupils, assignments and teaching resources.";

            emptyButton.textContent = "Create Your First Class";

            emptyButton.dataset.emptyAction = "create";

            emptyButton.hidden = false;

        }

    }


    /* ==========================================
       Render Page
    ========================================== */

    function renderPage() {

        closeMenus();

        renderSummary();

        const classes = getVisibleClasses();

        tabs.forEach(tab => {

            const selected =
                tab.dataset.classView === activeView;

            tab.classList.toggle("active", selected);

            tab.setAttribute(
                "aria-pressed",
                String(selected)
            );

        });

        byId("classes-collection-title").textContent =
            activeView === "archived"
                ? "Archived Classes"
                : "Active Classes";

        byId("classes-results-count").textContent =
            `${classes.length} ${classes.length === 1 ? "class" : "classes"}`;

        grid.innerHTML =
            classes.map(renderClassCard).join("");

        renderEmptyState(classes);

    }


    /* ==========================================
       Create / Rename Class
    ========================================== */

    function updateNameCounter() {

        classNameCounter.textContent =
            `${className.value.length} / 80`;

    }


    function openClassForm(classItem = null) {

        editingClassId = classItem?.id || null;

        classForm.reset();

        classNameError.textContent = "";

        className.removeAttribute("aria-invalid");

        byId("create-class-title").textContent =
            classItem ? "Rename Class" : "Create a Class";

        byId("class-form-description").textContent =
            classItem
                ? "Enter a new name for this class."
                : "Give your class a name to get started. You can invite pupils and organise assignments later.";

        byId("class-form-submit").textContent =
            classItem ? "Save Changes" : "Create Class";

        className.value = classItem?.name || "";

        updateNameCounter();

        classDialog.showModal();

        className.focus();

        if (classItem) {
            className.select();
        }

    }


    className.addEventListener("input", () => {

        updateNameCounter();

        classNameError.textContent = "";

        className.removeAttribute("aria-invalid");

    });


    classForm.addEventListener("submit", event => {

        event.preventDefault();

        const name = className.value.trim();

        if (!name) {

            classNameError.textContent =
                "Please enter a class name.";

            className.setAttribute("aria-invalid", "true");

            className.focus();

            return;

        }

        try {

            const result = editingClassId
                ? store.rename(editingClassId, name)
                : store.create(name);

            if (!result || result.success === false) {

                classNameError.textContent =
                    result?.message ||
                    "This class could not be saved.";

                className.setAttribute("aria-invalid", "true");

                className.focus();

                return;

            }

            const wasEditing = Boolean(editingClassId);

            classDialog.close();

            activeView = "active";

            search.value = "";

            renderPage();

            showStatus(
                wasEditing
                    ? `Class renamed to "${name}".`
                    : `Class "${name}" created successfully.`
            );

        } catch (error) {

            console.error(error);

            classNameError.textContent =
                "An error occurred while saving the class.";

        }

    });


    document.querySelectorAll("[data-close-class-dialog]")
        .forEach(button => {

            button.addEventListener("click", () => {
                classDialog.close();
            });

        });


    /* ==========================================
       CSV Report Export
    ========================================== */

    function csvCell(value) {

        let text = String(value ?? "");

        // Prevent spreadsheet formula interpretation.

        if (/^[\s\uFEFF]*[=+\-@]/.test(text) ||
            /^[\t\r\n]/.test(text)) {

            text = "'" + text;

        }

        return `"${text.replace(/"/g, '""')}"`;

    }


    function downloadClassReport(classItem) {

        const stats = getClassStats(classItem);

        const rows = [

            ["MFL Resource Hub", "Class Summary Report"],

            ["Report generated", new Date().toLocaleString("en-GB")],

            ["Class name", classItem.name],

            ["Class ID", classItem.id],

            ["Status", classItem.status],

            ["Date created", formatDate(classItem.createdAt)],

            ["Last updated", formatDate(classItem.updatedAt)],

            ["Date archived", classItem.archivedAt
                ? formatDate(classItem.archivedAt)
                : ""],

            ["Pupils", stats.pupils],

            ["Pending requests", stats.requests],

            ["Total assignments", stats.assignments],

            ["Active assignments", stats.activeAssignments],

            ["Shared resources", stats.resources],

            ["Report scope", "Class summary only"]

        ];

        const csv = "\uFEFF" + rows
            .map(row => row.map(csvCell).join(","))
            .join("\r\n");

        const blob = new Blob([csv], {
            type: "text/csv;charset=utf-8;"
        });

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        const safeName = classItem.name
            .replace(/[^a-zA-Z0-9\u00C0-\u024F _-]/g, "")
            .trim()
            .replace(/\s+/g, "-") || "Class";

        const date = new Date().toISOString().slice(0, 10);

        link.href = url;

        link.download =
            `${safeName}-Class-Report-${date}.csv`;

        document.body.appendChild(link);

        link.click();

        link.remove();

        setTimeout(() => {
            URL.revokeObjectURL(url);
        }, 1000);

    }


    /* ==========================================
       Management Dialog
    ========================================== */

    function openManagementDialog(action, classItem) {

        managementAction = action;

        managementClassId = classItem.id;

        const stats = getClassStats(classItem);

        managementWarning.hidden = true;

        managementReport.hidden = true;

        managementDeleteConfirmation.hidden = true;

        managementCheckbox.checked = false;

        managementConfirm.disabled = false;

        managementReportStatus.textContent = "";

        managementError.textContent = "";

        managementConfirm.className =
            "classes-button classes-primary";

        managementSummary.innerHTML = `
            <h3>${escapeText(classItem.name)}</h3>

            <div class="management-summary-row">
                <span>Pupils</span>
                <strong>${stats.pupils}</strong>
            </div>

            <div class="management-summary-row">
                <span>Pending Requests</span>
                <strong>${stats.requests}</strong>
            </div>

            <div class="management-summary-row">
                <span>Assignments</span>
                <strong>${stats.assignments}</strong>
            </div>

            <div class="management-summary-row">
                <span>Shared Resources</span>
                <strong>${stats.resources}</strong>
            </div>
        `;

        switch (action) {

            case "archive":

                managementTitle.textContent =
                    "Archive Class";

                managementDescription.textContent =
                    "This class will move to Archived Classes. Its records will be retained, and its joining code will be disabled. You can restore the class later.";

                managementConfirm.textContent =
                    "Archive Class";

                break;


            case "restore":

                managementTitle.textContent =
                    "Restore Class";

                managementDescription.textContent =
                    "This class will return to your active classes. Any previous joining code will remain disabled.";

                managementConfirm.textContent =
                    "Restore Class";

                break;


            case "delete":

                managementTitle.textContent =
                    "Delete Class";

                managementWarning.hidden = false;

                managementWarning.textContent =
                    "Warning: permanently deleting a class cannot be undone.";

                managementDescription.textContent =
                    "This will remove the class and its locally stored membership, assignment and resource records.";

                managementReport.hidden = false;

                managementDeleteConfirmation.hidden = false;

                managementConfirm.textContent =
                    "Permanently Delete";

                managementConfirm.className =
                    "classes-button classes-danger";

                managementConfirm.disabled = true;

                break;


            default:
                return;

        }

        managementDialog.showModal();

        managementDialog
            .querySelector("[data-close-management-dialog]")
            .focus();

    }


    managementCheckbox.addEventListener("change", () => {

        if (managementAction === "delete") {

            managementConfirm.disabled =
                !managementCheckbox.checked;

        }

    });


    byId("management-download-report")
        .addEventListener("click", () => {

            const classItem =
                store.get(managementClassId);

            if (!classItem) {

                managementError.textContent =
                    "This class could not be found.";

                return;

            }

            try {

                downloadClassReport(classItem);

                managementReportStatus.textContent =
                    "Report download requested. Check your Downloads folder before deleting.";

            } catch (error) {

                console.error(error);

                managementError.textContent =
                    "The report could not be downloaded.";

            }

        });


    /* ==========================================
       Confirm Management Action
    ========================================== */

    managementConfirm.addEventListener("click", () => {

        managementError.textContent = "";

        const classItem = store.get(managementClassId);

        if (!classItem) {

            managementError.textContent =
                "This class no longer exists.";

            return;

        }

        if (
            managementAction === "delete" &&
            !managementCheckbox.checked
        ) {
            return;
        }

        try {

            let result;
            let message;

            switch (managementAction) {

                case "archive":

                    result = store.archive(classItem.id);

                    message =
                        `"${classItem.name}" has been archived.`;

                    break;


                case "restore":

                    result = store.restore(classItem.id);

                    message =
                        `"${classItem.name}" has been restored.`;

                    break;


                case "delete":

                    result = store.remove(classItem.id);

                    message =
                        `"${classItem.name}" has been permanently deleted.`;

                    break;


                default:
                    return;

            }

            if (
                result === false ||
                result?.success === false
            ) {

                managementError.textContent =
                    result?.message ||
                    "The requested action could not be completed.";

                return;

            }

            // Verify the expected state before reporting success.

            const updatedClass = store.get(classItem.id);

            const completed =
                managementAction === "delete"
                    ? !updatedClass
                    : updatedClass?.status === (
                        managementAction === "archive"
                            ? "archived"
                            : "active"
                    );

            if (!completed) {

                managementError.textContent =
                    "The requested change could not be verified.";

                return;

            }

            managementDialog.close();

            renderPage();

            showStatus(message);

        } catch (error) {

            console.error(error);

            managementError.textContent =
                "An error occurred. No successful change could be confirmed.";

        }

    });


    document.querySelectorAll("[data-close-management-dialog]")
        .forEach(button => {

            button.addEventListener("click", () => {
                managementDialog.close();
            });

        });


    /* ==========================================
       Open Class — Temporary Placeholder
    ========================================== */

    function openClass(classItem) {

        byId("dialog-title").textContent =
            classItem.name;

        byId("dialog-description").textContent =
            "The individual class dashboard will be introduced in Stage 6.4.";

        byId("development-dialog").showModal();

    }


    /* ==========================================
       Class Card Event Delegation
    ========================================== */

    grid.addEventListener("click", event => {

        const button =
            event.target.closest("[data-class-action]");

        if (!button) return;

        const card =
            button.closest("[data-class-id]");

        if (!card) return;

        const classItem =
            store.get(card.dataset.classId);

        if (!classItem) return;

        const action = button.dataset.classAction;

        if (action === "menu") {

            toggleMenu(button);

            return;

        }

        closeMenus(true);

        switch (action) {

            case "open":

                if (classItem.status === "active") {
                    openClass(classItem);
                }

                break;


            case "rename":

                if (classItem.status === "active") {
                    openClassForm(classItem);
                }

                break;


            case "archive":

                if (classItem.status === "active") {
                    openManagementDialog("archive", classItem);
                }

                break;


            case "restore":

                if (classItem.status === "archived") {
                    openManagementDialog("restore", classItem);
                }

                break;


            case "delete":

                openManagementDialog("delete", classItem);

                break;


            case "download":

                try {

                    downloadClassReport(classItem);

                    showStatus(
                        `Report download requested for "${classItem.name}".`
                    );

                } catch (error) {

                    console.error(error);

                    showStatus(
                        "The report could not be downloaded.",
                        true
                    );

                }

                break;

        }

    });


    /* ==========================================
       Close Menus
    ========================================== */

    document.addEventListener("click", event => {

        if (!event.target.closest(".class-menu-wrapper")) {
            closeMenus();
        }

    });


    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMenus(true);
        }

    });


    /* ==========================================
       Navigation and Toolbar Events
    ========================================== */

    tabs.forEach(tab => {

        tab.addEventListener("click", () => {

            activeView = tab.dataset.classView;

            search.value = "";

            renderPage();

        });

    });


    search.addEventListener("input", renderPage);

    sort.addEventListener("change", renderPage);


    byId("create-class-button")
        .addEventListener("click", () => {

            openClassForm();

        });


    emptyButton.addEventListener("click", () => {

        if (emptyButton.dataset.emptyAction === "clear") {

            search.value = "";

            renderPage();

            search.focus();

        } else {

            openClassForm();

        }

    });


    /* ==========================================
       Storage Synchronisation
    ========================================== */

    if (store.changeEvent) {

        window.addEventListener(
            store.changeEvent,
            renderPage
        );

    }


    window.addEventListener("storage", renderPage);


    /* ==========================================
       Initialise Page
    ========================================== */

    renderPage();

})();
