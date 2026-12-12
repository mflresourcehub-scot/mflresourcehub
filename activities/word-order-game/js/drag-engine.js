
/* ==========================================
   MFL RESOURCE HUB
   Word Order Drag Engine
========================================== */

let draggedItem = null;
let placeholder = null;

let pointerStartX = 0;
let pointerStartY = 0;

let offsetX = 0;
let offsetY = 0;

let originalParent = null;
let originalNextSibling = null;

let activePointerId = null;

let hasMoved = false;
let dragEngineLocked = false;
let suppressWordClick = false;

const DRAG_THRESHOLD = 5;


/* ==========================================
   Initialise Drag Engine
========================================== */

function enableDragEngine() {

    const sortableLists =
        document.querySelectorAll(".sortable-list");

    sortableLists.forEach(list => {

        list.addEventListener(
            "pointerdown",
            handlePointerDown
        );

        list.addEventListener(
            "click",
            handleWordClick
        );

    });

    document.addEventListener(
        "pointermove",
        handlePointerMove,
        { passive: false }
    );

    document.addEventListener(
        "pointerup",
        handlePointerUp
    );

    document.addEventListener(
        "pointercancel",
        handlePointerCancel
    );

    window.addEventListener("blur", () => {

        if (draggedItem) {
            cancelCurrentDrag();
        }

    });
}


/* ==========================================
   Lock and Unlock Activity
========================================== */

function setDragEngineLocked(locked) {

    if (locked && draggedItem) {
        cancelCurrentDrag();
    }

    dragEngineLocked = locked;

    document.querySelectorAll(".word")
        .forEach(word => {

            word.disabled = locked;

        });
}


/* ==========================================
   Pointer Down
========================================== */

function handlePointerDown(event) {

    if (
        dragEngineLocked ||
        draggedItem ||
        !event.isPrimary ||
        event.button !== 0
    ) {
        return;
    }

    const word = event.target.closest(".word");

    if (!word || word.disabled) {
        return;
    }

    draggedItem = word;

    activePointerId = event.pointerId;

    pointerStartX = event.clientX;
    pointerStartY = event.clientY;

    originalParent = word.parentElement;
    originalNextSibling = word.nextSibling;

    hasMoved = false;

    suppressWordClick = false;
}


/* ==========================================
   Begin Dragging
========================================== */

function beginWordDrag() {

    const rect =
        draggedItem.getBoundingClientRect();

    offsetX = pointerStartX - rect.left;
    offsetY = pointerStartY - rect.top;

    placeholder = document.createElement("div");

    placeholder.className = "drag-placeholder";

    placeholder.style.width = `${rect.width}px`;
    placeholder.style.height = `${rect.height}px`;

    originalParent.insertBefore(
        placeholder,
        draggedItem
    );

    draggedItem.classList.add("dragging");

    draggedItem.style.width = `${rect.width}px`;
    draggedItem.style.height = `${rect.height}px`;

    draggedItem.style.left = `${rect.left}px`;
    draggedItem.style.top = `${rect.top}px`;

    document.body.appendChild(draggedItem);

    hasMoved = true;

    suppressWordClick = true;
}


/* ==========================================
   Pointer Move
========================================== */

function handlePointerMove(event) {

    if (
        !draggedItem ||
        event.pointerId !== activePointerId
    ) {
        return;
    }

    if (!hasMoved) {

        const distance = Math.hypot(
            event.clientX - pointerStartX,
            event.clientY - pointerStartY
        );

        if (distance < DRAG_THRESHOLD) {
            return;
        }

        beginWordDrag();
    }

    event.preventDefault();

    draggedItem.style.left =
        `${event.clientX - offsetX}px`;

    draggedItem.style.top =
        `${event.clientY - offsetY}px`;

    const targetList = getListUnderPointer(
        event.clientX,
        event.clientY
    );

    const answerArea =
        document.getElementById("answer-area");

    answerArea.classList.toggle(
        "drag-over",
        targetList?.id === "answer-area"
    );

    if (!targetList) {
        return;
    }

    const dropContainer =
        targetList.id === "answer-area"
            ? document.getElementById("answer-sentence")
            : targetList;

    autoScrollContainer(
        dropContainer,
        event.clientX
    );

    const insertBeforeItem =
        getInsertPosition(
            dropContainer,
            event.clientX
        );

    dropContainer.insertBefore(
        placeholder,
        insertBeforeItem
    );

    updateAnswerPlaceholder();
}


/* ==========================================
   Pointer Up
========================================== */

function handlePointerUp(event) {

    if (
        !draggedItem ||
        event.pointerId !== activePointerId
    ) {
        return;
    }

    if (!hasMoved) {

        clearDragState();

        return;
    }

    const targetList = getListUnderPointer(
        event.clientX,
        event.clientY
    );

    if (!targetList) {

        cancelCurrentDrag();

        return;
    }

    const parent =
        targetList.id === "answer-area"
            ? document.getElementById("answer-sentence")
            : targetList;

    const insertBeforeItem =
        getInsertPosition(
            parent,
            event.clientX
        );

    parent.insertBefore(
        draggedItem,
        insertBeforeItem
    );

    cleanDraggedWord();

    if (placeholder) {
        placeholder.remove();
    }

    if (parent.id === "word-bank") {
        restoreWordBankOrder();
    }

    clearDragState();

    updateAnswerPlaceholder();

    notifyWordOrderChanged();
}


/* ==========================================
   Cancel Drag
========================================== */

function handlePointerCancel(event) {

    if (
        draggedItem &&
        event.pointerId === activePointerId
    ) {
        cancelCurrentDrag();
    }
}


function cancelCurrentDrag() {

    if (!draggedItem) {
        return;
    }

    if (hasMoved && originalParent) {

        const validSibling =
            originalNextSibling &&
            originalNextSibling.parentElement === originalParent;

        originalParent.insertBefore(
            draggedItem,
            validSibling
                ? originalNextSibling
                : null
        );

        cleanDraggedWord();
    }

    if (placeholder) {
        placeholder.remove();
    }

    clearDragState();

    updateAnswerPlaceholder();
}


/* ==========================================
   Clean Dragged Word
========================================== */

function cleanDraggedWord() {

    if (!draggedItem) {
        return;
    }

    draggedItem.classList.remove("dragging");

    draggedItem.style.left = "";
    draggedItem.style.top = "";
    draggedItem.style.width = "";
    draggedItem.style.height = "";
}


/* ==========================================
   Clear Drag State
========================================== */

function clearDragState() {

    document.getElementById("answer-area")
        .classList.remove("drag-over");

    draggedItem = null;
    placeholder = null;

    originalParent = null;
    originalNextSibling = null;

    activePointerId = null;

    hasMoved = false;

    if (suppressWordClick) {

        setTimeout(() => {

            suppressWordClick = false;

        }, 0);
    }
}


/* ==========================================
   Identify Drop Area
========================================== */

function getListUnderPointer(x, y) {

    const lists = [

        document.getElementById("answer-area"),

        document.getElementById("word-bank")

    ];

    return lists.find(list => {

        const rect = list.getBoundingClientRect();

        return (
            x >= rect.left &&
            x <= rect.right &&
            y >= rect.top &&
            y <= rect.bottom
        );

    }) || null;
}


/* ==========================================
   Calculate Insertion Position
========================================== */

function getInsertPosition(container, pointerX) {

    const items = Array.from(

        container.querySelectorAll(
            ".word:not(.dragging)"
        )

    );

    for (const item of items) {

        const rect =
            item.getBoundingClientRect();

        const midpoint =
            rect.left + rect.width / 2;

        if (pointerX < midpoint) {
            return item;
        }
    }

    return null;
}


/* ==========================================
   Horizontal Auto-Scrolling
========================================== */

function autoScrollContainer(container, pointerX) {

    if (
        container.scrollWidth <=
        container.clientWidth
    ) {
        return;
    }

    const rect =
        container.getBoundingClientRect();

    const edgeDistance = 45;

    if (pointerX < rect.left + edgeDistance) {

        container.scrollLeft -= 15;

    } else if (
        pointerX > rect.right - edgeDistance
    ) {

        container.scrollLeft += 15;
    }
}


/* ==========================================
   Click or Keyboard to Move Word
========================================== */

function handleWordClick(event) {

    if (
        dragEngineLocked ||
        suppressWordClick ||
        draggedItem
    ) {
        return;
    }

    const word = event.target.closest(".word");

    if (!word || word.disabled) {
        return;
    }

    const wordBank =
        document.getElementById("word-bank");

    const answerSentence =
        document.getElementById("answer-sentence");

    if (word.parentElement === wordBank) {

        answerSentence.appendChild(word);

        answerSentence.scrollLeft =
            answerSentence.scrollWidth;

    } else {

        wordBank.appendChild(word);

        restoreWordBankOrder();
    }

    word.focus({ preventScroll: true });

    updateAnswerPlaceholder();

    notifyWordOrderChanged();
}


/* ==========================================
   Restore Original Shuffled Bank Order
========================================== */

function restoreWordBankOrder() {

    const wordBank =
        document.getElementById("word-bank");

    const words = Array.from(
        wordBank.querySelectorAll(".word")
    );

    words.sort((a, b) =>

        Number(a.dataset.bankOrder) -
        Number(b.dataset.bankOrder)

    );

    words.forEach(word => {

        wordBank.appendChild(word);

    });
}


/* ==========================================
   Answer Placeholder
========================================== */

function updateAnswerPlaceholder() {

    const answerSentence =
        document.getElementById("answer-sentence");

    const answerPlaceholder =
        document.getElementById("answer-placeholder");

    const hasWords = Boolean(

        answerSentence.querySelector(
            ".word, .drag-placeholder"
        )

    );

    answerPlaceholder.style.display =
        hasWords ? "none" : "block";
}


/* ==========================================
   Notify Game of Changes
========================================== */

function notifyWordOrderChanged() {

    document.dispatchEvent(

        new CustomEvent("wordorderchange")

    );
}
