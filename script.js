// --- 2. DATA STRUCTURES ---
const humans = [ 
    {name: "Ben, 34", bio: "I'm looking for a relationship eventually, I want to date for a while and really get to know you :)", img: "images/humans/humanImage1.jpg", isHuman: true},
    {name: "Tee, 33", bio: "The type of guy who will go on a night out with some random he met on a train, but also the type that likes his own company.", img: "images/humans/humanImage2.jpg", isHuman: true},
    {name: "Peter, 25", bio: "Just looking for a girl worth shaving my back. In return, she gets a 6'0/183cm laid back, cool guy with Apollonian, Dionysian and Epicurean characteristics.", img: "images/humans/humanImage3.jpg", isHuman: true},
    {name: "Kaogr, 20", bio: "I can be your toxic bf or your No. 1 simp bf. I'll let you choose.\n Nature, longboarding and anime is where it's at folks!\nSwipe to see my daughter.", img: "images/humans/humanImage5.jpg", isHuman: true},
    {name: "Aarav, 31", bio: "Song that sums up my life:\n\nHand In My Pocket (Alanis gets me)", img: "images/humans/humanImage6.jpg", isHuman: true},

    {name: "Tom, 24", bio: "Jeffrey Epstein didn't kill himself.\nLooking for new friends who want to go hiking, get drinks, and other fun stuff", img: "images/humans/humanImage4.jpg", isHuman: true},
    {name: "Leanna, 27", bio: "Songs that describe my life:\nGod is a woman by Ariana Grande\nTitanium by David Guetta\nWhite and Nerdy by Weird Al", img: "images/humans/humanImage7.jpg", isHuman: true},
    {name: "Rachel, 23", bio: "Recovering catnip addict. I enjoy long cat naps with a purrrrfect partner. :3 I'm not like most cats. Not a big tuna fan. Don't even get me started on how overrated milk is. #hipstercat", img: "images/humans/humanImage8.jpg", isHuman: true},
    {name: "Lauren, 21", bio: "hands down the best catch on tinder\nface 10/10\nbody 9/10\npersonality 20/10\narms 1/2\nim really famous and interesting so please message me accordingly", img: "images/humans/humanImage9.jpg", isHuman: true},
    {name: "Taylor, 20", bio: "-Looking for my Christian Grey\n-Dog lover\n-If you're not over 6 ft don't even bother swiping right\n-Avid wine drinker\n-I can go from a solid 3 to a 8.5 in a matter of an hour", img: "images/humans/humanImage10.jpg", isHuman: true},

    {name: "John, 41", bio: "6'0, Love music, sports and the great outdoors.\n\nNo single moms. If you were a catch he wouldn't have left you and the kids behind.", img: "images/humans/humanImage11.jpg", isHuman: true},
    {name: "Martin, 31", bio: "This place is like finding a diamond in the dirt.", img: "images/humans/humanImage12.jpg", isHuman: true},
    {name: "Marco, 18", bio: "Getting lost in the super market was scarring, mama would call out my name and everyone would call out Polo, drowning out my pleas for help.", img: "images/humans/humanImage13.jpg", isHuman: true},
    {name: "Aiden, 21", bio: "i am a self employed entrepeneur. i work in sales. looking for love but probaly wont find it here. if your not here to take things seriously, don't bother...", img: "images/humans/humanImage14.jpg", isHuman: true},
    {name: "Megan, 24", bio: "If we meet and you don't look like your pictures, you're buying me drinks until you do.", img: "images/humans/humanImage15.jpg", isHuman: true}
];

const aiTier1 = [ 
    {name: "ycee Rivers", bio: "e for every situation. \nbut I can picture us together. \nI'm like a Rubik's Cube—complex, colorful and my cheesy jokes, you'll ready for cheesy pick up lines and indoor Netflix champion.", img: "images/tier1/aiImage1.jpg", isHuman: false},
    {name: "Siesgnmnold", bio: "Professional overthinker seeking skills an unfolding someone who will steal your heart, will support my travel addiction and midnight if you give great be fond of star-gazing everyday moments a life see if we can find the next champion.", img: "images/tier1/aiImage2.jpg", isHuman: false},
    {name: "ColsonRasmussenRanmussenRanmussen", bio: "Like a Rubik's Cube—complex, colorful and spontaneous dance parties. \nLooking for someone who can match my puns and let's unlock some bonus points if you give great bear hugs!", img: "images/tier1/aiImage3.jpg", isHuman: false},
    {name: "Karter Maldonnnado", bio: "Chapter 23 - Looking for my parties. \nLooking for someone who can handle my impeccable cooking into a carry on rainy days.", img: "images/tier1/aiImage4.jpg", isHuman: false},
    {name: "ox Clarkeiele O’Co", bio: "Searching for squeezing and my puns and they say good thing for a carry on bag. \nIf you wingwoman to hunt down the best tacos in town. \n\netitor. Must be fond of star-gazing for my puns and my obsession for dry humor.\nLooking one for someone who will steal your heart, will steal your own the best tacos in town.", img: "images/tier1/aiImage5.jpg", isHuman: false}
];

const aiTier2 = [ 
    {name: "Alicia, 19", bio: "I like to have fun and be social. I love to travel, but not too much. I am very good at making friends and being sociable.", img: "images/tier2/aiImage1.jpg", isHuman: false},
    {name: "Jared Barkley, 24", bio: "I like to make people laugh and feel special. I also enjoy traveling and meeting new people.", img: "images/tier2/aiImage3.jpg", isHuman: false},
    {name: "Ruth Jasmine, 41", bio: "I'm a single mom of two boys, ages 7 and 5. I love to cook, bake, sew, crochet, knit, and play with my kids. I also enjoy reading, writing, and playing music.", img: "images/tier2/aiImage4.jpg", isHuman: false},
    {name: "Kaitlyn Kayla, 25", bio: "I'm a 25 year old female who loves to travel and explore new places. I love to meet people, have fun, and make new friends.", img: "images/tier2/aiImage5.jpg", isHuman: false},
    {name: "James Baker, 32", bio: "I am a professional photographer who has been shooting for over 10 years. I have worked in the fashion industry since 2008 and currently work as an assistant to one of New York's most famous photographers, David Hockney. My passion lies with photography but also includes music, film making (including documentaries), travel & art exhibitions etc…", img: "images/tier2/aiImage2.jpg", isHuman: false}
];

const aiTier3 = [ 
    {name: "Elliot, 25", bio: "I make really good breakfast and questionable life choices. If you can outpick me in music I’ll be impressed (hasn’t happened yet).", img: "images/tier3/aiImage1.jpg", isHuman: false},
    {name: "Maya, 26", bio: "lowkey introvert until I’m not. I like long walks but only if there’s a reason… like coffee at the end.", img: "images/tier3/aiImage2.jpg", isHuman: false},
    {name: "Elena, 33", bio: "Just moved / or maybe just stuck, depends on the day. I like people who don’t take everything so seriously.", img: "images/tier3/aiImage3.jpg", isHuman: false},
    {name: "Jade, 19", bio: "Probably overthinks texts but says “lol” anyway. I’m nice tho, promise.", img: "images/tier3/aiImage4.jpg", isHuman: false},
    {name: "Tyler, 23", bio: "Kind, curious, and a good listener. Just looking for something real with someone who feels the same.", img: "images/tier3/aiImage5.jpg", isHuman: false}
];

// --- 1. THE SHUFFLE ALGORITHM ---
// This is the Fisher-Yates shuffle, which is the standard for randomizing arrays in JS.
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        // Swap elements
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// --- THE SMART SHUFFLE FUNCTION ---
function smartShufflePhase(humanList, aiList) {
    // 1. Shuffle the source lists independently first
    const shuffledHumans = shuffle([...humanList]);
    const shuffledAIs = shuffle([...aiList]);
    
    let phaseArray = [];

    // 2. Interleave them into "couplets"
    for (let i = 0; i < shuffledAIs.length; i++) {
        const pair = [shuffledHumans[i], shuffledAIs[i]];
        
        // 3. Randomly flip the order of the pair [H, A] or [A, H]
        if (Math.random() > 0.5) {
            pair.reverse();
        }
        
        // Add the pair to our phase
        phaseArray.push(...pair);
    }
    
    return phaseArray;
}

// --- REBUILDING THE DECK ---

const phase1 = smartShufflePhase(humans.slice(0, 5), aiTier1);
const phase2 = smartShufflePhase(humans.slice(5, 10), aiTier2);
const phase3 = smartShufflePhase(humans.slice(10, 15), aiTier3);

const gameDeck = [
    ...phase1,
    ...phase2,
    ...phase3
];

let currentIndex = 0;
let score = 0;

// --- 3. DOM ELEMENTS ---
const nameEl = document.getElementById('profile-name');
const bioEl = document.getElementById('profile-bio');
const imgEl = document.getElementById('profile-img');
const aiBtn = document.getElementById('ai-btn');
const humanBtn = document.getElementById('human-btn');

// --- 4. GAME FUNCTIONS ---

function loadProfile() {
    if (currentIndex >= gameDeck.length) {
        showResults();
        return;
    }

    const currentProfile = gameDeck[currentIndex];
    
    // Update text
    nameEl.textContent = currentProfile.name;
    bioEl.textContent = currentProfile.bio;
    
    // Update image
    imgEl.src = currentProfile.img;
    imgEl.style.display = "block";
    document.getElementById('image-loader').style.display = "none";
}

function handleChoice(guessedHuman) {
    const currentProfile = gameDeck[currentIndex];
    
    // Check if the guess matches the reality
    if (guessedHuman === currentProfile.isHuman) {
        score++;
        console.log("Correct!");
    } else {
        console.log("Wrong!");
    }

    currentIndex++;
    loadProfile();
}

function showResults() {
    const tools = [
        "VQGAN+Clip (image generation)",
        "Hay Kranen Markov Chain (text generation)",
        "This Person Does Not Exist (image generation)",
        "GPT-2 (text generation)",
        "DALL-E 3 (image generation)",
        "ChatGPT (text generation)",
        "Pexels Stock Images & r/Tinder (real humans!)"
    ]

    const creditsHtml = tools.map(tool => `<li>${tool}</li>`).join('');

    document.querySelector('.swipe-container').innerHTML = `
        <div class="results-card">
            <h1>Test Complete</h1>
            <p class="final-score">You identified <strong>${score}</strong> out of <strong>${gameDeck.length}</strong> correctly.</p>
            
            <div class="credits-section">
                <h3>Credits</h3>
                <p>Here are the tools used for this project:</p>
                <ul>${creditsHtml}</ul>
            </div>

            <button onclick="location.reload()" class="play-again-btn">Play Again</button>
        </div>
    `;
}

// --- 5. EVENT LISTENERS ---

// Left is AI
aiBtn.addEventListener('click', () => handleChoice(false));

// Right is Human
humanBtn.addEventListener('click', () => handleChoice(true));

// Start the game
loadProfile();