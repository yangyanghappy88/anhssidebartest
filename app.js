document.addEventListener("DOMContentLoaded", () => {

    setupCopyButton();

    loadCompetitionAPI();

    loadEvents();

    loadVoteChess();

    // Refresh every minute
    setInterval(() => {

    loadCompetitionAPI();
    loadEvents();
    loadVoteChess();

},60000);

});

/* copy btn */

function setupCopyButton() {

    const button = document.getElementById("copyInviteBtn");

    if (!button) return;

    button.addEventListener("click", copyEnrollmentLink);

}

function copyEnrollmentLink() {

    const button = document.getElementById("copyInviteBtn");

    const invite =
        "https://www.chess.com/club/the-anhs-protocol-cote/join?utm_campaign=club_invite_link&utm_source=chesscom&utm_medium=copy";

    navigator.clipboard.writeText(invite).then(() => {

        button.textContent = "✔ LINK COPIED";

        button.style.background =
            "linear-gradient(90deg,#8d2836,#d64e63)";

        button.style.boxShadow =
            "0 0 26px rgba(239,115,134,.7)";

        setTimeout(() => {

            button.textContent = "COPY ENROLLMENT LINK";

            button.style.background =
                "linear-gradient(90deg,#691b26,#bf4354)";

            button.style.boxShadow = "";

        }, 2000);

    });

}

/* page */

function goToPage(page) {

    location.href = page;

}

/* placeholders */

function refreshCompetition() {

    console.log("Competition Placeholder");

}

function refreshMembers() {

    console.log("Member Placeholder");

}

function refreshBirthdays() {

    console.log("Birthday Placeholder");

}

/* matches */

function createMatchCard(match, status, buttonText) {

    return `
        <div class="item">

            <div class="itemHeader">

                <div class="itemTitle">
                    ${match.name}
                </div>

                <div class="status">
                    ${status}
                </div>

            </div>

            <div class="desc">
                Opponent: ${match.opponent}
            </div>

            <a
                class="button"
                href="${match["@id"]}"
                target="_blank"
                rel="noopener noreferrer">

                ${buttonText}

            </a>

        </div>
    `;

}

/* api */

async function loadCompetitionAPI() {

    const container = document.getElementById("competitionContainer");

    if (!container) return;

    container.innerHTML = `
        <div class="loading">
            Loading competitions...
        </div>
    `;

    try {

        const response = await fetch(
            "https://api.chess.com/pub/club/the-anhs-protocol-cote/matches"
        );

        if (!response.ok) {

            throw new Error(`HTTP ${response.status}`);

        }

        const data = await response.json();

        document.getElementById("liveCount").textContent =
data.in_progress.length;

document.getElementById("registeredCount").textContent =
data.registered.length;

document.getElementById("finishedCount").textContent =
data.finished.length;

document.getElementById("lastUpdated").textContent =
new Date().toLocaleTimeString();

        container.innerHTML = "";

        if (
            data.in_progress.length === 0 &&
            data.registered.length === 0 &&
            data.finished.length === 0
        ) {

            container.innerHTML = `
                <div class="loading">
                    No competitions found.
                </div>
            `;

            return;

        }

        if (data.in_progress.length > 0) {

            container.insertAdjacentHTML(
                "beforeend",
                `<h2>⚔️ Live Matches</h2>`
            );

            data.in_progress.forEach(match => {

                container.insertAdjacentHTML(
                    "beforeend",
                    createMatchCard(
                        match,
                        "LIVE",
                        "OPEN MATCH →"
                    )
                );

            });

        }

        if (data.registered.length > 0) {

            container.insertAdjacentHTML(
                "beforeend",
                `<h2 style="margin-top:30px;">📝 Registered</h2>`
            );

            data.registered.forEach(match => {

                container.insertAdjacentHTML(
                    "beforeend",
                    createMatchCard(
                        match,
                        "READY",
                        "VIEW →"
                    )
                );

            });

        }

        if (data.finished.length > 0) {

            container.insertAdjacentHTML(
                "beforeend",
                `<h2 style="margin-top:30px;">✅ Finished</h2>`
            );

            data.finished
                .slice(0, 5)
                .forEach(match => {

                    container.insertAdjacentHTML(
                        "beforeend",
                        createMatchCard(
                            match,
                            match.result,
                            "VIEW RESULT →"
                        )
                    );

                });

        }

        container.insertAdjacentHTML(
            "beforeend",
            `
            <p class="updated">
                Last updated:
                ${new Date().toLocaleTimeString()}
            </p>
            `
        );

    }

    catch (error) {

        console.error(error);

        container.innerHTML = `
            <div class="loading">
                Failed to load Chess.com data.
            </div>
        `;

    }

}

async function loadEvents(){

    const container=document.getElementById("eventsContainer");

    if(!container) return;

    container.innerHTML=`

    <div class="item">

        <div class="itemTitle">

        📅 No scheduled academy events.

        </div>

        <div class="desc">

        Check back later.

        </div>

    </div>

    `;

}

async function loadVoteChess(){

    const container=document.getElementById("voteChessContainer");

    if(!container) return;

    container.innerHTML=`
    <div class="loading">
    Loading vote chess...
    </div>
    `;

    try{

        const response=await fetch(
        "https://api.chess.com/pub/club/the-anhs-protocol-cote/vote_matches"
        );

        if(!response.ok)
            throw new Error(response.status);

        const data=await response.json();

        container.innerHTML="";

        if(data.finished.length===0 &&
           data.in_progress.length===0){

            container.innerHTML=`
            <div class="loading">

            No vote chess games.

            </div>
            `;

            return;

        }

        data.in_progress.forEach(game=>{

            container.insertAdjacentHTML(

                "beforeend",

                `
                <div class="item">

                    <div class="itemHeader">

                        <div class="itemTitle">

                        ${game.name}

                        </div>

                        <div class="status">

                        LIVE

                        </div>

                    </div>

                    <a
                    class="button"
                    href="${game["@id"]}"
                    target="_blank"
                    rel="noopener noreferrer">

                    OPEN →

                    </a>

                </div>
                `
            );

        });

    }

    catch{

        container.innerHTML=`
        <div class="loading">

        Vote Chess unavailable.

        </div>
        `;

    }

}