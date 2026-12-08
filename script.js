
function unlock() {
    const key = document.getElementById("key").value.trim();

    const message = document.getElementById("message");
    const detail = document.getElementById("detail");

    if (key === "") {
        message.innerText = "Please Enter Key!";
        detail.innerText = "Enter demo text to continue.";
        return;
    }

    message.innerText = "Demo Successful!";
    detail.innerText = "Preview unlocked. No real access granted.";
}

async function pasteKey() {
    try {
        const text = await navigator.clipboard.readText();

        document.getElementById("key").value = text;

        detail.innerText = "Text pasted successfully!";
    } catch (error) {
        detail.innerText = "Please paste manually.";
    }
}
