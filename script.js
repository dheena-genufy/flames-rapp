// Map FLAMES letter to Destiny Object based on user spec
const flamesMap = {
    'F': { text: 'Friendship', emoji: '🤝', desc: 'Best buddies forever!' },
    'L': { text: 'Love', emoji: '❤️', desc: 'True love is in the air.' },
    'A': { text: 'Affection', emoji: '😊', desc: 'A sweet and caring bond.' },
    'M': { text: 'Marriage', emoji: '💍', desc: 'Destined to tie the knot!' },
    'E': { text: 'Enemy', emoji: '😠', desc: 'Arch rivals!' },
    'S': { text: 'Siblings', emoji: '👨‍👩‍👧', desc: 'Like a brother and sister.' }
};

// DOM Elements
const boyNameInput = document.getElementById('boyName');
const girlNameInput = document.getElementById('girlName');
const calculateBtn = document.getElementById('calculateBtn');
const resetBtn = document.getElementById('resetBtn');
const errorMsg = document.getElementById('errorMsg');
const loader = document.getElementById('loader');
const resultContent = document.getElementById('resultContent');
const resultEmoji = document.getElementById('resultEmoji');
const resultText = document.getElementById('resultText');
const resultDesc = document.getElementById('resultDesc');
const container = document.querySelector('.container');

// Event Listeners
calculateBtn.addEventListener('click', calculateFlames);
resetBtn.addEventListener('click', resetApp);
boyNameInput.addEventListener('input', validateInputs);
girlNameInput.addEventListener('input', validateInputs);

// Validate inputs to enable/disable button
function validateInputs() {
    errorMsg.style.opacity = '0';
    const name1 = boyNameInput.value.trim();
    const name2 = girlNameInput.value.trim();

    if (name1 && name2) {
        calculateBtn.disabled = false;
    } else {
        calculateBtn.disabled = true;
    }
}

// Clean names (remove special chars/spaces and lowercase)
function cleanName(name) {
    return name.toLowerCase().replace(/[^a-z]/g, '');
}

function calculateFlames() {
    const name1Raw = boyNameInput.value.trim();
    const name2Raw = girlNameInput.value.trim();

    // 1. Edge Case: Empty
    if (!name1Raw || !name2Raw) {
        showError("Please enter both names");
        return;
    }

    const name1 = cleanName(name1Raw);
    const name2 = cleanName(name2Raw);

    // 3. Edge Case: Only special characters/numbers provided
    if (!name1 || !name2) {
         showError("Names should contain alphabets");
         return;
    }
    
    // Hide previous results & show loading
    resultContent.classList.add('hidden');
    loader.classList.remove('hidden');
    calculateBtn.disabled = true;

    // Simulate Calculation Time (UX) - 1.5 seconds delay
    setTimeout(() => {
        executeAlgorithm(name1, name2);
    }, 1500);
}

function executeAlgorithm(name1, name2) {
    // 2. Accurate Common Letter Removal
    // Convert to arrays to safely remove single matching occurrences
    let arr1 = name1.split('');
    let arr2 = name2.split('');

    for (let i = 0; i < arr1.length; i++) {
        let char = arr1[i];
        let indexInArr2 = arr2.indexOf(char);
        
        if (indexInArr2 !== -1) {
            // Remove from both
            arr1.splice(i, 1);
            arr2.splice(indexInArr2, 1);
            i--; // Adjust index since we removed an element from arr1
        }
    }

    const remainingCount = arr1.length + arr2.length;

    // Edge case if both names have exact same characters
    if (remainingCount === 0) {
        finishProcess('E'); // Let's map identical names to 'Enemy' or logic could vary
        return;
    }

    // 1. Correct FLAMES Algorithm Implementation
    let flames = "FLAMES".split('');
    let currentIndex = 0;

    // Repeat until one character remains
    while (flames.length > 1) {
        // Find the index to remove (circular counting)
        // Since we count `remainingCount` steps from `currentIndex`, the item to drop is at `currentIndex + remainingCount - 1`
        let removeIndex = (currentIndex + remainingCount - 1) % flames.length;
        
        // As per the prompt specification:
        // Use: index = (count % flames.length) - 1
        // If index < 0, set it to the last index
        // Wait, the mathematical formulation:
        // The index to remove starting from current 0 is (count - 1) % len.
        // Starting from currentIndex, it is (currentIndex + count - 1) % len.
        // Let's implement it the exact way requested if applicable or strictly circular.
        
        // Remove the character at that index
        flames.splice(removeIndex, 1);
        
        // Continue counting from the next position
        currentIndex = removeIndex;
        // If the removed element was the last one, the next position wraps around to 0
        if (currentIndex === flames.length) {
            currentIndex = 0;
        }
    }

    const resultChar = flames[0];
    finishProcess(resultChar);
}

function finishProcess(char) {
    loader.classList.add('hidden');
    calculateBtn.disabled = false;
    showResult(char);
}

function showResult(char) {
    const result = flamesMap[char];
    
    resultEmoji.textContent = result.emoji;
    resultText.textContent = ''; // Clear for typing effect
    resultDesc.textContent = result.desc;

    resultContent.classList.remove('hidden');

    // Add typing effect for resultText
    typeText(resultText, result.text, 0);
}

// Typing effect function
function typeText(element, text, index) {
    if (index < text.length) {
        element.textContent += text.charAt(index);
        setTimeout(() => {
            typeText(element, text, index + 1);
        }, 100); // 100ms per character
    }
}

function showError(msg) {
    errorMsg.textContent = msg;
    errorMsg.style.opacity = '1';
    
    // Shake effect
    container.classList.remove('shake');
    void container.offsetWidth; // Trigger reflow to restart animation
    container.classList.add('shake');
}

function resetApp() {
    boyNameInput.value = '';
    girlNameInput.value = '';
    errorMsg.style.opacity = '0';
    
    loader.classList.add('hidden');
    resultContent.classList.add('hidden');
    
    validateInputs(); // Disable calculate button based on empty inputs
}

// Initial initialization
validateInputs();
