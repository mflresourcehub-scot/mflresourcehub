
/* ==========================================
   MFL RESOURCE HUB
   Word Order Activity Data
   Past Holidays
========================================== */

const gameData = {

    id: "RES-00002",

    title: "German Word Order",

    topic: "Past Holidays",

    activityType: "Word Order",

    language: "German",

    qualification: "National 5",

    instruction:
        "Translate the sentence into German by arranging the words in the correct order.",

    colourCoding: true,

    sentences: [

        /* ==================================
           Question 1
        ================================== */

        {
            english:
                "Last year I travelled by plane to Germany.",

            hint: [
                "Remember:",
                "",
                "The helping verb goes in second position.",
                "The past participle goes at the end of the sentence.",
                "Don't forget the Time – Manner – Place rule!"
            ],

            words: [
                { text: "Letztes Jahr", type: "time-phrase", order: 1 },
                { text: "bin", type: "helping-verb", order: 2 },
                { text: "ich", type: "pronoun", order: 3 },
                { text: "mit", type: "preposition", order: 4 },
                { text: "dem", type: "article", order: 5 },
                { text: "Flugzeug", type: "noun", order: 6 },
                { text: "nach", type: "preposition", order: 7 },
                { text: "Deutschland", type: "place", order: 8 },
                { text: "geflogen", type: "past-participle", order: 9 }
            ]
        },


        /* ==================================
           Question 2
        ================================== */

        {
            english:
                "Yesterday I went into the city centre.",

            hint: [
                "Remember:",
                "",
                "The helping verb goes in second position.",
                "The past participle goes at the end.",
                "Short time phrases often come at the start."
            ],

            words: [
                { text: "Gestern", type: "time-phrase", order: 1 },
                { text: "bin", type: "helping-verb", order: 2 },
                { text: "ich", type: "pronoun", order: 3 },
                { text: "in", type: "preposition", order: 4 },
                { text: "die", type: "article", order: 5 },
                { text: "Stadtmitte", type: "noun", order: 6 },
                { text: "gegangen", type: "past-participle", order: 7 }
            ]
        },


        /* ==================================
           Question 3
        ================================== */

        {
            english:
                "In the summer holidays we travelled with my parents to Spain.",

            hint: [
                "Remember:",
                "",
                "The helping verb goes in second position.",
                "The past participle goes at the end.",
                "Short time phrases often come at the start."
            ],

            words: [
                { text: "In den Sommerferien", type: "time-phrase", order: 1 },
                { text: "sind", type: "helping-verb", order: 2 },
                { text: "wir", type: "pronoun", order: 3 },
                { text: "mit", type: "preposition", order: 4 },
                { text: "meinen", type: "possessive-article", order: 5 },
                { text: "Eltern", type: "noun", order: 6 },
                { text: "nach", type: "preposition", order: 7 },
                { text: "Spanien", type: "place", order: 8 },
                { text: "gefahren", type: "past-participle", order: 9 }
            ]
        },


        /* ==================================
           Question 4
        ================================== */

        {
            english:
                "Last weekend I stayed in a luxury hotel in the city centre.",

            hint: [
                "Remember:",
                "",
                "The helping verb goes in second position.",
                "The past participle goes at the end.",
                "Short time phrases often come at the start."
            ],

            words: [
                { text: "Letztes Wochenende", type: "time-phrase", order: 1 },
                { text: "bin", type: "helping-verb", order: 2 },
                { text: "ich", type: "pronoun", order: 3 },
                { text: "in", type: "preposition", order: 4 },
                { text: "einem", type: "article", order: 5 },
                { text: "Luxushotel", type: "noun", order: 6 },
                { text: "in", type: "preposition", order: 7 },
                { text: "der", type: "article", order: 8 },
                { text: "Stadtmitte", type: "place", order: 9 },
                { text: "geblieben", type: "past-participle", order: 10 }
            ]
        },


        /* ==================================
           Question 5
        ================================== */

        {
            english:
                "In winter he travelled with his brother to New Zealand.",

            hint: [
                "Remember:",
                "",
                "The helping verb goes in second position.",
                "The past participle goes at the end.",
                "Short time phrases often come at the start."
            ],

            words: [
                { text: "Im Winter", type: "time-phrase", order: 1 },
                { text: "ist", type: "helping-verb", order: 2 },
                { text: "er", type: "pronoun", order: 3 },
                { text: "mit", type: "preposition", order: 4 },
                { text: "seinem", type: "possessive-article", order: 5 },
                { text: "Bruder", type: "noun", order: 6 },
                { text: "nach", type: "preposition", order: 7 },
                { text: "Neuseeland", type: "place", order: 8 },
                { text: "gefahren", type: "past-participle", order: 9 }
            ]
        },


        /* ==================================
           Question 6
        ================================== */

        {
            english:
                "Last October I stayed in a holiday apartment on the coast.",

            hint: [
                "Remember:",
                "",
                "The helping verb goes in second position.",
                "The past participle goes at the end.",
                "Short time phrases often come at the start."
            ],

            words: [
                { text: "Letzten Oktober", type: "time-phrase", order: 1 },
                { text: "bin", type: "helping-verb", order: 2 },
                { text: "ich", type: "pronoun", order: 3 },
                { text: "in", type: "preposition", order: 4 },
                { text: "einer", type: "article", order: 5 },
                { text: "Ferienwohnung", type: "noun", order: 6 },
                { text: "an", type: "preposition", order: 7 },
                { text: "der", type: "article", order: 8 },
                { text: "Küste", type: "place", order: 9 },
                { text: "geblieben", type: "past-participle", order: 10 }
            ]
        }

    ]
};
