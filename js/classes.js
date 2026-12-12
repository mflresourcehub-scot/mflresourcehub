
/* ==========================================
   MFL RESOURCE HUB
   Classes Data Store
   Local Prototype — Fictional Data Only
========================================== */

(function () {

    "use strict";

    const STORAGE_KEY =
        "mfl-resource-hub-classes-v1";

    const CHANGE_EVENT =
        "mfl-classes-changed";


    /* ==========================================
       Read and Write Storage
    ========================================== */

    function read() {

        const stored = localStorage.getItem(STORAGE_KEY);

        if (stored === null) {
            return [];
        }

        const classes = JSON.parse(stored);

        if (!Array.isArray(classes)) {
            throw new Error("Invalid class storage.");
        }

        return classes;

    }


    function write(classes) {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(classes)
        );

        window.dispatchEvent(
            new CustomEvent(CHANGE_EVENT)
        );

    }


    /* ==========================================
       Generate Unique Class ID
    ========================================== */

    function generateId() {

        return "CLS-" + crypto.randomUUID();

    }


    /* ==========================================
       Retrieve Classes
    ========================================== */

    function getAll() {

        return read();

    }


    function get(id) {

        return read().find(
            item => item.id === id
        ) || null;

    }


    function getActive() {

        return read().filter(
            item => item.status === "active"
        );

    }


    function getArchived() {

        return read().filter(
            item => item.status === "archived"
        );

    }


    function exists(id) {

        return Boolean(get(id));

    }


    /* ==========================================
       Validate Class Name
    ========================================== */

    function validateName(name, excludeId = null) {

        const cleanName = String(name ?? "").trim();

        if (!cleanName) {

            return {
                valid: false,
                message: "Please enter a class name."
            };

        }

        if (cleanName.length > 80) {

            return {
                valid: false,
                message:
                    "Class names must be 80 characters or fewer."
            };

        }

        const duplicate = read().some(item =>

            item.id !== excludeId &&
            item.status === "active" &&
            item.name.toLowerCase() ===
                cleanName.toLowerCase()

        );

        if (duplicate) {

            return {
                valid: false,
                message:
                    "An active class with this name already exists."
            };

        }

        return {
            valid: true,
            name: cleanName
        };

    }


    /* ==========================================
       Create Class
    ========================================== */

    function create(name) {

        const validation = validateName(name);

        if (!validation.valid) {

            return {
                success: false,
                message: validation.message
            };

        }

        const now = new Date().toISOString();

        const newClass = {

            id: generateId(),

            name: validation.name,

            status: "active",

            createdAt: now,

            updatedAt: now,

            archivedAt: null,

            ownerId: "prototype-teacher",

            coTeachers: [],

            pupils: [],

            pendingRequests: [],

            assignments: [],

            sharedResources: [],

            joining: {

                enabled: false,

                code: null,

                generatedAt: null

            }

        };

        const classes = read();

        classes.push(newClass);

        write(classes);

        return {

            success: true,

            class: newClass

        };

    }


    /* ==========================================
       Rename Class
    ========================================== */

    function rename(id, name) {

        const classes = read();

        const item = classes.find(
            entry => entry.id === id
        );

        if (!item) {

            return {
                success: false,
                message: "Class not found."
            };

        }

        if (item.status === "archived") {

            return {
                success: false,
                message:
                    "Restore this class before renaming it."
            };

        }

        const validation = validateName(name, id);

        if (!validation.valid) {

            return {
                success: false,
                message: validation.message
            };

        }

        item.name = validation.name;

        item.updatedAt = new Date().toISOString();

        write(classes);

        return {

            success: true,

            class: item

        };

    }


    /* ==========================================
       Archive Class
    ========================================== */

    function archive(id) {

        const classes = read();

        const item = classes.find(
            entry => entry.id === id
        );

        if (!item || item.status !== "active") {

            return {
                success: false,
                message: "Active class not found."
            };

        }

        const now = new Date().toISOString();

        item.status = "archived";

        item.archivedAt = now;

        item.updatedAt = now;

        item.joining.enabled = false;

        item.joining.code = null;

        item.joining.generatedAt = null;

        write(classes);

        return {

            success: true,

            class: item

        };

    }


    /* ==========================================
       Restore Class
    ========================================== */

    function restore(id) {

        const classes = read();

        const item = classes.find(
            entry => entry.id === id
        );

        if (!item || item.status !== "archived") {

            return {
                success: false,
                message: "Archived class not found."
            };

        }

        const validation =
            validateName(item.name, id);

        if (!validation.valid) {

            return {
                success: false,
                message: validation.message
            };

        }

        item.status = "active";

        item.archivedAt = null;

        item.updatedAt = new Date().toISOString();

        write(classes);

        return {

            success: true,

            class: item

        };

    }


    /* ==========================================
       Class Summary
    ========================================== */

    function getSummary(id) {

        const item = get(id);

        if (!item) {
            return null;
        }

        return {

            id: item.id,

            name: item.name,

            status: item.status,

            pupilCount: item.pupils.length,

            teacherCount: 1 + item.coTeachers.length,

            pendingRequestCount:
                item.pendingRequests.length,

            assignmentCount:
                item.assignments.length,

            activeAssignmentCount:
                item.status === "active"
                    ? item.assignments.filter(
                        assignment =>
                            assignment.status === "published"
                    ).length
                    : 0,

            sharedResourceCount:
                item.sharedResources.length,

            createdAt: item.createdAt,

            updatedAt: item.updatedAt,

            archivedAt: item.archivedAt

        };

    }


    /* ==========================================
       Permanent Deletion
       Prototype Storage Only
    ========================================== */

    function remove(id) {

        const classes = read();

        const item = classes.find(
            entry => entry.id === id
        );

        if (!item) {

            return {
                success: false,
                message: "Class not found."
            };

        }

        write(

            classes.filter(
                entry => entry.id !== id
            )

        );

        return {

            success: true,

            deletedId: id

        };

    }


    /* ==========================================
       Cross-Tab Storage Updates
    ========================================== */

    window.addEventListener("storage", event => {

        if (
            event.key === STORAGE_KEY ||
            event.key === null
        ) {

            window.dispatchEvent(
                new CustomEvent(CHANGE_EVENT)
            );

        }

    });


    /* ==========================================
       Public Data Store API
    ========================================== */

    window.classesStore = Object.freeze({

        getAll,

        get,

        getActive,

        getArchived,

        exists,

        validateName,

        create,

        rename,

        archive,

        restore,

        getSummary,

        remove,

        changeEvent: CHANGE_EVENT

    });

})();
