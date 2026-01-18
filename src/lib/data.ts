import { Person } from "./types";

export const people: Person[] = [
    {
        id: "steve-jobs",
        name: "Steve Jobs",
        headline: "Co-founder of Apple",
        bio: "Visionary entrepreneur who revolutionized the personal computer, animated film, music, phone, tablet computing, and digital publishing industries.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Steve_Jobs_Headshot_2010-CROP_%28cropped_2%29.jpg/800px-Steve_Jobs_Headshot_2010-CROP_%28cropped_2%29.jpg",
        events: [
            {
                id: "1",
                date: "1955",
                title: "Born in San Francisco",
                description: "Adopted by Paul and Clara Jobs.",
                category: "PERSONAL"
            },
            {
                id: "2",
                date: "1972",
                title: "Dropped out of Reed College",
                description: "Dropped out after one semester but stayed on campus for 18 months, auditing classes like calligraphy.",
                category: "EDUCATION"
            },
            {
                id: "3",
                date: "1974",
                title: "Travels to India",
                description: "Visited India in search of spiritual enlightenment.",
                category: "TRAVEL"
            },
            {
                id: "4",
                date: "1976",
                title: "Founded Apple",
                description: "Started Apple Computer in the garage with Steve Wozniak.",
                category: "WORK"
            },
            {
                id: "5",
                date: "1985",
                title: "Fired from Apple",
                description: "Ousted from the company he founded after a power struggle with the board.",
                category: "FAILURE"
            },
            {
                id: "6",
                date: "1986",
                title: "Founded NeXT and Pixar",
                description: "Started a new computer company and bought the Graphics Group (later Pixar) from Lucasfilm.",
                category: "WORK"
            },
            {
                id: "7",
                date: "1997",
                title: "Returns to Apple",
                description: "Apple bought NeXT, bringing Jobs back. He became interim CEO shortly after.",
                category: "MILESTONE"
            },
            {
                id: "8",
                date: "2007",
                title: "Launched iPhone",
                description: "Introduced the device that changed the mobile phone industry forever.",
                category: "WORK"
            }
        ]
    },
    {
        id: "walt-disney",
        name: "Walt Disney",
        headline: "Pioneer of American Animation",
        bio: "Animator, film producer, and entrepreneur who created Mickey Mouse and Disneyland.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Walt_Disney_1946.JPG/800px-Walt_Disney_1946.JPG",
        events: [
            {
                id: "1",
                date: "1919",
                title: "Fired from Kansas City Star",
                description: "Fired from the newspaper because he 'lacked imagination and had no good ideas'.",
                category: "FAILURE"
            },
            {
                id: "2",
                date: "1923",
                title: "Laugh-O-Gram Studio Bankrupt",
                description: "His first animation studio went bankrupt.",
                category: "FAILURE"
            },
            {
                id: "3",
                date: "1928",
                title: "Created Mickey Mouse",
                description: "Steamboat Willie premiered, marking the first synchronized sound cartoon.",
                category: "WORK"
            },
            {
                id: "4",
                date: "1937",
                title: "Snow White Released",
                description: "Released the first full-length cel-animated feature film, dubbed 'Disney's Folly' by skeptics.",
                category: "MILESTONE"
            },
            {
                id: "5",
                date: "1955",
                title: "Disneyland Opens",
                description: "Opened the first theme park in Anaheim, California.",
                category: "WORK"
            }
        ]
    },
    {
        id: "jk-rowling",
        name: "J.K. Rowling",
        headline: "Author of Harry Potter",
        bio: "British author and philanthropist. She wrote Harry Potter, a seven-volume children's fantasy series.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/J._K._Rowling_2010.jpg/800px-J._K._Rowling_2010.jpg",
        events: [
            {
                id: "1",
                date: "1990",
                title: "Idea for Harry Potter",
                description: "The idea came to her while on a delayed train from Manchester to London.",
                category: "MILESTONE"
            },
            {
                id: "2",
                date: "1993",
                title: "Divorced and Jobless",
                description: "Moved to Edinburgh with her infant daughter, surviving on state welfare.",
                category: "FAILURE"
            },
            {
                id: "3",
                date: "1995",
                title: "Rejected by 12 Publishers",
                description: "The manuscript for Harry Potter and the Philosopher's Stone was rejected by 12 publishing houses.",
                category: "FAILURE"
            },
            {
                id: "4",
                date: "1997",
                title: "Harry Potter Published",
                description: "Bloomsbury finally published the book. The rest is history.",
                category: "WORK"
            }
        ]
    }
];
