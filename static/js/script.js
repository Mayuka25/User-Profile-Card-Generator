
const form = document.getElementById("profileForm");
const profileCard = document.getElementById("profileCard");
const emptyState = document.getElementById("emptyState");
const cardActions = document.getElementById("cardActions");
const generateBtn = document.getElementById("generateBtn");
const toast = document.getElementById("toast");

const imageInput = document.getElementById("profileImage");
const uploadedPreview = document.getElementById("uploadedPreview");
const imagePreviewBox = document.getElementById("imagePreviewBox");

let currentProfile = null;
let selectedImage = "";

// Toast notification
function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

// Character counter
document.getElementById("bio").addEventListener("input", function () {
    document.getElementById("charCount").textContent = this.value.length;
});

// Image upload and preview
imageInput.addEventListener("change", function () {
    const file = this.files[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
        showToast("Only JPG, PNG and WEBP images are allowed.");
        this.value = "";
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        showToast("Image must be smaller than 5 MB.");
        this.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function (event) {
        selectedImage = event.target.result;
        uploadedPreview.src = selectedImage;
        imagePreviewBox.hidden = false;
        showToast("Image uploaded successfully!");
    };

    reader.onerror = function () {
        showToast("Unable to read the selected image.");
    };

    reader.readAsDataURL(file);
});

// Remove uploaded image
document.getElementById("removeImage").addEventListener("click", function () {
    selectedImage = "";
    imageInput.value = "";
    uploadedPreview.src = "";
    imagePreviewBox.hidden = true;
    showToast("Image removed.");
});

// Fallback for broken images
document.getElementById("cardImage").addEventListener("error", function () {
    this.src = "https://ui-avatars.com/api/?name=User&background=7c3aed&color=fff";
});

// Generate profile using Flask POST request
form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const profileData = {
        name: document.getElementById("name").value.trim(),
        profession: document.getElementById("profession").value.trim(),
        location: document.getElementById("location").value.trim(),
        bio: document.getElementById("bio").value.trim(),
        skills: document.getElementById("skills").value.trim(),
        theme: document.querySelector('input[name="theme"]:checked').value,
        image_data: selectedImage
    };

    if (!profileData.name || !profileData.profession || !profileData.bio) {
        showToast("Please complete all required fields.");
        return;
    }

    generateBtn.disabled = true;
    generateBtn.innerHTML = "Generating...";

    try {
        const response = await fetch("/generate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(profileData)
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || "Unable to generate profile.");
        }

        currentProfile = result.profile;
        displayProfile(currentProfile);

        showToast("Profile card generated successfully!");

    } catch (error) {
        showToast(error.message || "Something went wrong.");
    } finally {
        generateBtn.disabled = false;
        generateBtn.innerHTML = 'Generate Profile Card <span>→</span>';
    }
});

// Render profile card
function displayProfile(profile) {
    document.getElementById("cardName").textContent = profile.name;
    document.getElementById("cardProfession").textContent = profile.profession;

    document.getElementById("cardLocation").textContent =
        profile.location === "Location not specified"
            ? "📍 Location not specified"
            : "📍 " + profile.location;

    document.getElementById("cardBio").textContent = profile.bio;

    const cardImage = document.getElementById("cardImage");
    cardImage.src = profile.image_url;
    cardImage.alt = profile.name + "'s profile picture";

    const skillsContainer = document.getElementById("cardSkills");
    skillsContainer.innerHTML = "";

    profile.skills.forEach(skill => {
        const tag = document.createElement("span");
        tag.className = "skill-tag";
        tag.textContent = skill;
        skillsContainer.appendChild(tag);
    });

    profileCard.className = "profile-card theme-" + profile.theme;

    emptyState.hidden = true;
    profileCard.hidden = false;
    cardActions.hidden = false;
}

// Download card as PNG
document.getElementById("downloadBtn").addEventListener("click", async function () {
    if (!currentProfile) return;

    const button = this;
    button.disabled = true;
    button.textContent = "Preparing...";

    try {
        await document.fonts.ready;

        const canvas = await html2canvas(profileCard, {
            scale: 2,
            backgroundColor: null,
            useCORS: true
        });

        const link = document.createElement("a");

        link.download =
            currentProfile.name.replace(/\s+/g, "_") + "_Profile.png";

        link.href = canvas.toDataURL("image/png");
        link.click();

        showToast("Profile card downloaded!");

    } catch (error) {
        showToast("Download failed. Please try again.");
    } finally {
        button.disabled = false;
        button.textContent = "↓ Download PNG";
    }
});

// Copy profile information
document.getElementById("copyBtn").addEventListener("click", async function () {
    if (!currentProfile) return;

    const details = `
Name: ${currentProfile.name}
Profession: ${currentProfile.profession}
Location: ${currentProfile.location}
Bio: ${currentProfile.bio}
Skills: ${currentProfile.skills.join(", ")}
    `.trim();

    try {
        await navigator.clipboard.writeText(details);
        showToast("Profile details copied!");
    } catch (error) {
        showToast("Unable to copy details.");
    }
});

// Reset everything
form.addEventListener("reset", function () {
    setTimeout(() => {
        currentProfile = null;
        selectedImage = "";

        imageInput.value = "";
        uploadedPreview.src = "";
        imagePreviewBox.hidden = true;

        document.getElementById("charCount").textContent = "0";

        profileCard.hidden = true;
        cardActions.hidden = true;
        emptyState.hidden = false;

        showToast("Form cleared successfully!");
    }, 0);
});
