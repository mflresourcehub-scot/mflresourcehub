
/* ==========================================
   MFL RESOURCE HUB
   Saved Resources Storage
========================================== */

const savedResourcesStore = (() => {

    const STORAGE_KEY =
        "mfl-resource-hub-saved-resources-v1";

    const CHANGE_EVENT =
        "mfl-saved-resources-changed";


    /* ==========================================
       Normalise Folder Memberships
    ========================================== */

    function normaliseFolderIds(folderIds) {

        if (!Array.isArray(folderIds)) {
            return [];
        }

        return [...new Set(
            folderIds.filter(id =>
                typeof id === "string" &&
                id.trim() !== ""
            )
        )];

    }


    /* ==========================================
       Get All Saved Resources
    ========================================== */

    function getAll() {

        const raw =
            localStorage.getItem(STORAGE_KEY);

        if (!raw) return [];

        const data = JSON.parse(raw);

        if (!Array.isArray(data)) {

            throw new Error(
                "Invalid saved resources data."
            );

        }

        const seen = new Set();

        return data.filter(item => {

            if (
                !item ||
                typeof item.resourceId !== "string" ||
                !item.resourceId.trim() ||
                !Number.isFinite(item.savedAt) ||
                seen.has(item.resourceId)
            ) {

                return false;

            }

            seen.add(item.resourceId);

            return true;

        }).map(item => ({

            resourceId: item.resourceId,

            savedAt: item.savedAt,

            favourite: item.favourite === true,

            folderIds: normaliseFolderIds(
                item.folderIds
            )

        }));

    }


    /* ==========================================
       Write Saved Resources
    ========================================== */

    function writeAll(items) {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(items)
        );

        window.dispatchEvent(
            new CustomEvent(CHANGE_EVENT)
        );

    }


    /* ==========================================
       Get Individual Saved Resource
    ========================================== */

    function get(resourceId) {

        return getAll().find(item =>

            item.resourceId === resourceId

        ) || null;

    }


    /* ==========================================
       Check Saved Status
    ========================================== */

    function isSaved(resourceId) {

        return Boolean(
            get(resourceId)
        );

    }


    /* ==========================================
       Save Resource
    ========================================== */

    function save(resourceId) {

        if (
            typeof resourceId !== "string" ||
            !getResourceById(resourceId)
        ) {

            return false;

        }

        const items = getAll();

        if (
            items.some(item =>
                item.resourceId === resourceId
            )
        ) {

            return true;

        }

        items.push({

            resourceId: resourceId,

            savedAt: Date.now(),

            favourite: false,

            folderIds: []

        });

        writeAll(items);

        return true;

    }


    /* ==========================================
       Remove Saved Resource
    ========================================== */

    function remove(resourceId) {

        const items = getAll();

        const updatedItems =
            items.filter(item =>

                item.resourceId !== resourceId

            );

        if (
            updatedItems.length === items.length
        ) {

            return false;

        }

        writeAll(updatedItems);

        return true;

    }


    /* ==========================================
       Toggle Favourite
    ========================================== */

    function toggleFavourite(resourceId) {

        const items = getAll();

        const item = items.find(item =>

            item.resourceId === resourceId

        );

        if (!item) return null;

        item.favourite = !item.favourite;

        writeAll(items);

        return item.favourite;

    }


    /* ==========================================
       Get Favourite Resources
    ========================================== */

    function getFavourites() {

        return getAll().filter(item =>

            item.favourite

        );

    }


    /* ==========================================
       Toggle Saved Status
    ========================================== */

    function toggle(resourceId) {

        if (isSaved(resourceId)) {

            remove(resourceId);

            return false;

        }

        if (!save(resourceId)) {

            throw new Error(
                "Resource could not be saved."
            );

        }

        return true;

    }


    /* ==========================================
       Validate Folder
    ========================================== */

    function validateFolder(folderId) {

        if (
            typeof folderId !== "string" ||
            !folderId.trim()
        ) {

            throw new Error(
                "Invalid folder."
            );

        }

        if (typeof foldersStore === "undefined") {

            throw new Error(
                "Folder storage is unavailable."
            );

        }

        if (!foldersStore.exists(folderId)) {

            throw new Error(
                "The selected folder no longer exists."
            );

        }

        return true;

    }


    /* ==========================================
       Get Resource Folder Memberships
    ========================================== */

    function getFolderIds(resourceId) {

        const item = get(resourceId);

        if (!item) return [];

        return [...item.folderIds];

    }


    /* ==========================================
       Check Folder Membership
    ========================================== */

    function isInFolder(resourceId, folderId) {

        return getFolderIds(resourceId)
            .includes(folderId);

    }


    /* ==========================================
       Get Resources Within Folder
    ========================================== */

    function getByFolder(folderId) {

        return getAll().filter(item =>

            item.folderIds.includes(folderId)

        );

    }


    /* ==========================================
       Get Folder Resource Count
    ========================================== */

    function getFolderCount(folderId) {

        return getByFolder(folderId).length;

    }


    /* ==========================================
       Add Resource to Folder
    ========================================== */

    function addToFolder(resourceId, folderId) {

        validateFolder(folderId);

        const items = getAll();

        const item = items.find(item =>

            item.resourceId === resourceId

        );

        if (!item) {

            throw new Error(
                "This resource is not saved."
            );

        }

        if (item.folderIds.includes(folderId)) {

            return true;

        }

        item.folderIds.push(folderId);

        writeAll(items);

        return true;

    }


    /* ==========================================
       Remove Resource from Folder
    ========================================== */

    function removeFromFolder(
        resourceId,
        folderId
    ) {

        const items = getAll();

        const item = items.find(item =>

            item.resourceId === resourceId

        );

        if (!item) return false;

        if (!item.folderIds.includes(folderId)) {

            return false;

        }

        item.folderIds =
            item.folderIds.filter(id =>

                id !== folderId

            );

        writeAll(items);

        return true;

    }


    /* ==========================================
       Replace Resource Folder Memberships
    ========================================== */

    function setFolderIds(
        resourceId,
        folderIds
    ) {

        if (!Array.isArray(folderIds)) {

            throw new Error(
                "Invalid folder selection."
            );

        }

        const updatedFolderIds =
            normaliseFolderIds(folderIds);

        updatedFolderIds.forEach(folderId => {

            validateFolder(folderId);

        });

        const items = getAll();

        const item = items.find(item =>

            item.resourceId === resourceId

        );

        if (!item) {

            throw new Error(
                "This resource is not saved."
            );

        }

        const unchanged =

            item.folderIds.length ===
                updatedFolderIds.length &&

            item.folderIds.every(id =>
                updatedFolderIds.includes(id)
            );

        if (unchanged) return true;

        item.folderIds = updatedFolderIds;

        writeAll(items);

        return true;

    }


    /* ==========================================
       Move Resource Between Folders
    ========================================== */

    function moveBetweenFolders(
        resourceId,
        sourceFolderId,
        destinationFolderId
    ) {

        validateFolder(destinationFolderId);

        const items = getAll();

        const item = items.find(item =>

            item.resourceId === resourceId

        );

        if (!item) {

            throw new Error(
                "This resource is not saved."
            );

        }

        if (
            !item.folderIds.includes(
                sourceFolderId
            )
        ) {

            throw new Error(
                "The resource is not in the source folder."
            );

        }

        if (
            sourceFolderId === destinationFolderId
        ) {

            return true;

        }

        item.folderIds =
            item.folderIds.filter(id =>

                id !== sourceFolderId

            );

        if (
            !item.folderIds.includes(
                destinationFolderId
            )
        ) {

            item.folderIds.push(
                destinationFolderId
            );

        }

        writeAll(items);

        return true;

    }


    /* ==========================================
       Remove Deleted Folder Memberships
    ========================================== */

    function removeDeletedFolderMemberships() {

        if (typeof foldersStore === "undefined") {

            return false;

        }

        const existingFolderIds = new Set(

            foldersStore.getAll().map(folder =>

                folder.id

            )

        );

        const items = getAll();

        let changed = false;

        items.forEach(item => {

            const validFolderIds =
                item.folderIds.filter(id =>

                    existingFolderIds.has(id)

                );

            if (
                validFolderIds.length !==
                item.folderIds.length
            ) {

                item.folderIds = validFolderIds;

                changed = true;

            }

        });

        if (changed) {

            writeAll(items);

        }

        return changed;

    }


    /* ==========================================
       Folder Change Synchronisation
    ========================================== */

    window.addEventListener(

        "mfl-folders-changed",

        () => {

            try {

                removeDeletedFolderMemberships();

            } catch (error) {

                console.warn(

                    "Folder memberships could not be synchronised.",

                    error

                );

            }

        }

    );


    /* ==========================================
       Clean Up Memberships on Page Load
    ========================================== */

    window.addEventListener(

        "pageshow",

        () => {

            try {

                removeDeletedFolderMemberships();

            } catch (error) {

                console.warn(

                    "Folder memberships could not be refreshed.",

                    error

                );

            }

        }

    );


    /* ==========================================
       Browser Storage Synchronisation
    ========================================== */

    window.addEventListener(

        "storage",

        event => {

            if (
                event.key === STORAGE_KEY ||
                event.key === null
            ) {

                window.dispatchEvent(

                    new CustomEvent(CHANGE_EVENT)

                );

            }

        }

    );


    /* ==========================================
       Public Storage API
    ========================================== */

    return Object.freeze({

        getAll,

        get,

        isSaved,

        save,

        remove,

        toggle,

        toggleFavourite,

        getFavourites,

        getFolderIds,

        isInFolder,

        getByFolder,

        getFolderCount,

        addToFolder,

        removeFromFolder,

        setFolderIds,

        moveBetweenFolders,

        removeDeletedFolderMemberships,

        changeEvent: CHANGE_EVENT

    });

})();
