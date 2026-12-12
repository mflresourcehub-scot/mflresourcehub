/* ==========================================
   MFL RESOURCE HUB
   Folder Storage
========================================== */

const foldersStore = (() => {

    const STORAGE_KEY =
        "mfl-resource-hub-folders-v1";

    const CHANGE_EVENT =
        "mfl-folders-changed";

    const MAX_NAME_LENGTH = 80;


    /* ==========================================
       Normalise Folder Name
    ========================================== */

    function normaliseName(name) {

        return String(name ?? "")
            .trim()
            .replace(/\s+/g, " ");

    }


    /* ==========================================
       Generate Folder ID
    ========================================== */

    function generateId() {

        return `folder-${crypto.randomUUID()}`;

    }


    /* ==========================================
       Get All Folders
    ========================================== */

    function getAll() {

        const raw =
            localStorage.getItem(STORAGE_KEY);

        if (!raw) {
            return [];
        }

        const data = JSON.parse(raw);

        if (!Array.isArray(data)) {

            throw new Error(
                "Invalid folder storage data."
            );

        }

        const seen = new Set();

        for (const folder of data) {

            if (
                !folder ||
                typeof folder.id !== "string" ||
                !folder.id.trim() ||
                typeof folder.name !== "string" ||
                !folder.name.trim() ||
                !Number.isFinite(folder.createdAt) ||
                !Number.isFinite(folder.updatedAt) ||
                (
                    folder.parentId !== null &&
                    typeof folder.parentId !== "string"
                ) ||
                seen.has(folder.id)
            ) {

                throw new Error(
                    "Invalid folder record."
                );

            }

            seen.add(folder.id);

        }

        const folderMap = new Map(

            data.map(folder => [
                folder.id,
                folder
            ])

        );

        for (const folder of data) {

            const visited =
                new Set([folder.id]);

            let parentId = folder.parentId;

            while (parentId !== null) {

                if (visited.has(parentId)) {

                    throw new Error(
                        "Circular folder structure detected."
                    );

                }

                const parent =
                    folderMap.get(parentId);

                if (!parent) {

                    throw new Error(
                        "Folder parent could not be found."
                    );

                }

                visited.add(parentId);

                parentId = parent.parentId;

            }

        }

        return data.map(folder => ({

            id: folder.id,

            name: folder.name,

            parentId: folder.parentId,

            createdAt: folder.createdAt,

            updatedAt: folder.updatedAt

        }));

    }


    /* ==========================================
       Write Folder Storage
    ========================================== */

    function writeAll(folders) {

        localStorage.setItem(

            STORAGE_KEY,

            JSON.stringify(folders)

        );

        window.dispatchEvent(

            new CustomEvent(CHANGE_EVENT)

        );

    }


    /* ==========================================
       Get Individual Folder
    ========================================== */

    function get(folderId) {

        return getAll().find(folder =>

            folder.id === folderId

        ) || null;

    }


    /* ==========================================
       Check Folder Exists
    ========================================== */

    function exists(folderId) {

        return Boolean(
            get(folderId)
        );

    }


    /* ==========================================
       Sort Folders
    ========================================== */

    function sortFolders(folders) {

        return [...folders].sort((a, b) =>

            a.name.localeCompare(

                b.name,

                "en",

                {
                    sensitivity: "base",
                    numeric: true
                }

            )

        );

    }


    /* ==========================================
       Get Child Folders
    ========================================== */

    function getChildren(parentId = null) {

        return sortFolders(

            getAll().filter(folder =>

                folder.parentId === parentId

            )

        );

    }


    /* ==========================================
       Get Root Folders
    ========================================== */

    function getRootFolders() {

        return getChildren(null);

    }


    /* ==========================================
       Check Duplicate Folder Name
    ========================================== */

    function hasDuplicateName(
        name,
        parentId = null,
        excludedFolderId = null
    ) {

        const normalisedName =
            normaliseName(name).toLowerCase();

        return getAll().some(folder =>

            folder.parentId === parentId &&

            folder.id !== excludedFolderId &&

            normaliseName(
                folder.name
            ).toLowerCase() === normalisedName

        );

    }


    /* ==========================================
       Validate Folder Name
    ========================================== */

    function validateName(
        name,
        parentId = null,
        excludedFolderId = null
    ) {

        const cleanedName =
            normaliseName(name);

        if (!cleanedName) {

            return {

                valid: false,

                message:
                    "Please enter a folder name."

            };

        }

        if (
            cleanedName.length >
            MAX_NAME_LENGTH
        ) {

            return {

                valid: false,

                message:
                    `Folder names cannot exceed ${MAX_NAME_LENGTH} characters.`

            };

        }

        if (
            /[\u0000-\u001F\u007F]/.test(cleanedName)
        ) {

            return {

                valid: false,

                message:
                    "The folder name contains unsupported characters."

            };

        }

        if (
            hasDuplicateName(
                cleanedName,
                parentId,
                excludedFolderId
            )
        ) {

            return {

                valid: false,

                message:
                    "A folder with this name already exists in this location."

            };

        }

        return {

            valid: true,

            name: cleanedName

        };

    }


    /* ==========================================
       Create Folder
    ========================================== */

    function create(
        name,
        parentId = null
    ) {

        const folders = getAll();

        if (
            parentId !== null &&
            !folders.some(folder =>
                folder.id === parentId
            )
        ) {

            throw new Error(
                "The selected parent folder does not exist."
            );

        }

        const validation =
            validateName(
                name,
                parentId
            );

        if (!validation.valid) {

            throw new Error(
                validation.message
            );

        }

        const timestamp = Date.now();

        const folder = {

            id: generateId(),

            name: validation.name,

            parentId: parentId,

            createdAt: timestamp,

            updatedAt: timestamp

        };

        folders.push(folder);

        writeAll(folders);

        return { ...folder };

    }


    /* ==========================================
       Get Folder Ancestors
    ========================================== */

    function getAncestors(folderId) {

        const folders = getAll();

        const folderMap = new Map(

            folders.map(folder => [

                folder.id,

                folder

            ])

        );

        const ancestors = [];

        const visited =
            new Set([folderId]);

        let current =
            folderMap.get(folderId);

        while (
            current &&
            current.parentId !== null
        ) {

            const parent =
                folderMap.get(
                    current.parentId
                );

            if (!parent) {
                break;
            }

            if (visited.has(parent.id)) {

                throw new Error(
                    "Circular folder structure detected."
                );

            }

            visited.add(parent.id);

            ancestors.unshift(parent);

            current = parent;

        }

        return ancestors;

    }


    /* ==========================================
       Get Folder Path
    ========================================== */

    function getPath(folderId) {

        const folder = get(folderId);

        if (!folder) {
            return [];
        }

        return [

            ...getAncestors(folderId),

            folder

        ];

    }


    /* ==========================================
       Get Folder Path Text
    ========================================== */

    function getPathText(folderId) {

        return getPath(folderId)

            .map(folder => folder.name)

            .join(" / ");

    }


    /* ==========================================
       Get Folder Descendants
    ========================================== */

    function getDescendants(folderId) {

        const folders = getAll();

        const descendants = [];

        const visited =
            new Set([folderId]);

        const pending = [folderId];

        while (pending.length) {

            const parentId =
                pending.pop();

            const children =
                folders.filter(folder =>

                    folder.parentId === parentId

                );

            children.forEach(child => {

                if (visited.has(child.id)) {

                    throw new Error(
                        "Circular folder structure detected."
                    );

                }

                visited.add(child.id);

                descendants.push(child);

                pending.push(child.id);

            });

        }

        return descendants;

    }


    /* ==========================================
       Check Descendant Relationship
    ========================================== */

    function isDescendant(
        folderId,
        ancestorId
    ) {

        return getAncestors(folderId)

            .some(folder =>

                folder.id === ancestorId

            );

    }


    /* ==========================================
       Rename Folder
    ========================================== */

    function rename(
        folderId,
        newName
    ) {

        const folders = getAll();

        const folder =
            folders.find(item =>

                item.id === folderId

            );

        if (!folder) {

            throw new Error(
                "The selected folder does not exist."
            );

        }

        const validation =
            validateName(

                newName,

                folder.parentId,

                folderId

            );

        if (!validation.valid) {

            throw new Error(
                validation.message
            );

        }

        if (
            folder.name === validation.name
        ) {

            return { ...folder };

        }

        folder.name =
            validation.name;

        folder.updatedAt =
            Date.now();

        writeAll(folders);

        return { ...folder };

    }


    /* ==========================================
       Validate Folder Move
    ========================================== */

    function validateMove(
        folderId,
        newParentId = null
    ) {

        const folder = get(folderId);

        if (!folder) {

            return {

                valid: false,

                message:
                    "The selected folder does not exist."

            };

        }

        if (newParentId === folderId) {

            return {

                valid: false,

                message:
                    "A folder cannot be moved into itself."

            };

        }

        if (
            newParentId !== null &&
            !exists(newParentId)
        ) {

            return {

                valid: false,

                message:
                    "The selected destination does not exist."

            };

        }

        if (
            newParentId !== null &&
            isDescendant(
                newParentId,
                folderId
            )
        ) {

            return {

                valid: false,

                message:
                    "A folder cannot be moved into one of its own subfolders."

            };

        }

        if (
            hasDuplicateName(

                folder.name,

                newParentId,

                folderId

            )
        ) {

            return {

                valid: false,

                message:
                    "A folder with this name already exists in the destination."

            };

        }

        return {

            valid: true,

            unchanged:
                folder.parentId === newParentId

        };

    }


    /* ==========================================
       Move Folder
    ========================================== */

    function move(
        folderId,
        newParentId = null
    ) {

        const validation =
            validateMove(
                folderId,
                newParentId
            );

        if (!validation.valid) {

            throw new Error(
                validation.message
            );

        }

        const folders = getAll();

        const folder =
            folders.find(item =>

                item.id === folderId

            );

        if (!folder) {

            throw new Error(
                "The selected folder does not exist."
            );

        }

        if (validation.unchanged) {

            return { ...folder };

        }

        folder.parentId =
            newParentId;

        folder.updatedAt =
            Date.now();

        writeAll(folders);

        return { ...folder };

    }


    /* ==========================================
       Get Available Move Destinations
    ========================================== */

    function getMoveDestinations(folderId) {

        const folder = get(folderId);

        if (!folder) {

            throw new Error(
                "The selected folder does not exist."
            );

        }

        const excludedIds = new Set([

            folderId,

            ...getDescendants(folderId)

                .map(item => item.id)

        ]);

        const destinations = [

            {

                id: null,

                name: "My Folders",

                path: "My Folders (top level)",

                isCurrentLocation:
                    folder.parentId === null

            }

        ];

        const allFolders = getAll();

        const childrenByParent =
            new Map();

        allFolders.forEach(item => {

            if (
                !childrenByParent.has(
                    item.parentId
                )
            ) {

                childrenByParent.set(
                    item.parentId,
                    []
                );

            }

            childrenByParent

                .get(item.parentId)

                .push(item);

        });

        function addDestinations(
            parentId,
            parentPath = []
        ) {

            const children = sortFolders(

                childrenByParent.get(parentId) ||
                []

            );

            children.forEach(item => {

                if (
                    excludedIds.has(item.id)
                ) {

                    return;

                }

                const path = [

                    ...parentPath,

                    item.name

                ];

                destinations.push({

                    id: item.id,

                    name: item.name,

                    path: path.join(" / "),

                    isCurrentLocation:
                        folder.parentId === item.id

                });

                addDestinations(
                    item.id,
                    path
                );

            });

        }

        addDestinations(null);

        return destinations;

    }


    /* ==========================================
       Get Folder Deletion Summary
    ========================================== */

    function getDeletionSummary(folderId) {

        const folder = get(folderId);

        if (!folder) {

            throw new Error(
                "The selected folder does not exist."
            );

        }

        const descendants =
            getDescendants(folderId);

        return {

            folder: { ...folder },

            parentId: folder.parentId,

            descendantCount:
                descendants.length,

            totalFolderCount:
                descendants.length + 1,

            deletedFolderIds: [

                folderId,

                ...descendants.map(item =>
                    item.id
                )

            ]

        };

    }


    /* ==========================================
       Delete Folder and Descendants
    ========================================== */

    function remove(folderId) {

        const summary =
            getDeletionSummary(folderId);

        const deletedIds =
            new Set(
                summary.deletedFolderIds
            );

        const folders = getAll();

        const remainingFolders =
            folders.filter(folder =>

                !deletedIds.has(folder.id)

            );

        writeAll(remainingFolders);

        return {

            success: true,

            folder: summary.folder,

            parentId: summary.parentId,

            descendantCount:
                summary.descendantCount,

            totalFolderCount:
                summary.totalFolderCount,

            deletedFolderIds:
                summary.deletedFolderIds

        };

    }


    /* ==========================================
       Synchronise Across Browser Tabs
    ========================================== */

    window.addEventListener(
        "storage",
        event => {

            if (
                event.key === STORAGE_KEY ||
                event.key === null
            ) {

                window.dispatchEvent(

                    new CustomEvent(
                        CHANGE_EVENT
                    )

                );

            }

        }
    );


    /* ==========================================
       Public Folder Storage API
    ========================================== */

    return Object.freeze({

        getAll,

        get,

        exists,

        getChildren,

        getRootFolders,

        hasDuplicateName,

        validateName,

        create,

        getAncestors,

        getPath,

        getPathText,

        getDescendants,

        isDescendant,

        rename,

        validateMove,

        move,

        getMoveDestinations,

        getDeletionSummary,

        remove,

        maxNameLength:
            MAX_NAME_LENGTH,

        changeEvent:
            CHANGE_EVENT

    });

})();


console.log(
    "MFL Resource Hub: Folder storage initialised."
);