let projects = [
    {
        name: "Tu-Du-Liste",
        type: "tool",
        link: "https://eugerddev.github.io/Tu-Du-Liste/",
        discription: ""
    },
    {
        name: "Rechnungsersteller",
        type: "tool",
        link: "https://eugerddev.github.io/Rechnungsersteller/",
        discription: ""
    },
    {
        name: "Kalender",
        type: "tool",
        link: "https://eugerddev.github.io/Kalender/",
        discription: ""
    },
    {
        name: "Notenrechner",
        type: "tool",
        link: "https://eugerddev.github.io/Notenrechner/",
        discription: ""
    },
    {
        name: "Galgenmännchen",
        type: "game",
        link: "https://eugerddev.github.io/Hangman/",
        discription: ""
    },
    {
        name: "Schere-Stein-Papier",
        type: "game",
        link: "https://eugerddev.github.io/Schere-Stein-Papier/",
        discription: ""
    },
]
function renderProjects(){
    let tool_container = document.getElementById("tool-container");
    let game_container = document.getElementById("game-container");
    tool_container.innerHTML = `<h2>Tools</h2>`;
    game_container.innerHTML = `<h2>Games</h2>`;

    for (let index = 0; index < projects.length; index++) {
        const project = projects[index];
        document.getElementById(project.type + "-container").innerHTML += `<a class="link-button" href="${project.link}" target="_blank">${project.name}</a>`;
    }
}
function openWebsite(url) {
    window.open(url)
}
renderProjects();
