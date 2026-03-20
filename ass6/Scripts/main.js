
const steps = document.querySelectorAll(".formStep");
const nextBtn = document.querySelectorAll(".nextBtn");
const prevBtns = document.querySelectorAll(".prevBtn");
const leftSteps = document.querySelectorAll(".leftBar .step");

let currentStep = 0;

function showStep(index) {
    steps.forEach(step => step.classList.remove("active"));
    steps[index].classList.add("active");

    leftSteps.forEach(step => step.classList.remove("active"));
    leftSteps[index].classList.add("active");

    handleButtons();
}

function handleButtons() {
    const allPrev = document.querySelectorAll(".prevBtn");
    const allNext = document.querySelectorAll(".nextBtn");
    const submitBtn = document.querySelector(".subBtn");

    allPrev.forEach(btn => btn.style.display = "none");
    allNext.forEach(btn => btn.style.display = "none");
    submitBtn.style.display = "none";

    if (currentStep === 0) {
        allNext[currentStep].style.display = "block";
    }
    else if (currentStep === steps.length - 1) {
        submitBtn.style.display = "block";
    }
    else {
        allPrev[currentStep].style.display = "block";
        allNext[currentStep].style.display = "block";
    }
}


function validateStep(stepIndex) {
    let valid = true;

    const inputs = steps[stepIndex].querySelectorAll("input, select, textarea");

    inputs.forEach(input => {
        removeError(input);

        if (!input.value.trim()) {
            showError(input, "This field is required");
            valid = false;
        }
    });

    return valid;
}

function showError(input, message) {
    const error = document.createElement("small");
    error.className = "errorMsg";
    error.innerText = message;
    input.parentElement.appendChild(error);
}

function removeError(input) {
    const old = input.parentElement.querySelector(".errorMsg");
    if (old) old.remove();
}

nextBtn.forEach(btn => {
    btn.addEventListener("click", () => {

        if (!validateStep(currentStep)) return;

        currentStep++;

        if (currentStep === steps.length - 1) {
            fillPreview();
        }

        showStep(currentStep);
    });
});


prevBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        currentStep--;
        showStep(currentStep);
    });
});

function fillPreview() {
    const inputs = document.querySelectorAll("input");
    const selects = document.querySelectorAll("select");

    document.getElementById("previewName").innerText = inputs[0].value;
    document.getElementById("previewEmail").innerText = inputs[1].value;
    document.getElementById("previewPhone").innerText = inputs[2].value;
    document.getElementById("previewDOB").innerText = inputs[3].value;
    document.getElementById("previewGender").innerText = selects[0].value;
    const file = document.getElementById("imgInput").files[0];
    if (file) {
        document.getElementById("previewImg").src = URL.createObjectURL(file);
    }

    document.getElementById("previewCollege").innerText = inputs[4].value;
    document.getElementById("previewDegree").innerText = inputs[5].value;
    document.getElementById("previewField").innerText = inputs[6].value;
    document.getElementById("previewEduStart").innerText = inputs[7].value;
    document.getElementById("previewEduEnd").innerText = inputs[8].value;
    document.getElementById("previewPercentage").innerText = inputs[9].value;

    document.getElementById("previewCompany").innerText = inputs[10].value;
    document.getElementById("previewRole").innerText = inputs[11].value;
    document.getElementById("previewExpStart").innerText = inputs[12].value;
    document.getElementById("previewExpEnd").innerText = inputs[13].value;

    document.getElementById("previewSkills").innerText =
        document.getElementById("skills").value;

    document.getElementById("previewDesc").innerText =
        document.querySelector("textarea").value;
}


document.querySelector(".subBtn").addEventListener("click", () => {

    if (!validateStep(currentStep)) return;


    const data = { name: document.querySelector("input").value };
    localStorage.setItem("resumeData", JSON.stringify(data));


    localStorage.removeItem("resumeData");

    document.querySelector(".formBox").style.display = "none";

    const preview = document.querySelector(".resumePreview");
    preview.classList.add("fullscreenResume");

    document.body.appendChild(preview);
});

showStep(currentStep);
