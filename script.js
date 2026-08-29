```javascript
let choices = {};


/* SELECT AN OPTION */

function choose(button, category, value) {

    let buttons =
        button.parentElement.querySelectorAll(".option");

    buttons.forEach(function(btn) {

        btn.classList.remove("selected");

    });

    button.classList.add("selected");

    choices[category] = value;
}


/* CREATE THE PERFECT DAY */

function createDay() {

    let custom =
        document.getElementById("custom").value;

    let morning =
        choices.morning || "A beautiful beginning";

    let vibe =
        choices.vibe || "A day filled with good energy";

    let moment =
        choices.moment || "A moment worth remembering";

    let people =
        choices.people || "Someone special";


    document.getElementById("result").innerHTML = `

        <h3>✦ MY PERFECT DAY</h3>

        <div class="result-item">
            <b>06:18 AM</b> — ${morning}
        </div>

        <div class="result-item">
            <b>09:30 AM</b> — ${vibe}
        </div>

        <div class="result-item">
            <b>12:45 PM</b> — ${moment}
        </div>

        <div class="result-item">
            <b>07:20 PM</b> — ${people}
        </div>

        <div class="result-item">
            <b>11:48 PM</b> —
            ${custom || "A memory worth keeping forever."}
        </div>

        <p>
            ✨ This is your perfect day because you created it.
        </p>

    `;


    /* PERSONALITY */

    let all =
        Object.values(choices)
        .join(" ")
        .toLowerCase();


    let title =
        "☁️ The Dreamer";

    let text =
        "You find beauty in peaceful moments and the little things that make life special.";


    if (
        all.includes("explore") ||
        all.includes("adventure")
    ) {

        title =
            "🧭 The Explorer";

        text =
            "You believe the best memories are waiting somewhere you haven't discovered yet.";

    }


    else if (
        all.includes("create") ||
        all.includes("music")
    ) {

        title =
            "🎨 The Creator";

        text =
            "You turn ordinary moments into stories and experiences.";

    }


    else if (
        all.includes("family") ||
        all.includes("friends") ||
        all.includes("pets")
    ) {

        title =
            "💫 The Connector";

        text =
            "For you, the best days become unforgettable when they are shared.";

    }


    document.getElementById("personality").innerHTML = `

        <div class="personality-icon">
            ${title.substring(0, 2)}
        </div>

        <h2>
            ${title.substring(2)}
        </h2>

        <p>
            ${text}
        </p>

    `;


    document.getElementById("story")
        .scrollIntoView({
            behavior: "smooth"
        });

}


/* TIME CAPSULE */

function saveMemory() {

    let memory =
        document.getElementById("memory").value;


    if (memory.trim() === "") {

        alert("Write your message first 💭");

        return;
    }


    document.getElementById("message").innerHTML =
        "💫 " + memory;

}


/* SURPRISE ME */

function surprise() {

    let mornings = [
        "A sunrise adventure",
        "A peaceful morning",
        "A rainy cozy morning"
    ];


    let vibes = [
        "Music everywhere",
        "Nature and fresh air",
        "Cozy little corners"
    ];


    let moments = [
        "Create something",
        "Explore somewhere new",
        "Laugh until midnight"
    ];


    let people = [
        "Family",
        "Friends",
        "Pets"
    ];


    choices.morning =
        mornings[
            Math.floor(
                Math.random() * mornings.length
            )
        ];


    choices.vibe =
        vibes[
            Math.floor(
                Math.random() * vibes.length
            )
        ];


    choices.moment =
        moments[
            Math.floor(
                Math.random() * moments.length
            )
        ];


    choices.people =
        people[
            Math.floor(
                Math.random() * people.length
            )
        ];


    document.getElementById("custom").value =
        "Do something I'll remember for years. ✨";


    createDay();

}
```
