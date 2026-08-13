const topic = document.getElementById("topic");
const audience = document.getElementById("audience");
const tone = document.getElementById("tone");
const style = document.getElementById("style");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const againBtn = document.getElementById("againBtn");

const result = document.getElementById("result");
const characterCount = document.getElementById("characterCount");

function updateCharacterCount(text) {
    characterCount.textContent = `${text.length} / 280`;
}

async function generateTweet() {

    if (
        topic.value.trim() === "" ||
        audience.value.trim() === "" ||
        tone.value === "" ||
        style.value === ""
    ) {
        alert("Please complete all fields.");
        return;
    }

    generateBtn.disabled = true;
    generateBtn.innerHTML = "Generating... <span>✦</span>";

    result.innerHTML = '<span class="placeholder">Writing something worth posting...</span>';

    copyBtn.style.display = "none";
    againBtn.style.display = "none";

    updateCharacterCount(0);

    try {

        const response = await fetch("/generate", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                topic: topic.value,
                audience: audience.value,
                tone: tone.value,
                style: style.value

            })

        });

        const data = await response.json();

        if (!response.ok || !data.success) {

            throw new Error(
                data.message || "Failed to generate tweet."
            );

        }

        result.textContent = data.tweet;

        updateCharacterCount(data.tweet.length);

        copyBtn.style.display = "block";
        againBtn.style.display = "block";

    } catch (error) {

        console.error(error);

        result.innerHTML =
            '<span class="placeholder">Something went wrong. Please try again.</span>';

        alert(error.message);

    } finally {

        generateBtn.disabled = false;
        generateBtn.innerHTML = 'Generate Tweet <span>→</span>';

    }
}

generateBtn.addEventListener("click", generateTweet);

againBtn.addEventListener("click", generateTweet);

copyBtn.addEventListener("click", async () => {

    const text = result.innerText.trim(); 
    

    if (!text) {
        return;
    }

    try {

        await navigator.clipboard.writeText(text);

        copyBtn.textContent = "Copied ✓";

        setTimeout(() => {
            copyBtn.textContent = "Copy";
        }, 1800);

    } catch (error) {

        alert("Unable to copy the tweet.");

    }

});