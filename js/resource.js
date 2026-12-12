
/* ==========================================
   MFL RESOURCE HUB
   Individual Resource Page
========================================== */

const resourcePage =
    document.getElementById("resource-page");

const resourceParameters =
    new URLSearchParams(window.location.search);

const currentResourceId =
    resourceParameters.get("id");

const currentResource =
    getResourceById(currentResourceId);

const detailIsTeacher =
    document.body.dataset.role === "teacher";


/* ==========================================
   Safe Text Rendering
========================================== */

function escapeDetailText(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}


/* ==========================================
   Resource File URL Validation
========================================== */

function getResourceFileUrl(path, resourceId, folder) {

    if (typeof path !== "string") return null;

    if (!/^resources\/[A-Za-z0-9_./ -]+$/.test(path)) {
        return null;
    }

    if (path.split("/").some(part =>
        part === ".." || part === "."
    )) {
        return null;
    }

    const expectedPrefix =
        `resources/${resourceId}/${folder}/`;

    if (!path.startsWith(expectedPrefix)) {
        return null;
    }

    try {
        const url = new URL(
            "../" + path,
            window.location.href
        );

        if (url.origin !== window.location.origin) {
            return null;
        }

        return url.href;

    } catch (error) {
        return null;
    }
}


/* ==========================================
   Additional Icons
========================================== */

const detailIcons = {

    download: `
        <path d="M12 3v12"/>
        <path d="m7 10 5 5 5-5"/>
        <path d="M4 16v5h16v-5"/>
    `,

    play: `
        <circle cx="12" cy="12" r="10"/>
        <path d="m10 7 7 5-7 5z"/>
    `,

    playAudio: `
        <path d="m8 5 12 7-12 7z" fill="currentColor"/>
    `,

    pauseAudio: `
        <path d="M9 5v14M15 5v14" stroke-width="4"/>
    `,

    save: `
        <path d="M6 3h12v18l-6-4-6 4z"/>
    `,

    answers: `
        <rect x="4" y="3" width="16" height="18" rx="2"/>
        <path d="m7 12 3 3 7-7"/>
    `,

    file: `
        <path d="M6 2h8l5 5v15H6z"/>
        <path d="M14 2v6h5"/>
        <path d="M9 12h7M9 16h7"/>
    `,

    archive: `
        <rect x="3" y="3" width="18" height="5" rx="1"/>
        <path d="M5 8v13h14V8"/>
        <path d="M10 12h4"/>
    `,

    lock: `
        <rect x="5" y="10" width="14" height="11" rx="2"/>
        <path d="M8 10V7a4 4 0 0 1 8 0v3"/>
    `,

    info: `
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 11v6"/>
        <path d="M12 7h.01"/>
    `,

    headphones: `
        <path d="M3 14v-2a9 9 0 0 1 18 0v2"/>
        <rect x="3" y="12" width="5" height="9" rx="2"/>
        <rect x="16" y="12" width="5" height="9" rx="2"/>
    `,

    volume: `
        <path d="M3 9h4l5-4v14l-5-4H3z"/>
        <path d="M15 9a4 4 0 0 1 0 6"/>
        <path d="M18 6a8 8 0 0 1 0 12"/>
    `,

    mute: `
        <path d="M3 9h4l5-4v14l-5-4H3z"/>
        <path d="m16 9 6 6m0-6-6 6"/>
    `,

    restart: `
        <path d="M3 11a9 9 0 1 1 3 7"/>
        <path d="M3 4v7h7"/>
    `,

    chevron: `
        <path d="m6 9 6 6 6-6"/>
    `
};


function getDetailIcon(name) {

    if (!detailIcons[name]) {
        return getDashboardIcon(name);
    }

    return `
        <svg viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.7"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">
            ${detailIcons[name]}
        </svg>
    `;
}


/* ==========================================
   Resource Appearance
========================================== */

function getDetailAppearance(resource) {

    const categories = resource.categories;

    if (categories.includes("CLIL")) {
        return { colour: "sky", icon: "library" };
    }

    if (categories.includes("EAL")) {
        return { colour: "pink", icon: "vocabulary" };
    }

    if (categories.includes("Interactive Activities")) {
        return { colour: "yellow", icon: "activities" };
    }

    if (categories.includes("Classroom Displays")) {
        return { colour: "orange", icon: "dashboard" };
    }

    if (categories.includes("Vocabulary")) {
        return { colour: "purple", icon: "vocabulary" };
    }

    if (categories.includes("Revision Materials")) {
        return { colour: "blue", icon: "assignments" };
    }

    return { colour: "green", icon: "library" };
}


/* ==========================================
   Return to Previous Resource Collection
========================================== */

const previousResults =
    resourceParameters.get("return");

const backToResults =
    document.getElementById("back-to-results");

if (previousResults && backToResults) {

    try {

        const returnUrl = new URL(
            previousResults,
            window.location.href
        );

        const expectedResultsUrl = new URL(
            "resource-results.html",
            window.location.href
        );

        const expectedCollectionUrl = new URL(
            "my-resources.html",
            window.location.href
        );

        const sameOrigin =
            returnUrl.origin === window.location.origin;

        const isResultsPage =
            returnUrl.pathname ===
            expectedResultsUrl.pathname;

        const isCollectionPage =
            returnUrl.pathname ===
            expectedCollectionUrl.pathname;

        if (
            sameOrigin &&
            (isResultsPage || isCollectionPage)
        ) {

            backToResults.href =
                returnUrl.href;

            backToResults.textContent =
                isCollectionPage
                    ? "← Back to My Resources"
                    : "← Back to resources";

        }

    } catch (error) {

        console.warn(
            "Invalid return URL.",
            error
        );

    }

}

/* ==========================================
   Generate Resource URL
========================================== */

function getDetailResourceUrl(resource) {

    const url = new URL(
        "resource.html",
        window.location.href
    );

    url.searchParams.set("id", resource.id);

    if (previousResults) {
        url.searchParams.set("return", previousResults);
    }

    return url.href;
}


/* ==========================================
   Information Rows
========================================== */

function renderInformationRow(label, value) {

    if (Array.isArray(value)) {
        value = value.join(", ");
    }

    if (
        value === null ||
        value === undefined ||
        value === ""
    ) {
        return "";
    }

    return `
        <div class="information-row">
            <dt class="information-label">
                ${escapeDetailText(label)}
            </dt>
            <dd class="information-value">
                ${escapeDetailText(value)}
            </dd>
        </div>
    `;
}


/* ==========================================
   General Resource Information
========================================== */

function renderResourceInformation(resource) {

    return `
        <section class="resource-panel">

            <h2>Resource Information</h2>

            <dl class="resource-information">

                ${renderInformationRow("Language", resource.languages)}
                ${renderInformationRow("Qualification", resource.qualifications)}
                ${renderInformationRow("Level", resource.levels)}
                ${renderInformationRow("Category", resource.categories)}
                ${renderInformationRow("Context", resource.contexts)}
                ${renderInformationRow("Topic", resource.topics)}
                ${renderInformationRow("Subtopic", resource.subtopics)}
                ${renderInformationRow("Skills", resource.skills)}
                ${renderInformationRow("Language focus", resource.languageFocus)}
                ${renderInformationRow("Grammar", resource.grammarPoints)}
                ${renderInformationRow("Resource type", resource.resourceTypes)}
                ${renderInformationRow("File formats", resource.fileFormats)}

                ${renderInformationRow(
                    "Pupil access",
                    resource.pupilAccess ? "Yes" : "No"
                )}

                ${detailIsTeacher
                    ? renderInformationRow(
                        "Answer materials",
                        resource.answerMaterials
                            ? "Included"
                            : "Not included"
                    )
                    : ""
                }

            </dl>

        </section>
    `;
}


/* ==========================================
   CLIL Information
========================================== */

function renderClilInformation(resource) {

    if (!resource.clil) return "";

    const clil = resource.clil;

    return `
        <section class="resource-panel">

            <h2>CLIL Information</h2>

            <dl class="resource-information">

                ${renderInformationRow("Subject", clil.subject)}
                ${renderInformationRow("Education stage", clil.educationStages)}
                ${renderInformationRow("Content topic", clil.contentTopic)}
                ${renderInformationRow("Prerequisites", clil.languagePrerequisites)}
                ${renderInformationRow("Content objectives", clil.contentObjectives)}

            </dl>

        </section>
    `;
}


/* ==========================================
   EAL Information
========================================== */

function renderEalInformation(resource) {

    if (!resource.eal) return "";

    const eal = resource.eal;

    return `
        <section class="resource-panel">

            <h2>EAL Information</h2>

            <dl class="resource-information">

                ${renderInformationRow("First language", eal.firstLanguages)}
                ${renderInformationRow("Target language", eal.targetLanguages)}
                ${renderInformationRow("English level", eal.englishProficiency)}
                ${renderInformationRow("Target language level", eal.targetLanguageProficiency)}

                ${renderInformationRow(
                    "Visual support",
                    eal.visualSupport ? "Yes" : "No"
                )}

                ${renderInformationRow(
                    "Audio support",
                    eal.audioSupport ? "Yes" : "No"
                )}

            </dl>

        </section>
    `;
}


/* ==========================================
   Resource Action Buttons
========================================== */

function renderResourceAction(label, icon, action, style) {

    return `
        <button type="button"
                class="resource-action resource-action-${style}"
                data-resource-action="${escapeDetailText(action)}">

            ${getDetailIcon(icon)}

            <span>${escapeDetailText(label)}</span>

        </button>
    `;
}


/* ==========================================
   File Format Styling
========================================== */

function getFileFormatClass(format) {

    const supportedFormats = [
        "PDF", "DOCX", "PPTX", "XLSX", "ZIP"
    ];

    const normalisedFormat =
        String(format || "").toUpperCase();

    return supportedFormats.includes(normalisedFormat)
        ? normalisedFormat.toLowerCase()
        : "other";
}


/* ==========================================
   Downloadable File Card
========================================== */

function renderDownloadFile(file, resource, folder = "downloads") {

    if (!file.downloadable) return "";

    if (file.teacherOnly && !detailIsTeacher) {
        return "";
    }

    if (
        resourceConfig.audioFormats.includes(
            String(file.format).toUpperCase()
        )
    ) {
        return "";
    }

    const url = getResourceFileUrl(
        file.path,
        resource.id,
        folder
    );

    const formatClass =
        getFileFormatClass(file.format);

    const filename =
        file.filename ||
        file.path?.split("/").pop() ||
        `${file.title}.${String(file.format).toLowerCase()}`;

    const content = `
        <span class="download-file-icon format-${formatClass}">
            ${getDetailIcon("file")}
        </span>

        <span class="download-file-content">

            <span class="download-file-title">
                ${escapeDetailText(file.title)}
            </span>

            <span class="download-file-meta">

                <span class="file-format-label format-${formatClass}">
                    ${escapeDetailText(file.format)}
                </span>

                ${file.size
                    ? `<span>${escapeDetailText(file.size)}</span>`
                    : ""
                }

            </span>

            ${file.description
                ? `<span class="download-file-description">
                       ${escapeDetailText(file.description)}
                   </span>`
                : ""
            }

        </span>

        <span class="download-file-end">

            ${url
                ? getDetailIcon("download")
                : `<span class="file-unavailable-label">
                       Coming soon
                   </span>`
            }

        </span>
    `;

    if (!url) {
        return `
            <div class="download-file download-file-unavailable">
                ${content}
            </div>
        `;
    }

    return `
        <a class="download-file"
           href="${escapeDetailText(url)}"
           download="${escapeDetailText(filename)}"
           aria-label="Download ${escapeDetailText(file.title)} (${escapeDetailText(file.format)})">

            ${content}

        </a>
    `;
}


/* ==========================================
   Complete Resource Pack Card
========================================== */

function renderDownloadPack(pack, resource) {

    if (!pack.downloadable) return "";

    if (pack.teacherOnly && !detailIsTeacher) {
        return "";
    }

    const includedIds =
        Array.isArray(pack.includedFileIds)
            ? pack.includedFileIds
            : [];

    const includedFiles =
        getResourcePackFiles(resource, pack);

    const uniqueIds =
        new Set(includedIds);

    const validContents =
        includedIds.length > 0 &&
        uniqueIds.size === includedIds.length &&
        includedFiles.length === includedIds.length &&
        includedFiles.every(file =>
            getResourceFileUrl(
                file.path,
                resource.id,
                "downloads"
            )
        );

    const url = validContents
        ? getResourceFileUrl(
            pack.path,
            resource.id,
            "downloads"
        )
        : null;

    const filename =
        pack.filename ||
        `${resource.title}.zip`;

    const content = `
        <span class="download-pack-icon">
            ${getDetailIcon("archive")}
        </span>

        <span class="download-file-content">

            <span class="download-file-title">
                ${escapeDetailText(pack.title)}
            </span>

            <span class="download-file-meta">

                <span class="file-format-label format-zip">
                    ZIP
                </span>

                <span>
                    ${includedIds.length}
                    ${includedIds.length === 1 ? "file" : "files"}
                </span>

            </span>

            ${pack.description
                ? `<span class="download-file-description">
                       ${escapeDetailText(pack.description)}
                   </span>`
                : ""
            }

        </span>

        <span class="download-file-end">

            ${url
                ? getDetailIcon("download")
                : `<span class="file-unavailable-label">
                       Coming soon
                   </span>`
            }

        </span>
    `;

    if (!url) {
        return `
            <div class="download-pack download-file-unavailable">
                ${content}
            </div>
        `;
    }

    return `
        <a class="download-pack"
           href="${escapeDetailText(url)}"
           download="${escapeDetailText(filename)}"
           aria-label="Download ${escapeDetailText(pack.title)}">

            ${content}

        </a>
    `;
}


/* ==========================================
   Downloadable Resources Section
========================================== */

function renderResourceDownloads(resource) {

    const files = resource.files.filter(file =>
        file.downloadable === true &&
        (!file.teacherOnly || detailIsTeacher) &&
        !resourceConfig.audioFormats.includes(
            String(file.format).toUpperCase()
        )
    );

    const packs = resource.resourcePacks.filter(pack =>
        pack.downloadable === true &&
        (!pack.teacherOnly || detailIsTeacher)
    );

    const expectsDownloads =
        resource.fileFormats.some(format =>
            format !== "Interactive" &&
            !resourceConfig.audioFormats.includes(
                String(format).toUpperCase()
            )
        );

    if (
        !expectsDownloads &&
        files.length === 0 &&
        packs.length === 0
    ) {
        return "";
    }

    return `
        <div class="resource-download-section">

            ${packs.length
                ? `
                    <div class="download-pack-list">

                        ${packs.map(pack =>
                            renderDownloadPack(pack, resource)
                        ).join("")}

                    </div>
                `
                : ""
            }

            ${files.length
                ? `
                    <h3 class="download-section-heading">
                        Individual Files
                    </h3>

                    <div class="download-file-list">

                        ${files.map(file =>
                            renderDownloadFile(file, resource)
                        ).join("")}

                    </div>
                `
                : `
                    <div class="resource-availability-notice">

                        ${getDetailIcon("info")}

                        <span>
                            Downloadable files are coming soon.
                        </span>

                    </div>
                `
            }

        </div>
    `;
}


/* ==========================================
   Teacher-Only Answer Materials
========================================== */

function renderAnswerDownloads(resource) {

    if (!detailIsTeacher) return "";

    const answerFiles =
        resource.answerFiles.filter(file =>
            file.downloadable === true &&
            !resourceConfig.audioFormats.includes(
                String(file.format).toUpperCase()
            )
        );

    if (
        !resource.answerMaterials &&
        answerFiles.length === 0
    ) {
        return "";
    }

    return `
        <div class="answer-download-section">

            <div class="answer-download-heading">

                <h3>Answer Materials</h3>

                <span class="teacher-only-label">
                    ${getDetailIcon("lock")}
                    Teacher only
                </span>

            </div>

            ${answerFiles.length
                ? `
                    <div class="download-file-list">

                        ${answerFiles.map(file =>
                            renderDownloadFile(
                                file,
                                resource,
                                "answers"
                            )
                        ).join("")}

                    </div>
                `
                : `
                    <div class="resource-availability-notice">

                        ${getDetailIcon("info")}

                        <span>
                            Answer materials are coming soon.
                        </span>

                    </div>
                `
            }

        </div>
    `;
}

function getActivityUrl(resource) {

    const path = resource.activityUrl;

    if (
        typeof path !== "string" ||
        !/^activities\/[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+)*\/index\.html$/.test(path)
    ) {
        return null;
    }

    const url = new URL(
        "../" + path,
        window.location.href
    );

    if (url.origin !== window.location.origin) {
        return null;
    }

    url.searchParams.set(
        "return",
        window.location.href
    );

    return url.href;
}


function renderActivityLaunch(resource) {

    const url = getActivityUrl(resource);

    if (!url) {
        return renderResourceAction(
            "Launch Activity",
            "play",
            "launch",
            "primary"
        );
    }

    return `
        <a class="resource-action resource-action-primary"
           href="${escapeDetailText(url)}"
           target="_blank"
           rel="noopener noreferrer">

            ${getDetailIcon("play")}

            <span>Launch Activity</span>

        </a>
    `;
}

/* ==========================================
   Save to My Resources
========================================== */

function renderSaveResourceButton(resource) {

    return renderResourceAction(
        "Save to My Resources",
        "save",
        "save",
        "secondary"
    );

}


function updateSaveResourceButton() {

    if (!currentResource) return;

    const button = resourcePage.querySelector(
        '[data-resource-action="save"]'
    );

    if (!button) return;

    try {

        const isSaved =
            savedResourcesStore.isSaved(
                currentResource.id
            );

        button.innerHTML = `

            ${getDetailIcon("save")}

            <span>
                ${isSaved
                    ? "✓ Saved to My Resources"
                    : "Save to My Resources"
                }
            </span>

        `;

        button.setAttribute(
            "aria-pressed",
            String(isSaved)
        );

        button.title = isSaved
            ? "Click to remove from My Resources"
            : "Click to save to My Resources";

        button.style.background =
            isSaved ? "#d8f8ee" : "";

        button.style.borderColor =
            isSaved ? "#85cdb7" : "";

        button.style.color =
            isSaved ? "#166534" : "";

    } catch (error) {

        button.disabled = true;

        button.title =
            "Saved resource storage is unavailable.";

        console.warn(
            "Saved resources could not be loaded.",
            error
        );

    }

}


function toggleCurrentResourceSaved() {

    if (!currentResource || !detailIsTeacher) {
        return;
    }

    try {

        const alreadySaved =
            savedResourcesStore.isSaved(
                currentResource.id
            );

        if (alreadySaved) {

            const confirmed = window.confirm(
                "Remove this resource from My Resources?"
            );

            if (!confirmed) return;

        }

        savedResourcesStore.toggle(
            currentResource.id
        );

        updateSaveResourceButton();

    } catch (error) {

        window.alert(
            "Your resource could not be saved or removed. Please check that browser storage is available."
        );

        console.warn(
            "Saved resource update failed.",
            error
        );

    }

}

/* ==========================================
   Resource Actions Panel
========================================== */

function renderResourceActions(resource) {

    const isInteractive =
        resource.resourceTypes.includes("Interactive Activity");

    const accessClass =
        resource.access === "Premium"
            ? "premium"
            : "free";

    const downloads =
        renderResourceDownloads(resource);

    const answers =
        renderAnswerDownloads(resource);

    return `
        <section class="resource-panel">

            <div class="resource-access-heading">

                <h2>Get Resource</h2>

                <span class="detail-access access-${accessClass}">
                    ${escapeDetailText(resource.access)}
                </span>

            </div>

            ${isInteractive
                ? `
                    <div class="resource-launch-section">

                        ${renderActivityLaunch(resource)}

                    </div>
                `
                : ""
            }

            ${downloads}

            ${answers}

            <div class="resource-actions resource-secondary-actions">

                ${detailIsTeacher
                    ? renderSaveResourceButton(resource)
                    : ""
                }

                ${detailIsTeacher && resource.pupilAccess
                    ? renderResourceAction(
                        "Assign to a Class",
                        "assignments",
                        "assign",
                        "secondary"
                    )
                    : ""
                }

            </div>

            ${resource.isSample
                ? `
                    <div class="sample-resource-notice">

                        This is a sample resource for website
                        development. Some files and activities
                        are not yet available.

                    </div>
                `
                : ""
            }

        </section>
    `;
}


/* ==========================================
   Related Resource Scoring
========================================== */

function countSharedValues(first, second) {
    return first.filter(value =>
        second.includes(value)
    ).length;
}


function getRelatedResources(resource) {

    return resources

        .filter(item =>
            item.id !== resource.id &&
            countSharedValues(
                resource.languages,
                item.languages
            ) > 0
        )

        .map(item => ({
            resource: item,

            score:
                countSharedValues(resource.topics, item.topics) * 5 +
                countSharedValues(resource.subtopics, item.subtopics) * 5 +
                countSharedValues(resource.qualifications, item.qualifications) * 3 +
                countSharedValues(resource.contexts, item.contexts) * 2 +
                countSharedValues(resource.grammarPoints, item.grammarPoints) * 3 +
                countSharedValues(resource.skills, item.skills) +
                countSharedValues(resource.categories, item.categories)
        }))

        .filter(item => item.score > 0)

        .sort((a, b) => b.score - a.score)

        .slice(0, 3)

        .map(item => item.resource);
}


/* ==========================================
   Related Resource Cards
========================================== */

function renderRelatedResources(resource) {

    const related = getRelatedResources(resource);

    if (!related.length) return "";

    return `
        <section class="related-resources">

            <h2>Related Resources</h2>

            <div class="related-resource-grid">

                ${related.map(item => {

                    const appearance =
                        getDetailAppearance(item);

                    return `
                        <a href="${escapeDetailText(
                            getDetailResourceUrl(item)
                        )}"
                           class="related-resource-card card-${appearance.colour}">

                            ${getDetailIcon(appearance.icon)}

                            <span class="related-resource-title">
                                ${escapeDetailText(item.title)}
                            </span>

                            <span class="related-resource-meta">

                                ${escapeDetailText(
                                    item.languages.join(", ")
                                )}

                                ·

                                ${escapeDetailText(
                                    item.qualifications.join(", ")
                                )}

                            </span>

                            <span class="related-resource-link">
                                View Resource →
                            </span>

                        </a>
                    `;

                }).join("")}

            </div>

        </section>
    `;
}


/* ==========================================
   Resource Preview Viewer
========================================== */

function renderResourcePreview(resource) {

    const appearance =
        getDetailAppearance(resource);

    const preview = resource.preview;

    const format =
        String(preview?.format || "").toUpperCase();

    const isImage = [
        "PNG", "JPG", "JPEG", "WEBP", "GIF"
    ].includes(format);

    const url = getResourceFileUrl(
        preview?.path,
        resource.id,
        "previews"
    );

    const hasValidPreview =
        Boolean(url) &&
        ["full", "partial", "image"].includes(preview?.mode) &&
        (!preview.teacherOnly || detailIsTeacher) &&
        (format === "PDF" || isImage);

    if (hasValidPreview) {

        const safeUrl = escapeDetailText(url);

        const title = escapeDetailText(
            preview.title || "Resource Preview"
        );

        return `
            <section class="resource-preview-card">

                <div class="preview-viewer-toolbar">

                    <h2>${title}</h2>

                </div>

                ${format === "PDF"
                    ? `
                        <iframe
                            class="preview-document"
                            src="${safeUrl}"
                            title="${title}"
                            loading="lazy">
                        </iframe>
                    `
                    : `
                        <img
                            class="preview-image"
                            src="${safeUrl}"
                            alt="${title}"
                            loading="lazy">
                    `
                }

            </section>
        `;
    }

    return `
        <section class="resource-preview-card">

            <div class="preview-viewer-toolbar">

                <h2>Resource Preview</h2>

            </div>

            <div class="resource-preview card-${appearance.colour}">

                ${getDetailIcon(appearance.icon)}

                <h2>
                    ${escapeDetailText(resource.title)}
                </h2>

                <p>
                    ${escapeDetailText(
                        resource.resourceTypes.join(" · ")
                    )}
                </p>

                <p>Resource preview coming soon</p>

            </div>

        </section>
    `;
}


/* ==========================================
   Audio Time Formatting
========================================== */

function formatAudioTime(seconds) {

    if (!Number.isFinite(seconds) || seconds < 0) {
        return "0:00";
    }

    const minutes = Math.floor(seconds / 60);

    const remainingSeconds =
        Math.floor(seconds % 60);

    return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}


/* ==========================================
   Transcript Permissions
========================================== */

function canViewTranscript(recording) {

    return detailIsTeacher ||
        recording.transcriptVisibility === "all";
}


function hasRecordingTranscript(recording) {

    return Boolean(
        recording.transcript ||
        recording.transcriptPath ||
        recording.timedTranscriptPath ||
        recording.timedTranscript?.length
    );
}

/* ==========================================
   Audio Language
========================================== */

function getAudioLanguageCode(language) {

    const codes = {
        German: "de",
        French: "fr",
        Spanish: "es",
        English: "en"
    };

    return codes[language] || "";
}


/* ==========================================
   Transcript Panel
========================================== */

function renderTranscriptPanel(recording, resource) {

    if (!canViewTranscript(recording)) return "";

    if (!hasRecordingTranscript(recording)) return "";

    const downloadUrl =
        detailIsTeacher &&
        recording.transcriptDownloadable
            ? getResourceFileUrl(
                recording.transcriptDownloadPath,
                resource.id,
                "transcripts"
            )
            : null;

    return `
        <details class="transcript-panel">

            <summary class="transcript-toggle">

                <span class="transcript-toggle-title">
                    ${getDetailIcon("file")}
                    <span data-transcript-label>
                        Show Transcript
                    </span>
                </span>

                <span class="transcript-chevron">
                    ${getDetailIcon("chevron")}
                </span>

            </summary>

            <div class="transcript-body">

                <div class="transcript-toolbar">

                    <h4>Transcript</h4>

                    ${recording.transcriptVisibility === "teacher"
                        ? `
                            <span class="teacher-only-label">
                                ${getDetailIcon("lock")}
                                Teacher only
                            </span>
                        `
                        : ""
                    }

                </div>

                <div class="follow-along-toolbar" hidden>

                    <div class="follow-along-description">

                        <strong>Follow Along</strong>

                        <span>
                            Highlight sentences during playback.
                        </span>

                    </div>

                    <label class="follow-along-switch">

                        <input type="checkbox"
                               class="follow-along-input"
                               aria-label="Enable Follow Along">

                        <span class="follow-along-track"></span>

                    </label>

                </div>

                <div class="transcript-content"
                     lang="${escapeDetailText(
                         getAudioLanguageCode(recording.language)
                     )}">

                    <p class="transcript-loading">
                        Loading transcript...
                    </p>

                </div>

                <p class="transcript-help" hidden>

                    Select a sentence to jump to that part
                    of the recording.

                </p>

                ${downloadUrl
                    ? `
                        <a class="transcript-download-link"
                           href="${escapeDetailText(downloadUrl)}"
                           download>

                            ${getDetailIcon("download")}
                            Download Transcript

                        </a>
                    `
                    : ""
                }

            </div>

        </details>
    `;
}


/* ==========================================
   Individual Audio Player
========================================== */

function renderAudioRecording(recording, resource) {

    const url = getResourceFileUrl(
        recording.path,
        resource.id,
        "audio"
    );

    const validFormat =
        resourceConfig.audioFormats.includes(
            String(recording.format).toUpperCase()
        );

    const safeId =
        escapeDetailText(recording.id);

    const recordingHeader = `
        <div class="audio-recording-header">

            <span class="audio-recording-icon">
                ${getDetailIcon("headphones")}
            </span>

            <div class="audio-recording-heading">

                <h3>
                    ${escapeDetailText(recording.title)}
                </h3>

                <span class="audio-recording-meta">

                    ${escapeDetailText(
                        recording.language ||
                        resource.languages.join(", ")
                    )}

                    ·

                    ${escapeDetailText(
                        resource.qualifications.join(", ")
                    )}

                </span>

            </div>

        </div>

        ${recording.description
            ? `
                <p class="audio-recording-description">
                    ${escapeDetailText(recording.description)}
                </p>
            `
            : ""
        }
    `;

    if (!url || !validFormat) {

        return `
            <article class="audio-recording-card">

                ${recordingHeader}

                <div class="resource-availability-notice">

                    ${getDetailIcon("info")}

                    <span>
                        Audio recording coming soon.
                    </span>

                </div>

            </article>
        `;
    }

    return `
        <article class="audio-recording-card"
                 data-recording-id="${safeId}">

            ${recordingHeader}

            <audio class="resource-audio-element"
                   src="${escapeDetailText(url)}"
                   preload="metadata"
                   controlslist="nodownload noremoteplayback"
                   disableremoteplayback>
            </audio>

            <div class="custom-audio-player">

                <div class="audio-primary-controls">

                    <button type="button"
                            class="audio-play-button"
                            aria-label="Play recording"
                            disabled>

                        ${getDetailIcon("playAudio")}

                    </button>

                    <span class="audio-current-time">
                        0:00
                    </span>

                    <input type="range"
                           class="audio-progress"
                           min="0"
                           max="100"
                           step="0.01"
                           value="0"
                           aria-label="Audio playback position"
                           disabled>

                    <span class="audio-duration">

                        ${formatAudioTime(recording.duration)}

                    </span>

                </div>

                <div class="audio-secondary-controls">

                    <button type="button"
                            class="audio-restart-button"
                            aria-label="Restart recording"
                            title="Restart recording"
                            disabled>

                        ${getDetailIcon("restart")}

                    </button>

                    <div class="audio-volume-controls">

                        <button type="button"
                                class="audio-mute-button"
                                aria-label="Mute audio">

                            ${getDetailIcon("volume")}

                        </button>

                        <input type="range"
                               class="audio-volume"
                               min="0"
                               max="1"
                               step="0.05"
                               value="1"
                               aria-label="Audio volume">

                    </div>

                    <label class="audio-speed-label">

                        <span>Speed</span>

                        <select class="audio-speed"
                                aria-label="Playback speed">

                            ${resourceConfig.playbackSpeeds.map(speed => `
                                <option value="${speed}"
                                        ${speed === 1 ? "selected" : ""}>

                                    ${speed}×

                                </option>
                            `).join("")}

                        </select>

                    </label>

                </div>

                <p class="audio-error-message"
                   role="status"
                   hidden>
                </p>

            </div>

            <div class="audio-access-note">

                ${getDetailIcon("info")}

                <span>
                    Listen online · Audio downloads unavailable
                </span>

            </div>

            ${renderTranscriptPanel(recording, resource)}

        </article>
    `;
}


/* ==========================================
   Audio Recordings Section
========================================== */

function renderAudioSection(resource) {

    const recordings =
        resource.audioRecordings.filter(recording =>
            !recording.teacherOnly || detailIsTeacher
        );

    const expectsAudio =
        resource.fileFormats.some(format =>
            resourceConfig.audioFormats.includes(
                String(format).toUpperCase()
            )
        );

    if (!recordings.length && !expectsAudio) {
        return "";
    }

    return `
        <section class="resource-panel audio-resource-panel">

            <div class="audio-section-heading">

                ${getDetailIcon("headphones")}

                <h2>Audio Recordings</h2>

            </div>

            ${recordings.length
                ? `
                    <div class="audio-recordings-list">

                        ${recordings.map(recording =>
                            renderAudioRecording(recording, resource)
                        ).join("")}

                    </div>
                `
                : `
                    <div class="resource-availability-notice">

                        ${getDetailIcon("info")}

                        <span>
                            Audio recordings are coming soon.
                        </span>

                    </div>
                `
            }

        </section>
    `;
}


/* ==========================================
   Transcript Data Normalisation
========================================== */

function normaliseTimedTranscript(data) {

    const source =
        Array.isArray(data)
            ? data
            : data?.sentences ||
              data?.timedTranscript ||
              data?.segments ||
              data?.transcript?.sentences ||
              data?.transcript;

    if (!Array.isArray(source)) {
        return [];
    }

    const sentences = source.map((sentence, index) => {

        const rawStart =
            sentence.start ??
            sentence.startTime ??
            sentence.start_time ??
            sentence.startSeconds;

        const rawEnd =
            sentence.end ??
            sentence.endTime ??
            sentence.end_time ??
            sentence.endSeconds;

        return {
            id: sentence.id || `sentence-${index + 1}`,

            start:
                rawStart === null ||
                rawStart === undefined ||
                rawStart === ""
                    ? NaN
                    : Number(rawStart),

            end:
                rawEnd === null ||
                rawEnd === undefined ||
                rawEnd === ""
                    ? NaN
                    : Number(rawEnd),

            speaker:
                typeof sentence.speaker === "string"
                    ? sentence.speaker
                    : null,

            text:
                typeof sentence.text === "string"
                    ? sentence.text.trim()
                    : typeof sentence.sentence === "string"
                        ? sentence.sentence.trim()
                        : ""
        };
    });

    const valid =
        sentences.length > 0 &&
        sentences.every(sentence =>
            Number.isFinite(sentence.start) &&
            Number.isFinite(sentence.end) &&
            sentence.start >= 0 &&
            sentence.end > sentence.start &&
            sentence.text.length > 0
        ) &&
        sentences.every((sentence, index) =>
            index === 0 ||
            sentence.start >= sentences[index - 1].end
        );

    return valid ? sentences : [];
}


/* ==========================================
   Load Transcript File
========================================== */

async function loadRecordingTranscript(recording, resource) {

    const timedSentences =
        normaliseTimedTranscript(
            recording.timedTranscript
        );

    if (timedSentences.length) {

        return {
            sentences: timedSentences,
            text: null
        };
    }

    if (recording.timedTranscriptPath) {

        const url = getResourceFileUrl(
            recording.timedTranscriptPath,
            resource.id,
            "transcripts"
        );

        if (!url) {
            throw new Error("Invalid transcript path.");
        }

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(
                `Transcript could not be loaded (${response.status}).`
            );
        }

        const data = await response.json();

        const sentences =
            normaliseTimedTranscript(data);

        if (sentences.length) {

            return {
                sentences,
                text: null
            };
        }

        if (typeof data.text === "string") {

            return {
                sentences: [],
                text: data.text
            };
        }

        if (typeof data.transcript === "string") {

            return {
                sentences: [],
                text: data.transcript
            };
        }

        throw new Error("Unsupported transcript structure.");
    }

    if (recording.transcript) {

        const text =
            Array.isArray(recording.transcript)
                ? recording.transcript.map(paragraph =>
                    typeof paragraph === "string"
                        ? paragraph
                        : [
                            paragraph.speaker,
                            paragraph.text
                        ].filter(Boolean).join(": ")
                ).join("\n\n")
                : String(recording.transcript);

        return {
            sentences: [],
            text
        };
    }

    if (recording.transcriptPath) {

        const url = getResourceFileUrl(
            recording.transcriptPath,
            resource.id,
            "transcripts"
        );

        if (!url) {
            throw new Error("Invalid transcript path.");
        }

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Transcript could not be loaded.");
        }

        if (url.toLowerCase().endsWith(".json")) {

            const data = await response.json();

            const sentences =
                normaliseTimedTranscript(data);

            if (sentences.length) {

                return {
                    sentences,
                    text: null
                };
            }

            const text =
                data.text || data.transcript;

            if (typeof text !== "string") {
                throw new Error("Invalid transcript text.");
            }

            return {
                sentences: [],
                text
            };
        }

        return {
            sentences: [],
            text: await response.text()
        };
    }

    return {
        sentences: [],
        text: ""
    };
}


/* ==========================================
   Initialise Individual Audio Player
========================================== */

function initialiseAudioPlayer(card, recording, resource) {

    const audio =
        card.querySelector(".resource-audio-element");

    if (!audio) return;

    const playButton =
        card.querySelector(".audio-play-button");

    const restartButton =
        card.querySelector(".audio-restart-button");

    const muteButton =
        card.querySelector(".audio-mute-button");

    const progress =
        card.querySelector(".audio-progress");

    const volume =
        card.querySelector(".audio-volume");

    const speed =
        card.querySelector(".audio-speed");

    const currentTime =
        card.querySelector(".audio-current-time");

    const duration =
        card.querySelector(".audio-duration");

    const errorMessage =
        card.querySelector(".audio-error-message");

    const transcriptPanel =
        card.querySelector(".transcript-panel");

    const transcriptContent =
        card.querySelector(".transcript-content");

    const followToolbar =
        card.querySelector(".follow-along-toolbar");

    const followInput =
        card.querySelector(".follow-along-input");

    const transcriptHelp =
        card.querySelector(".transcript-help");

    let sentences = [];

    let sentenceElements = [];

    let activeSentenceIndex = -1;

    let animationFrame = null;

    let transcriptLoaded = false;

    let transcriptLoading = false;

    let lastVolume = 1;


    /* ======================================
       Error Messages
    ====================================== */

    function showAudioError(message) {

        errorMessage.textContent = message;
        errorMessage.hidden = false;
    }


    function clearAudioError() {

        errorMessage.textContent = "";
        errorMessage.hidden = true;
    }


    /* ======================================
       Update Play Button
    ====================================== */

    function updatePlayButton() {

        const playing =
            !audio.paused && !audio.ended;

        playButton.innerHTML =
            getDetailIcon(
                playing ? "pauseAudio" : "playAudio"
            );

        playButton.setAttribute(
            "aria-label",
            playing ? "Pause recording" : "Play recording"
        );
    }


    /* ======================================
       Update Volume Controls
    ====================================== */

    function updateVolumeControls() {

        const muted =
            audio.muted || audio.volume === 0;

        muteButton.innerHTML =
            getDetailIcon(
                muted ? "mute" : "volume"
            );

        muteButton.setAttribute(
            "aria-label",
            muted ? "Unmute audio" : "Mute audio"
        );

        volume.value =
            muted ? 0 : audio.volume;

        volume.style.setProperty(
            "--range-progress",
            `${Number(volume.value) * 100}%`
        );
    }


    /* ======================================
       Update Progress Bar
    ====================================== */

    function updateProgress() {

        currentTime.textContent =
            formatAudioTime(audio.currentTime);

        if (
            Number.isFinite(audio.duration) &&
            audio.duration > 0
        ) {

            duration.textContent =
                formatAudioTime(audio.duration);

            const percentage =
                audio.currentTime /
                audio.duration * 100;

            progress.value =
                Math.min(100, Math.max(0, percentage));

            progress.style.setProperty(
                "--range-progress",
                `${progress.value}%`
            );

            progress.setAttribute(
                "aria-valuetext",
                `${formatAudioTime(audio.currentTime)} of ${formatAudioTime(audio.duration)}`
            );
        }
    }


    /* ======================================
       Clear Sentence Highlighting
    ====================================== */

    function clearSentenceHighlight() {

        sentenceElements.forEach(element => {

            element.classList.remove(
                "transcript-sentence-active"
            );

            element.removeAttribute("aria-current");
        });

        activeSentenceIndex = -1;
    }


    /* ======================================
       Scroll Transcript to Active Sentence
    ====================================== */

    function scrollToActiveSentence(element) {

        if (
            !transcriptPanel?.open ||
            !transcriptContent
        ) {
            return;
        }

        const containerRect =
            transcriptContent.getBoundingClientRect();

        const sentenceRect =
            element.getBoundingClientRect();

        const outsideView =
            sentenceRect.top < containerRect.top ||
            sentenceRect.bottom > containerRect.bottom;

        if (!outsideView) return;

        const target =
            transcriptContent.scrollTop +
            sentenceRect.top -
            containerRect.top -
            transcriptContent.clientHeight / 2 +
            element.offsetHeight / 2;

        const reducedMotion =
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

        transcriptContent.scrollTo({
            top: Math.max(0, target),
            behavior: reducedMotion ? "auto" : "smooth"
        });
    }


    /* ======================================
       Follow Along Synchronisation
    ====================================== */

    function updateSentenceHighlight() {

        if (
            !followInput?.checked ||
            !sentences.length
        ) {

            if (activeSentenceIndex !== -1) {
                clearSentenceHighlight();
            }

            return;
        }

        const time = audio.currentTime;

        let index = sentences.findIndex(sentence =>
            time >= sentence.start &&
            time < sentence.end
        );

        /*
           Retain the previous sentence during
           short gaps between spoken sentences.
        */

        if (index === -1) {

            for (
                let i = sentences.length - 1;
                i >= 0;
                i--
            ) {

                if (time >= sentences[i].start) {
                    index = i;
                    break;
                }
            }
        }

        if (index === activeSentenceIndex) {
            return;
        }

        clearSentenceHighlight();

        if (index < 0) return;

        activeSentenceIndex = index;

        const element =
            sentenceElements[index];

        if (!element) return;

        element.classList.add(
            "transcript-sentence-active"
        );

        element.setAttribute(
            "aria-current",
            "true"
        );

        scrollToActiveSentence(element);
    }


    /* ======================================
       Playback Animation
    ====================================== */

    function stopAnimation() {

        if (animationFrame !== null) {

            cancelAnimationFrame(animationFrame);

            animationFrame = null;
        }
    }


    function playbackFrame() {

        updateProgress();

        updateSentenceHighlight();

        if (!audio.paused && !audio.ended) {

            animationFrame =
                requestAnimationFrame(playbackFrame);

        } else {

            animationFrame = null;
        }
    }


    function startAnimation() {

        stopAnimation();

        animationFrame =
            requestAnimationFrame(playbackFrame);
    }


    /* ======================================
       Play and Pause
    ====================================== */

    playButton.addEventListener("click", async () => {

        clearAudioError();

        if (!audio.paused) {

            audio.pause();

            return;
        }

        try {

            resourcePage.querySelectorAll(
                ".resource-audio-element"
            ).forEach(otherAudio => {

                if (otherAudio !== audio) {
                    otherAudio.pause();
                }
            });

            if (audio.ended) {
                audio.currentTime = 0;
            }

            await audio.play();

        } catch (error) {

            showAudioError(
                "The recording could not be played. Please try again."
            );
        }
    });


    /* ======================================
       Restart Recording
    ====================================== */

    restartButton.addEventListener("click", () => {

        audio.currentTime = 0;

        updateProgress();

        updateSentenceHighlight();
    });


    /* ======================================
       Seek Through Audio
    ====================================== */

    progress.addEventListener("input", () => {

        if (!Number.isFinite(audio.duration)) {
            return;
        }

        audio.currentTime =
            Number(progress.value) /
            100 * audio.duration;

        updateProgress();

        updateSentenceHighlight();
    });


    /* ======================================
       Volume and Mute
    ====================================== */

    volume.addEventListener("input", () => {

        audio.volume =
            Number(volume.value);

        audio.muted = false;

        if (audio.volume > 0) {
            lastVolume = audio.volume;
        }

        updateVolumeControls();
    });


    muteButton.addEventListener("click", () => {

        if (audio.muted || audio.volume === 0) {

            audio.muted = false;

            if (audio.volume === 0) {
                audio.volume = lastVolume || 1;
            }

        } else {

            lastVolume = audio.volume;

            audio.muted = true;
        }

        updateVolumeControls();
    });


    /* ======================================
       Playback Speed
    ====================================== */

    speed.addEventListener("change", () => {

        const selectedSpeed =
            Number(speed.value);

        if (
            resourceConfig.playbackSpeeds.includes(
                selectedSpeed
            )
        ) {

            audio.playbackRate = selectedSpeed;
        }
    });


    /* ======================================
       Audio Event Listeners
    ====================================== */

    function enablePlaybackControls() {

        playButton.disabled = false;

        restartButton.disabled = false;

        progress.disabled = false;

        updateProgress();
    }


    audio.addEventListener(
        "loadedmetadata",
        enablePlaybackControls
    );

    audio.addEventListener(
        "canplay",
        enablePlaybackControls
    );

    audio.addEventListener("durationchange", updateProgress);

    audio.addEventListener("timeupdate", () => {

        updateProgress();

        updateSentenceHighlight();
    });

    audio.addEventListener("seeking", () => {

        updateProgress();

        updateSentenceHighlight();
    });

    audio.addEventListener("seeked", () => {

        updateProgress();

        updateSentenceHighlight();
    });

    audio.addEventListener("play", () => {

        updatePlayButton();

        startAnimation();
    });

    audio.addEventListener("pause", () => {

        updatePlayButton();

        stopAnimation();

        updateProgress();

        updateSentenceHighlight();
    });

    audio.addEventListener("ended", () => {

        updatePlayButton();

        stopAnimation();

        updateProgress();

        updateSentenceHighlight();
    });

    audio.addEventListener(
        "volumechange",
        updateVolumeControls
    );

    audio.addEventListener("error", () => {

        stopAnimation();

        playButton.disabled = true;

        restartButton.disabled = true;

        progress.disabled = true;

        updatePlayButton();

        showAudioError(
            "Audio could not be loaded. Check that the recording exists in the correct folder."
        );
    });


    /* ======================================
       Render Timed Transcript
    ====================================== */

    function renderTimedSentences() {

        transcriptContent.innerHTML = "";

        sentences.forEach((sentence, index) => {

            const button =
                document.createElement("button");

            button.type = "button";

            button.className =
                "transcript-sentence";

            button.dataset.sentenceIndex =
                String(index);

            button.setAttribute(
                "aria-label",
                `Jump to ${formatAudioTime(sentence.start)}: ${sentence.text}`
            );

            if (sentence.speaker) {

                const speaker =
                    document.createElement("strong");

                speaker.className =
                    "transcript-speaker";

                speaker.textContent =
                    `${sentence.speaker}: `;

                button.appendChild(speaker);
            }

            const text =
                document.createElement("span");

            text.textContent =
                sentence.text;

            button.appendChild(text);

            button.addEventListener("click", () => {

                if (
                    !Number.isFinite(audio.duration) ||
                    audio.error
                ) {
                    return;
                }

                audio.currentTime =
                    Math.min(
                        sentence.start,
                        audio.duration
                    );

                updateProgress();

                updateSentenceHighlight();
            });

            transcriptContent.appendChild(button);
        });

        sentenceElements = Array.from(
            transcriptContent.querySelectorAll(
                ".transcript-sentence"
            )
        );

        followToolbar.hidden = false;

        transcriptHelp.hidden = false;

        followInput.checked = false;

        updateSentenceHighlight();
    }


    /* ======================================
       Render Plain Transcript
    ====================================== */

    function renderPlainTranscript(text) {

        transcriptContent.innerHTML = "";

        const paragraphs =
            String(text || "")
                .split(/\n\s*\n/)
                .filter(paragraph =>
                    paragraph.trim().length > 0
                );

        if (!paragraphs.length) {

            transcriptContent.textContent =
                "No transcript text is available.";

            return;
        }

        paragraphs.forEach(paragraph => {

            const element =
                document.createElement("p");

            element.className =
                "transcript-paragraph";

            element.textContent =
                paragraph;

            transcriptContent.appendChild(element);
        });

        followToolbar.hidden = true;

        transcriptHelp.hidden = true;
    }


    /* ======================================
       Load Transcript When Expanded
    ====================================== */

    async function initialiseTranscript() {

        if (
            transcriptLoaded ||
            transcriptLoading ||
            !canViewTranscript(recording)
        ) {
            return;
        }

        transcriptLoading = true;

        transcriptContent.textContent =
            "Loading transcript...";

        try {

            const data =
                await loadRecordingTranscript(
                    recording,
                    resource
                );

            sentences =
                data.sentences || [];

            if (sentences.length) {

                renderTimedSentences();

            } else {

                renderPlainTranscript(data.text);
            }

            transcriptLoaded = true;

        } catch (error) {

            transcriptContent.innerHTML = `
                <p class="transcript-error">
                    The transcript could not be loaded.
                    Check the transcript file and its format.
                </p>

                <button type="button"
                        class="transcript-retry-button">
                    Try Again
                </button>
            `;

            transcriptContent.querySelector(
                ".transcript-retry-button"
            ).addEventListener(
                "click",
                initialiseTranscript
            );

            console.warn(
                "MFL Resource Hub: Transcript loading failed.",
                error
            );

        } finally {

            transcriptLoading = false;
        }
    }


    /* ======================================
       Transcript Expansion
    ====================================== */

    if (transcriptPanel) {

        const transcriptLabel =
            transcriptPanel.querySelector(
                "[data-transcript-label]"
            );

        transcriptPanel.addEventListener(
            "toggle",
            () => {

                transcriptLabel.textContent =
                    transcriptPanel.open
                        ? "Hide Transcript"
                        : "Show Transcript";

                if (transcriptPanel.open) {

                    initialiseTranscript();

                    if (
                        followInput.checked &&
                        activeSentenceIndex >= 0
                    ) {

                        scrollToActiveSentence(
                            sentenceElements[
                                activeSentenceIndex
                            ]
                        );
                    }
                }
            }
        );

        followInput.addEventListener("change", () => {

            if (followInput.checked) {

                updateSentenceHighlight();

            } else {

                clearSentenceHighlight();
            }
        });
    }


    /* ======================================
       Initial Player State
    ====================================== */

    updatePlayButton();

    updateVolumeControls();

    updateProgress();

    if (audio.readyState >= 1) {

        enablePlaybackControls();
    }

    if (audio.error) {

        playButton.disabled = true;

        restartButton.disabled = true;

        progress.disabled = true;

        showAudioError(
            "Audio could not be loaded."
        );
    }
}


/* ==========================================
   Initialise All Audio Players
========================================== */

function initialiseResourceAudio(resource) {

    const cards =
        resourcePage.querySelectorAll(
            "[data-recording-id]"
        );

    cards.forEach(card => {

        const recording =
            resource.audioRecordings.find(item =>
                item.id === card.dataset.recordingId
            );

        if (recording) {

            initialiseAudioPlayer(
                card,
                recording,
                resource
            );
        }
    });
}


/* ==========================================
   Main Resource Page
========================================== */

function renderResourcePage(resource) {

    document.title =
        `${resource.title} | MFL Resource Hub`;

    resourcePage.innerHTML = `

        <section class="resource-heading">

            <div class="resource-heading-tags">

                ${resource.categories.map(category => `
                    <span class="resource-heading-tag">
                        ${escapeDetailText(category)}
                    </span>
                `).join("")}

            </div>

            <h1>${escapeDetailText(resource.title)}</h1>

            <p>
                Created by
                ${escapeDetailText(resource.createdBy)}
                ·
                ${escapeDetailText(resource.id)}
            </p>

        </section>


        <div class="resource-detail-layout">

            <div class="resource-main-column">

                ${renderResourcePreview(resource)}

                ${renderAudioSection(resource)}

                <section class="resource-panel">

                    <h2>About This Resource</h2>

                    <p>
                        ${escapeDetailText(resource.description)}
                    </p>

                </section>

                ${renderClilInformation(resource)}

                ${renderEalInformation(resource)}

            </div>


            <div class="resource-side-column">

                ${renderResourceActions(resource)}

                ${renderResourceInformation(resource)}

            </div>

        </div>


        ${renderRelatedResources(resource)}

    `;

    initialiseResourceAudio(resource);
}


/* ==========================================
   Resource Not Found
========================================== */

function renderResourceNotFound() {

    document.title =
        "Resource Not Found | MFL Resource Hub";

    resourcePage.innerHTML = `
        <section class="resource-not-found">

            <h1>Resource Not Found</h1>

            <p>This resource could not be located.</p>

            <a href="resource-results.html"
               class="btn btn-primary">

                Browse Resources

            </a>

        </section>
    `;
}


/* ==========================================
   Temporary Action Messages
========================================== */

const resourceActionMessages = {

    launch: {
        title: "Launch Activity",
        description:
            "The interactive activity is not yet available."
    },

    download: {
        title: "Download Resource",
        description:
            "Downloadable files will be added in a later stage."
    },

    save: {
        title: "Save to My Resources",
        description:
            "Personal resource collections are currently under development."
    },

    assign: {
        title: "Assign to a Class",
        description:
            "Class assignments are currently under development."
    },

    answers: {
        title: "Answer Materials",
        description:
            "Answer materials will be added in a later stage."
    }

};


/* ==========================================
   Resource Action Events
========================================== */

resourcePage.addEventListener("click", event => {

    const button = event.target.closest(
        "[data-resource-action]"
    );

    if (!button) return;

    const actionName =
        button.dataset.resourceAction;


    /* ======================================
       Save or Remove Resource
    ====================================== */

    if (actionName === "save") {

        toggleCurrentResourceSaved();

        return;

    }


    /* ======================================
       Remaining Development Actions
    ====================================== */

    const action =
        resourceActionMessages[actionName];

    if (!action) return;

    document.getElementById(
        "dialog-title"
    ).textContent = action.title;

    document.getElementById(
        "dialog-description"
    ).textContent = action.description;

    document.getElementById(
        "development-dialog"
    ).showModal();

});


/* ==========================================
   Saved Resource Synchronisation
========================================== */

window.addEventListener(
    savedResourcesStore.changeEvent,
    updateSaveResourceButton
);


window.addEventListener(
    "pageshow",
    updateSaveResourceButton
);


/* ==========================================
   Initialise Page
========================================== */

if (currentResource) {

    renderResourcePage(currentResource);

    updateSaveResourceButton();

} else {

    renderResourceNotFound();

}