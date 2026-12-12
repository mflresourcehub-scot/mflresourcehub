
/* ==========================================
   MFL RESOURCE HUB
   Central Resource Catalogue
========================================== */

const resourceConfig = {
    categories: [
        "Interactive Activities",
        "Revision Materials",
        "Vocabulary",
        "Lesson Resources",
        "Classroom Displays",
        "CLIL",
        "EAL"
    ],

    languages: ["French", "German", "Spanish"],

    levels: ["Beginner", "Intermediate", "Advanced"],

    qualifications: [
        "BGE",
        "National 2",
        "National 3",
        "National 4",
        "National 5",
        "Higher",
        "Advanced Higher"
    ],

    contexts: [
        "Society",
        "Learning",
        "Employability",
        "Culture"
    ],

    skills: ["Listening", "Writing", "Reading", "Talking"],

    languageFocus: ["Vocabulary", "Grammar", "Translation"],

    resourceTypes: [
        "Interactive Activity",
        "Worksheet",
        "PowerPoint",
        "Booklet",
        "Poster",
        "Flashcards",
        "Vocabulary List",
        "Lesson Pack",
        "Reading Text",
        "Listening Activity",
        "Grammar Guide",
        "Knowledge Organiser"
    ],

    fileFormats: [
        "PDF", "DOCX", "PPTX", "XLSX",
        "MP3", "ZIP", "Interactive"
    ],

    access: ["Free", "Premium"],

    creators: ["MFL Resource Hub", "Community"],

    clilSubjects: [
        "Science",
        "Geography",
        "History",
        "Mathematics",
        "Art",
        "Music",
        "Technology",
        "Health and Wellbeing"
    ],

    educationStages: ["Primary", "Secondary"],

    proficiencyLevels: [
        "Beginner",
        "Intermediate",
        "Advanced"
    ],

    previewModes: ["none", "full", "partial", "image"],

    transcriptVisibility: ["teacher", "all"],

    audioFormats: [
        "MP3", "WAV", "OGG", "M4A",
        "AAC", "FLAC", "OPUS"
    ],

    playbackSpeeds: [0.75, 1, 1.25, 1.5]
};


/* ==========================================
   Preview Structure
========================================== */

function createResourcePreview(data = {}) {
    return {
        mode: "none",
        path: null,
        format: null,
        title: "Resource Preview",
        description: "",
        teacherOnly: false,
        ...data
    };
}


/* ==========================================
   File Structure
========================================== */

function createResourceFile(data = {}) {
    const file = {
        id: "",
        title: "",
        description: "",
        format: "",
        path: null,
        filename: null,
        size: null,
        downloadable: true,
        teacherOnly: false,
        includeInPack: true,
        preview: null,
        ...data
    };

    file.format = String(file.format).toUpperCase();

    if (resourceConfig.audioFormats.includes(file.format)) {
        file.downloadable = false;
        file.includeInPack = false;
    }

    if (file.teacherOnly) {
        file.includeInPack = false;
    }

    return file;
}


/* ==========================================
   Transcript Sentence Structure
========================================== */

function createTranscriptSentence(data = {}) {
    return {
        id: "",
        start: null,
        end: null,
        speaker: null,
        text: "",
        ...data
    };
}


/* ==========================================
   Audio Recording Structure
========================================== */

function createAudioRecording(data = {}) {
    const recording = {
        id: "",
        title: "",
        description: "",
        path: null,
        format: "MP3",
        language: null,
        duration: null,
        teacherOnly: false,
        downloadable: false,
        includeInPack: false,
        transcript: null,
        transcriptPath: null,
        transcriptVisibility: "teacher",
        transcriptDownloadable: false,
        transcriptDownloadPath: null,
        timedTranscript: [],
        timedTranscriptPath: null,
        followAlongAvailable: false,
        followAlongDefault: false,
        ...data
    };

    recording.downloadable = false;
    recording.includeInPack = false;
    recording.followAlongDefault = false;

    const sentences = Array.isArray(recording.timedTranscript)
        ? recording.timedTranscript
        : [];

    const validTimestamps =
        sentences.length > 0 &&
        sentences.every(sentence =>
            Number.isFinite(sentence.start) &&
            Number.isFinite(sentence.end) &&
            sentence.start >= 0 &&
            sentence.end > sentence.start &&
            typeof sentence.text === "string" &&
            sentence.text.trim().length > 0
        ) &&
        sentences.every((sentence, index) =>
            index === 0 ||
            sentence.start >= sentences[index - 1].end
        );

    recording.followAlongAvailable =
        validTimestamps ||
        Boolean(recording.timedTranscriptPath);

    return recording;
}


/* ==========================================
   Resource Pack Structure
========================================== */

function createResourcePack(data = {}) {
    return {
        id: "",
        title: "Complete Resource Pack",
        description: "",
        format: "ZIP",
        path: null,
        filename: null,
        downloadable: true,
        teacherOnly: false,
        includedFileIds: [],
        ...data
    };
}


/* ==========================================
   Resource Structure
========================================== */

function createResource(data) {
    return {
        id: "",
        title: "",
        description: "",
        categories: [],
        languages: [],
        levels: [],
        qualifications: [],
        contexts: [],
        topics: [],
        subtopics: [],
        skills: [],
        languageFocus: [],
        grammarPoints: [],
        resourceTypes: [],
        fileFormats: [],
        access: "Free",
        createdBy: "MFL Resource Hub",
        pupilAccess: false,
        answerMaterials: false,
        keywords: [],
        thumbnail: null,
        preview: null,
        files: [],
        answerFiles: [],
        audioRecordings: [],
        resourcePacks: [],
        activityUrl: null,
        clil: null,
        eal: null,
        popularity: 0,
        isSample: true,
        ...data
    };
}


/* ==========================================
   Resource Catalogue
========================================== */

const resources = [

    /* RESOURCE 1 */

    createResource({
        id: "RES-00001",
        title: "Meine Sommerferien",
        description:
            "Reading and writing practice on past holidays, with a focus on the German perfect tense.",
        categories: [
            "Lesson Resources",
            "Revision Materials"
        ],
        languages: ["German"],
        levels: ["Intermediate"],
        qualifications: ["National 5"],
        contexts: ["Culture"],
        topics: ["Holidays"],
        subtopics: ["Past holidays"],
        skills: ["Reading", "Writing"],
        languageFocus: ["Grammar", "Vocabulary"],
        grammarPoints: ["Perfect tense"],
        resourceTypes: ["Worksheet"],
        fileFormats: ["DOCX", "PDF"],
        pupilAccess: true,
        answerMaterials: true,
        keywords: [
            "travel", "holidays", "past tense", "summer"
        ],

        preview: createResourcePreview({
            mode: "partial",
            format: "PDF",
            path: "resources/RES-00001/previews/preview.pdf",
            title: "Worksheet Preview"
        }),

        files: [
            createResourceFile({
                id: "RES-00001-F01",
                title: "Pupil Worksheet",
                description: "Editable Word version of the worksheet.",
                format: "DOCX",
                path: "resources/RES-00001/downloads/worksheet.docx",
                filename: "Meine Sommerferien.docx",
                downloadable: true,
                teacherOnly: false,
                includeInPack: true,
                preview: createResourcePreview({
                    mode: "partial",
                    format: "PDF",
                    path: "resources/RES-00001/previews/preview.pdf"
                })
            }),

            createResourceFile({
                id: "RES-00001-F02",
                title: "Pupil Worksheet – PDF",
                description: "Print-ready version of the worksheet.",
                format: "PDF",
                path: "resources/RES-00001/downloads/worksheet.pdf",
                filename: "Meine Sommerferien.pdf",
                downloadable: true,
                teacherOnly: false,
                includeInPack: true
            })
        ],

        answerFiles: [
            createResourceFile({
                id: "RES-00001-A01",
                title: "Answer Materials",
                description: "Answers to the pupil worksheet.",
                format: "PDF",
                path: "resources/RES-00001/answers/answers.pdf",
                filename: "Meine Sommerferien - Answers.pdf",
                downloadable: true,
                teacherOnly: true,
                includeInPack: false
            })
        ],

        resourcePacks: [
            createResourcePack({
                id: "RES-00001-P01",
                title: "Complete Resource Pack",
                description: "Both versions of the pupil worksheet.",
                path: "resources/RES-00001/downloads/pack.zip",
                filename: "Meine Sommerferien.zip",
                includedFileIds: [
                    "RES-00001-F01",
                    "RES-00001-F02"
                ]
            })
        ]
    }),


    /* RESOURCE 2 */

    createResource({
        id: "RES-00002",
        title: "Past Holidays – Word Order",
        description:
            "An interactive activity in which learners rearrange German sentences into the correct order.",
        categories: [
            "Interactive Activities",
            "Revision Materials"
        ],
        languages: ["German"],
        levels: ["Intermediate"],
        qualifications: ["National 4", "National 5"],
        contexts: ["Culture"],
        topics: ["Holidays"],
        subtopics: ["Past holidays"],
        skills: ["Writing"],
        languageFocus: ["Grammar"],
        grammarPoints: ["Perfect tense", "Word order"],
        resourceTypes: ["Interactive Activity"],
        fileFormats: ["Interactive"],
        pupilAccess: true,
        keywords: [
            "sentence structure",
            "word order",
            "past participles"
        ],

        preview: createResourcePreview({
            mode: "image",
            format: "PNG",
            path: "resources/RES-00002/previews/preview.png",
            title: "Activity Preview"
        }),

        activityUrl: "activities/word-order-game/index.html"
    }),


    /* RESOURCE 3 */

    createResource({
        id: "RES-00003",
        title: "Ma famille",
        description:
            "An illustrated French vocabulary list introducing family members.",
        categories: ["Vocabulary"],
        languages: ["French"],
        levels: ["Beginner"],
        qualifications: ["BGE", "National 2", "National 3"],
        contexts: ["Society"],
        topics: ["Family"],
        subtopics: ["Family members"],
        skills: ["Reading", "Writing", "Talking"],
        languageFocus: ["Vocabulary"],
        resourceTypes: ["Vocabulary List"],
        fileFormats: ["PDF", "DOCX"],
        pupilAccess: true,
        keywords: ["family", "parents", "siblings", "relatives"]
    }),


    /* RESOURCE 4 */

    createResource({
        id: "RES-00004",
        title: "Mi rutina diaria",
        description:
            "A complete introductory Spanish lesson on daily routines.",
        categories: ["Lesson Resources"],
        languages: ["Spanish"],
        levels: ["Beginner"],
        qualifications: ["BGE", "National 3"],
        contexts: ["Society"],
        topics: ["Lifestyle"],
        subtopics: ["Daily routine"],
        skills: ["Listening", "Reading", "Writing", "Talking"],
        languageFocus: ["Vocabulary", "Grammar"],
        grammarPoints: ["Reflexive verbs", "Present tense"],
        resourceTypes: ["PowerPoint", "Worksheet", "Lesson Pack"],
        fileFormats: ["PPTX", "DOCX", "ZIP"],
        access: "Premium",
        answerMaterials: true,
        keywords: ["daily routine", "morning", "reflexive verbs"]
    }),


    /* RESOURCE 5 */

    createResource({
        id: "RES-00005",
        title: "Le passé composé",
        description:
            "A French grammar revision guide explaining the formation and use of the perfect tense.",
        categories: ["Revision Materials"],
        languages: ["French"],
        levels: ["Intermediate"],
        qualifications: ["National 4", "National 5", "Higher"],
        skills: ["Reading", "Writing"],
        languageFocus: ["Grammar"],
        grammarPoints: [
            "Perfect tense", "Auxiliary verbs", "Past participles"
        ],
        resourceTypes: ["Grammar Guide"],
        fileFormats: ["PDF", "DOCX"],
        pupilAccess: true,
        answerMaterials: true,
        keywords: ["avoir", "être", "past tense", "grammar"]
    }),


    /* RESOURCE 6 */

    createResource({
        id: "RES-00006",
        title: "Deutsch im Klassenzimmer",
        description:
            "A colourful collection of German classroom language posters.",
        categories: ["Classroom Displays", "Vocabulary"],
        languages: ["German"],
        levels: ["Beginner"],
        qualifications: ["BGE", "National 2", "National 3"],
        contexts: ["Learning"],
        topics: ["School"],
        subtopics: ["Classroom language"],
        skills: ["Reading", "Talking"],
        languageFocus: ["Vocabulary"],
        resourceTypes: ["Poster"],
        fileFormats: ["PDF"],
        keywords: ["classroom", "instructions", "classroom phrases"]
    }),


    /* RESOURCE 7 */

    createResource({
        id: "RES-00007",
        title: "Le camouflage des animaux",
        description:
            "A French CLIL lesson exploring how animals use camouflage to survive.",
        categories: ["CLIL", "Lesson Resources"],
        languages: ["French"],
        levels: ["Beginner"],
        qualifications: ["BGE"],
        contexts: ["Society"],
        topics: ["Environment"],
        subtopics: ["Animal adaptation"],
        skills: ["Listening", "Reading", "Talking"],
        languageFocus: ["Vocabulary"],
        resourceTypes: ["PowerPoint", "Lesson Pack"],
        fileFormats: ["PPTX", "DOCX", "ZIP"],
        access: "Premium",
        answerMaterials: true,
        keywords: [
            "animals", "science", "colours", "camouflage", "CLIL"
        ],
        clil: {
            subject: "Science",
            educationStages: ["Primary", "Secondary"],
            contentTopic: "Animal adaptation",
            languagePrerequisites: [
                "Basic animal vocabulary", "Colours"
            ],
            contentObjectives: [
                "Understand the purpose of camouflage",
                "Identify examples of animal adaptation"
            ]
        }
    }),


    /* RESOURCE 8 */

    createResource({
        id: "RES-00008",
        title: "French Morning Routine – Arabic Support",
        description:
            "An illustrated trilingual vocabulary booklet supporting Arabic-speaking learners of French.",
        categories: ["EAL", "Vocabulary", "Lesson Resources"],
        languages: ["French"],
        levels: ["Beginner"],
        qualifications: ["BGE"],
        contexts: ["Society"],
        topics: ["Lifestyle"],
        subtopics: ["Morning routine"],
        skills: ["Reading", "Writing"],
        languageFocus: ["Vocabulary"],
        resourceTypes: ["Booklet", "Vocabulary List"],
        fileFormats: ["DOCX", "PDF"],
        pupilAccess: true,
        keywords: [
            "Arabic", "EAL", "morning routine",
            "trilingual", "visual vocabulary"
        ],
        eal: {
            firstLanguages: ["Arabic"],
            targetLanguages: ["French"],
            englishProficiency: ["Beginner"],
            targetLanguageProficiency: ["Beginner"],
            visualSupport: true,
            audioSupport: false
        }
    }),


    /* RESOURCE 9 */

    createResource({
        id: "RES-00009",
        title: "Ein Praktikum in Deutschland",
        description:
            "Higher German listening practice about a young person's work experience.",
        categories: ["Lesson Resources", "Revision Materials"],
        languages: ["German"],
        levels: ["Advanced"],
        qualifications: ["Higher"],
        contexts: ["Employability"],
        topics: ["Work experience"],
        subtopics: ["Internships"],
        skills: ["Listening"],
        languageFocus: ["Vocabulary"],
        resourceTypes: ["Listening Activity"],
        fileFormats: ["MP3", "DOCX", "PDF"],
        access: "Premium",
        pupilAccess: true,
        answerMaterials: true,
        keywords: ["internship", "employment", "work experience"],

        preview: createResourcePreview({
            mode: "partial",
            format: "PDF",
            path: null,
            title: "Listening Questions Preview"
        }),

        files: [
            createResourceFile({
                id: "RES-00009-F01",
                title: "Listening Questions",
                description: "Editable listening comprehension worksheet.",
                format: "DOCX",
                path: null,
                filename: "Ein Praktikum in Deutschland - Questions.docx"
            }),

            createResourceFile({
                id: "RES-00009-F02",
                title: "Listening Questions – PDF",
                description: "Print-ready listening comprehension worksheet.",
                format: "PDF",
                path: null,
                filename: "Ein Praktikum in Deutschland - Questions.pdf"
            })
        ],

        answerFiles: [
            createResourceFile({
                id: "RES-00009-A01",
                title: "Listening Answer Materials",
                format: "PDF",
                path: null,
                filename: "Ein Praktikum in Deutschland - Answers.pdf",
                teacherOnly: true,
                includeInPack: false
            })
        ],

        audioRecordings: [
            createAudioRecording({
                id: "RES-00009-L01",
                title: "Listening 1",
                description:
                    "A young person describes their work experience in Germany.",

                path: "resources/RES-00009/audio/listening-1.mp3",
                format: "MP3",
                language: "German",
                duration: 52.832,

                teacherOnly: false,
                downloadable: false,
                includeInPack: false,

                transcript: null,
                transcriptPath: null,

                transcriptVisibility: "teacher",
                transcriptDownloadable: false,
                transcriptDownloadPath: null,

                timedTranscript: [],

                timedTranscriptPath:
                    "resources/RES-00009/transcripts/transcript-1.json",

                followAlongAvailable: true,
                followAlongDefault: false
            })
        ],

        resourcePacks: [
            createResourcePack({
                id: "RES-00009-P01",
                title: "Listening Resource Pack",
                description:
                    "Downloadable listening worksheets. Audio is available through the website only.",
                path: null,
                filename: "Ein Praktikum in Deutschland.zip",
                includedFileIds: [
                    "RES-00009-F01",
                    "RES-00009-F02"
                ]
            })
        ]
    }),


    /* RESOURCE 10 */

    createResource({
        id: "RES-00010",
        title: "Mis asignaturas",
        description:
            "Interactive vocabulary practice and flashcards on school subjects in Spanish.",
        categories: ["Interactive Activities", "Vocabulary"],
        languages: ["Spanish"],
        levels: ["Beginner"],
        qualifications: ["BGE", "National 2", "National 3"],
        contexts: ["Learning"],
        topics: ["School"],
        subtopics: ["School subjects"],
        skills: ["Reading", "Writing"],
        languageFocus: ["Vocabulary"],
        resourceTypes: ["Interactive Activity", "Flashcards"],
        fileFormats: ["Interactive"],
        pupilAccess: true,
        keywords: ["school", "subjects", "vocabulary", "flashcards"]
    }),


    /* RESOURCE 11 */

    createResource({
        id: "RES-00011",
        title: "Les réseaux sociaux",
        description:
            "Advanced French reading and discussion materials exploring social media.",
        categories: ["Lesson Resources", "Revision Materials"],
        languages: ["French"],
        levels: ["Advanced"],
        qualifications: ["Advanced Higher"],
        contexts: ["Society"],
        topics: ["Technology"],
        subtopics: ["Social media"],
        skills: ["Reading", "Writing", "Talking"],
        languageFocus: ["Vocabulary", "Translation"],
        resourceTypes: ["Reading Text", "Worksheet"],
        fileFormats: ["DOCX", "PDF"],
        access: "Premium",
        pupilAccess: true,
        answerMaterials: true,
        keywords: ["internet", "social media", "technology", "digital society"]
    }),


    /* RESOURCE 12 */

    createResource({
        id: "RES-00012",
        title: "Mein Traumberuf",
        description:
            "German talking prompts and sentence builders about future career ambitions.",
        categories: ["Lesson Resources", "Revision Materials"],
        languages: ["German"],
        levels: ["Intermediate"],
        qualifications: ["National 4", "National 5"],
        contexts: ["Employability"],
        topics: ["Careers"],
        subtopics: ["Future ambitions"],
        skills: ["Talking", "Writing"],
        languageFocus: ["Vocabulary", "Grammar"],
        grammarPoints: ["Future tense", "Modal verbs"],
        resourceTypes: ["Worksheet"],
        fileFormats: ["DOCX", "PDF"],
        pupilAccess: true,
        keywords: ["jobs", "careers", "future plans", "talking"]
    }),


    /* RESOURCE 13 */

    createResource({
        id: "RES-00013",
        title: "El transporte sostenible",
        description:
            "A Spanish CLIL lesson investigating environmentally sustainable transport choices.",
        categories: ["CLIL", "Lesson Resources"],
        languages: ["Spanish"],
        levels: ["Intermediate"],
        qualifications: ["BGE", "National 4"],
        contexts: ["Society", "Culture"],
        topics: ["Environment", "Travel"],
        subtopics: ["Sustainable transport"],
        skills: ["Reading", "Listening", "Talking"],
        languageFocus: ["Vocabulary", "Grammar"],
        grammarPoints: ["Comparatives"],
        resourceTypes: ["Lesson Pack"],
        fileFormats: ["PPTX", "DOCX", "ZIP"],
        access: "Premium",
        answerMaterials: true,
        keywords: [
            "transport", "geography", "environment",
            "sustainability", "CLIL"
        ],
        clil: {
            subject: "Geography",
            educationStages: ["Secondary"],
            contentTopic: "Sustainable transport",
            languagePrerequisites: [
                "Modes of transport", "Basic comparisons"
            ],
            contentObjectives: [
                "Compare different modes of transport",
                "Evaluate their environmental impact"
            ]
        }
    }),


    /* RESOURCE 14 */

    createResource({
        id: "RES-00014",
        title: "German Family Vocabulary – Ukrainian Support",
        description:
            "A multilingual vocabulary resource supporting Ukrainian-speaking learners of German.",
        categories: ["EAL", "Vocabulary"],
        languages: ["German"],
        levels: ["Beginner"],
        qualifications: ["BGE", "National 2", "National 3"],
        contexts: ["Society"],
        topics: ["Family"],
        subtopics: ["Family members"],
        skills: ["Reading", "Writing"],
        languageFocus: ["Vocabulary"],
        resourceTypes: ["Vocabulary List", "Booklet"],
        fileFormats: ["DOCX", "PDF"],
        pupilAccess: true,
        keywords: ["Ukrainian", "EAL", "family", "multilingual"],
        eal: {
            firstLanguages: ["Ukrainian"],
            targetLanguages: ["German"],
            englishProficiency: ["Beginner", "Intermediate"],
            targetLanguageProficiency: ["Beginner"],
            visualSupport: true,
            audioSupport: false
        }
    }),


    /* RESOURCE 15 */

    createResource({
        id: "RES-00015",
        title: "Les prépositions de lieu",
        description:
            "An interactive drag-and-drop activity practising French prepositions of place.",
        categories: ["Interactive Activities"],
        languages: ["French"],
        levels: ["Beginner"],
        qualifications: ["BGE", "National 3"],
        contexts: ["Society"],
        topics: ["Home"],
        subtopics: ["Bedroom"],
        skills: ["Reading"],
        languageFocus: ["Vocabulary", "Grammar"],
        grammarPoints: ["Prepositions of place"],
        resourceTypes: ["Interactive Activity"],
        fileFormats: ["Interactive"],
        pupilAccess: true,
        keywords: ["prepositions", "bedroom", "furniture", "drag and drop"]
    }),


    /* RESOURCE 16 */

    createResource({
        id: "RES-00016",
        title: "Das deutsche Bildungssystem",
        description:
            "Advanced German reading and translation materials exploring the German education system.",
        categories: ["Lesson Resources", "Revision Materials"],
        languages: ["German"],
        levels: ["Advanced"],
        qualifications: ["Higher", "Advanced Higher"],
        contexts: ["Learning"],
        topics: ["Education"],
        subtopics: ["Education systems"],
        skills: ["Reading", "Writing"],
        languageFocus: ["Vocabulary", "Translation"],
        resourceTypes: ["Booklet", "Reading Text"],
        fileFormats: ["DOCX", "PDF"],
        access: "Premium",
        pupilAccess: true,
        answerMaterials: true,
        keywords: ["education", "schools", "Germany", "Abitur"]
    }),


    /* RESOURCE 17 */

    createResource({
        id: "RES-00017",
        title: "Las fiestas de España",
        description:
            "A collection of colourful classroom posters introducing Spanish festivals and traditions.",
        categories: ["Classroom Displays", "Lesson Resources"],
        languages: ["Spanish"],
        levels: ["Beginner", "Intermediate"],
        qualifications: ["BGE", "National 4", "National 5"],
        contexts: ["Culture"],
        topics: ["Festivals"],
        subtopics: ["Spanish traditions"],
        skills: ["Reading"],
        languageFocus: ["Vocabulary"],
        resourceTypes: ["Poster"],
        fileFormats: ["PDF"],
        keywords: ["Spain", "festivals", "traditions", "celebrations"]
    }),


    /* RESOURCE 18 */

    createResource({
        id: "RES-00018",
        title: "Une alimentation équilibrée",
        description:
            "French listening comprehension practice about food and balanced eating habits.",
        categories: ["Lesson Resources", "Revision Materials"],
        languages: ["French"],
        levels: ["Intermediate"],
        qualifications: ["National 5"],
        contexts: ["Society"],
        topics: ["Health and wellbeing"],
        subtopics: ["Healthy eating"],
        skills: ["Listening"],
        languageFocus: ["Vocabulary"],
        resourceTypes: ["Listening Activity"],
        fileFormats: ["MP3", "DOCX", "PDF"],
        pupilAccess: true,
        answerMaterials: true,
        keywords: ["food", "health", "nutrition", "listening"]
    }),


    /* RESOURCE 19 */

    createResource({
        id: "RES-00019",
        title: "Umwelt und Klimawandel",
        description:
            "An interactive German news article with vocabulary support and reading comprehension activities.",
        categories: ["Interactive Activities", "Lesson Resources"],
        languages: ["German"],
        levels: ["Advanced"],
        qualifications: ["Higher", "Advanced Higher"],
        contexts: ["Society"],
        topics: ["Environment"],
        subtopics: ["Climate change"],
        skills: ["Reading"],
        languageFocus: ["Vocabulary"],
        resourceTypes: ["Interactive Activity", "Reading Text"],
        fileFormats: ["Interactive"],
        access: "Premium",
        pupilAccess: true,
        answerMaterials: true,
        keywords: ["environment", "climate change", "interactive news"]
    }),


    /* RESOURCE 20 */

    createResource({
        id: "RES-00020",
        title: "Una entrevista de trabajo",
        description:
            "Spanish role-play cards and talking activities preparing learners for a job interview.",
        categories: ["Lesson Resources", "Revision Materials"],
        languages: ["Spanish"],
        levels: ["Advanced"],
        qualifications: ["Higher", "Advanced Higher"],
        contexts: ["Employability"],
        topics: ["Job applications"],
        subtopics: ["Job interviews"],
        skills: ["Talking", "Listening"],
        languageFocus: ["Vocabulary", "Grammar"],
        grammarPoints: ["Conditional tense", "Formal language"],
        resourceTypes: ["Worksheet", "Flashcards"],
        fileFormats: ["DOCX", "PDF"],
        access: "Premium",
        createdBy: "Community",
        pupilAccess: true,
        keywords: ["employment", "interview", "jobs", "role play"]
    })

];


/* ==========================================
   Resource Lookup Helpers
========================================== */

function getResourceById(id) {
    return resources.find(resource =>
        resource.id === id
    ) || null;
}


function getDownloadableResourceFiles(resource) {
    return resource.files.filter(file =>
        file.downloadable === true &&
        file.teacherOnly === false &&
        Boolean(file.path) &&
        !resourceConfig.audioFormats.includes(
            String(file.format).toUpperCase()
        )
    );
}


function getResourcePackFiles(resource, pack = null) {
    return getDownloadableResourceFiles(resource)
        .filter(file =>
            file.includeInPack === true &&
            (
                !pack ||
                pack.includedFileIds.includes(file.id)
            )
        );
}


function getAvailableAudioRecordings(resource) {
    return resource.audioRecordings.filter(recording =>
        Boolean(recording.path)
    );
}


/* ==========================================
   Development Checks
========================================== */

console.log(
    `MFL Resource Hub: ${resources.length} resources loaded.`
);

const resourceIds = resources.map(resource => resource.id);

if (new Set(resourceIds).size !== resourceIds.length) {
    console.warn("MFL Resource Hub: Duplicate resource IDs detected.");
}

console.log("MFL Resource Hub: Extended resource catalogue initialised.");
