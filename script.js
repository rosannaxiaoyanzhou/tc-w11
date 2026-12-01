let cats = ['tabby',
    'lulu',
    'kitty',
    'minnow'
];

let output = document.getElementById('output');
let catIndex = 0;
output.textContent = cats[catIndex];

function nextCat() {
    catIndex++;
    if (catIndex >= cats.length) {
        catIndex = 0;
    }
    output.textContent = cats[catIndex];
}

function previousCat() {
    catIndex--;
    if (catIndex < 0) {
        catIndex = cats.length - 1;
    }
    output.textContent = cats[catIndex];
}
