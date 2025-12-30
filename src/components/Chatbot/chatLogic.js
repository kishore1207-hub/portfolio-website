export const getBotResponse = (input) => {
    const lowerInput = input.toLowerCase();

    const knowledgeBase = [
        {
            keywords: ['hi', 'hello', 'hey', 'start', 'intro'],
            response: "Hello! I am the AI assistant of **S. Kishore Kumar**, a Computer Science Engineering student. Ask me about my **education**, **skills**, or **projects**!"
        },
        {
            keywords: ['who', 'kishore', 'name', 'yourself'],
            response: "I am **S. Kishore Kumar**, an aspiring Computer Science Engineer focused on building innovative software solutions and learning emerging technologies."
        },
        {
            keywords: ['education', 'degree', 'college', 'study', 'school'],
            response: "I am pursuing **B.E. Computer Science Engineering** at **Annaimira College of Engineering and Technology**. I completed my 12th at **Rathinagiri Bageeradhan Matriculation Higher Secondary School**."
        },
        {
            keywords: ['skill', 'tech', 'stack', 'programming'],
            response: "My skills include **Programming Fundamentals**, **Web Development (HTML, CSS, JS)**, **Problem Solving**, and **AI & Emerging Technologies**."
        },
        {
            keywords: ['project', 'work'],
            response: "I have worked on this **Portfolio Website** and various **Academic Mini Projects**. I'm eager to apply my skills to real-world challenges."
        },
        {
            keywords: ['contact', 'email', 'hire', 'reach'],
            response: "You can reach me at **kishorekumar052006@gmail.com**."
        }
    ];

    const match = knowledgeBase.find(item =>
        item.keywords.some(keyword => lowerInput.includes(keyword))
    );

    return match ? match.response : "I'm not sure about that. Try asking about my **education**, **skills**, or **projects**.";
};
