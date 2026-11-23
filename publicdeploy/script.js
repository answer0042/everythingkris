/* For making tabs functional */
const tabButtons = document.querySelectorAll('.tab');
const tabPanels = document.querySelectorAll('.tab-content');

tabButtons.forEach((tabButton) => {
    tabButton.addEventListener('click', (event) => {
        const activeTabButton = event.currentTarget;

        tabButtons.forEach((inactiveTabButton) => {
            if (inactiveTabButton !== activeTabButton) {
                inactiveTabButton.classList.remove('active');
            }
        });

        activeTabButton.classList.add('active');

        tabPanels.forEach((panel) => {
            panel.classList.remove('active');
        });

        const targetPanelId = activeTabButton.id.replace('tab', 'tab-content');
        const targetPanel = document.getElementById(targetPanelId);

        if (targetPanel) {
            targetPanel.classList.add('active');
        }
    });
});

/* banners template. dont forget comma
{
    image: 'name',
    url: 'https://example.com',
    title: 'tooltip!'
}
*/

/* SQUARE BANNER ON SIDEBAR RIGHT */
const squareBannerItems = [
    {
        image: 'rm94',
        url: 'https://rm94.neocities.org',
        title: 'Visit Retromaster94!'
    },
    {
        image: 'aftv',
        url: 'https://www.youtube.com/watch?v=rw51ICGBEQw',
        title: 'scared & impaired. tonight at 8/7c'
    },
    {
        image: 'clubpenguin',
        url: 'https://cpjourney.net/',
        title: 'Waddle On!'
    },
    {
        image: 'poptropica',
        url: 'https://web.archive.org/web/20130517102622/http://www.poptropica.com/',
        title: 'I miss you Poptropica!'
    }
];

/* RECTANGLE BANNER (BOTTOM BANNER) */
const bottomBannerItems = [
    {
        image: 'roblox',
        url: 'https://web.archive.org/web/20100309080934/http://www.roblox.com/'
    },
    {
        image: 'goto',
        url: 'https://thehistoryoftheweb.com/goto-forgotten-search-engine/'
    },
    {
        image: 'N3O',
        url: 'http://n3onexus.neocities.org/'
    }
    // Add more banners here
];

//my fisher yates algorithm!!
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Separate queues for each banner type
let squareBannerQueue = [];
let bottomBannerQueue = [];

function getBannerFromQueue(queue, bannerArray) {
    if (queue.length === 0) {
        queue = shuffleArray([...bannerArray]);
    }
    return queue.pop();
}

// SQUARE BANNER DISPLAY
function squareBannersDisplay() {
    const selectedBanner = getBannerFromQueue(squareBannerQueue, squareBannerItems);
    squareBannerQueue = squareBannerQueue.length === 0 ? shuffleArray([...squareBannerItems]) : squareBannerQueue;
    const selected = squareBannerQueue.pop();

    const bannerImage = document.getElementById('square-banner-image');
    if (bannerImage) {
        bannerImage.src = `banners_sqr/${selected.image}.gif`;
    }

    const bannerLink = document.getElementById('square-banner-link');
    if (bannerLink) {
        bannerLink.href = selected.url;
        bannerLink.target = '_blank';
    }

    setTimeout(squareBannersDisplay, 20000);
}

// BOTTOM BANNER DISPLAY
function bottomBannerDisplay() {
    const selectedBanner = getBannerFromQueue(bottomBannerQueue, bottomBannerItems);
    bottomBannerQueue = bottomBannerQueue.length === 0 ? shuffleArray([...bottomBannerItems]) : bottomBannerQueue;
    const selected = bottomBannerQueue.pop();

    const bottomBannerImage = document.getElementById('bottom-banner-image');
    if (bottomBannerImage) {
        bottomBannerImage.src = `banners_rec/${selected.image}.gif`;
    }

    const bottomBannerLink = document.getElementById('bottom-banner-link');
    if (bottomBannerLink) {
        bottomBannerLink.href = selected.url;
        bottomBannerLink.target = '_blank';
    }

    setTimeout(bottomBannerDisplay, 20000);
}

//start both banner cycles
squareBannersDisplay();
bottomBannerDisplay();



//my calendar modal
// Get the modal
var modal = document.getElementById("calendarModal");

// Get the button that opens the modal
var btn = document.getElementById("calendarBtn");

// Get the <span> element that closes the modal
var span = document.getElementsByClassName("close")[0];

// When the user clicks the button, open the modal 
btn.onclick = function () {
    modal.style.display = "block";
}

// When the user clicks on <span> (x), close the modal
span.onclick = function () {
    modal.style.display = "none";
}

// When the user clicks anywhere outside of the modal, close it
window.onclick = function (event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// Make the DIV element draggable:
dragElement(document.getElementById("calendarModal"));

function dragElement(elmnt) {
    var pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
    if (document.getElementById(elmnt.id + "header")) {
        // if present, the header is where you move the DIV from:
        document.getElementById(elmnt.id + "header").onmousedown = dragMouseDown;
    } else {
        // otherwise, move the DIV from anywhere inside the DIV:
        elmnt.onmousedown = dragMouseDown;
    }

    function dragMouseDown(e) {
        e = e || window.event;
        e.preventDefault();
        // get the mouse cursor position at startup:
        pos3 = e.clientX;
        pos4 = e.clientY;
        document.onmouseup = closeDragElement;
        // call a function whenever the cursor moves:
        document.onmousemove = elementDrag;
    }

    function elementDrag(e) {
        e = e || window.event;
        e.preventDefault();
        // calculate the new cursor position:
        pos1 = pos3 - e.clientX;
        pos2 = pos4 - e.clientY;
        pos3 = e.clientX;
        pos4 = e.clientY;
        // set the element's new position:
        elmnt.style.top = (elmnt.offsetTop - pos2) + "px";
        elmnt.style.left = (elmnt.offsetLeft - pos1) + "px";
    }

    function closeDragElement() {
        // stop moving when mouse button is released:
        document.onmouseup = null;
        document.onmousemove = null;
    }
}

//for password lightly protected calendar

const correctPassword = "123";

function validatePassword() {
    const inputPassword = document.getElementById("passwordInput").value;
    const errorMsg = document.getElementById("errorMsg");

    if (inputPassword === correctPassword) {
        // Hide login form and show protected content
        document.getElementById("loginForm").style.display = "none";
        document.getElementById("calendarContainer").style.display = "block";
        errorMsg.textContent = "";
    } else {
        // Show error message
        errorMsg.textContent = "Incorrect password! Please try again.";
        document.getElementById("passwordInput").value = "";
        document.getElementById("passwordInput").focus();
    }
}

function logout() {
    // Hide protected content and show login form
    document.getElementById("calendarContainer").style.display = "none";
    document.getElementById("loginForm").style.display = "block";
    document.getElementById("passwordInput").value = "";
}

// Allow Enter key to submit
document.getElementById("passwordInput").addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        event.preventDefault();
        validatePassword();
    }
});