// ==========================================
// LOGIN
// ==========================================

const loginForm =
    document.getElementById(
        "loginForm"
    );


if (loginForm) {

    loginForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const email =
                document
                    .getElementById("email")
                    .value
                    .trim();


            const password =
                document
                    .getElementById("password")
                    .value
                    .trim();


            const savedEmail =
                localStorage.getItem(
                    "userEmail"
                );


            const savedPassword =
                localStorage.getItem(
                    "userPassword"
                );


            if (!email || !password) {

                alert(
                    "Please enter your email and password."
                );

                return;
            }


            if (
                email !== savedEmail ||
                password !== savedPassword
            ) {

                alert(
                    "Invalid email or password."
                );

                return;
            }


            localStorage.setItem(
                "loggedIn",
                "true"
            );


            alert(
                "Login successful!"
            );


            window.location.href =
                "dashboard.html";
        }
    );
}

// ==========================================
// SIGNUP
// ==========================================

const signupForm =
    document.getElementById("signupForm");

if (signupForm) {

    signupForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            // ==================================
            // GET VALUES
            // ==================================

            const name =
                document
                    .getElementById("signupName")
                    .value
                    .trim();

            const email =
                document
                    .getElementById("signupEmail")
                    .value
                    .trim()
                    .toLowerCase();

            const password =
                document
                    .getElementById("signupPassword")
                    .value;

            const confirmPassword =
                document
                    .getElementById("confirmPassword")
                    .value;


            // ==================================
            // REQUIRED FIELDS
            // ==================================

            if (
                !name ||
                !email ||
                !password ||
                !confirmPassword
            ) {

                alert(
                    "Please fill in all required fields."
                );

                return;
            }


            // ==================================
            // PASSWORD VALIDATION
            // ==================================

            const passwordIsValid =
                password.length >= 8 &&
                password.length <= 64 &&
                /[A-Z]/.test(password) &&
                /[a-z]/.test(password) &&
                /[0-9]/.test(password) &&
                /[^A-Za-z0-9\s]/.test(password) &&
                !/\s/.test(password);


            if (!passwordIsValid) {

                alert(
                    "Password must be 8–64 characters and contain an uppercase letter, lowercase letter, number, special character, and no spaces."
                );

                return;
            }


            // ==================================
            // CONFIRM PASSWORD
            // ==================================

            if (
                password !== confirmPassword
            ) {

                alert(
                    "Passwords do not match!"
                );

                return;
            }


            // ==================================
            // GET EXISTING ACCOUNTS
            // ==================================

            let accounts = [];

            try {

                accounts =
                    JSON.parse(
                        localStorage.getItem(
                            "accounts"
                        ) || "[]"
                    );

            } catch (error) {

                accounts = [];
            }


            if (!Array.isArray(accounts)) {

                accounts = [];

            }


            // ==================================
            // CHECK DUPLICATE EMAIL
            // ==================================

            const existingAccount =
                accounts.find(
                    function(account) {

                        return (
                            account &&
                            account.email &&
                            account.email
                                .trim()
                                .toLowerCase() ===
                            email
                        );

                    }
                );


            if (existingAccount) {

                alert(
                    "An account with this email already exists. Please use another email or login with this account."
                );

                return;
            }


            // ==================================
            // CREATE ACCOUNT
            // ==================================

            const newAccount = {

                name: name,

                email: email,

                password: password

            };


            accounts.push(
                newAccount
            );


            // ==================================
            // SAVE ACCOUNTS
            // ==================================

            localStorage.setItem(
                "accounts",
                JSON.stringify(accounts)
            );


            // ==================================
            // SAVE CURRENT USER INFORMATION
            // ==================================

            localStorage.setItem(
                "userName",
                name
            );

            localStorage.setItem(
                "userEmail",
                email
            );

            localStorage.setItem(
                "userPassword",
                password
            );


            // ==================================
            // DO NOT AUTO LOGIN
            // ==================================

            localStorage.removeItem(
                "loggedIn"
            );


            // ==================================
            // SUCCESS
            // ==================================

            alert(
                "Account created successfully! Please login."
            );


            // ==================================
            // GO TO LOGIN
            // ==================================

            window.location.href =
                "login.html";
        }
    );
}
// ==========================================
// LOGIN CHECK
// ==========================================

function checkLogin() {

    const loggedIn =
        localStorage.getItem(
            "loggedIn"
        );


    if (loggedIn !== "true") {

        window.location.href =
            "login.html";

        return false;
    }


    return true;
}


// ==========================================
// LOGOUT
// ==========================================

function logout() {

    localStorage.removeItem(
        "loggedIn"
    );


    window.location.href =
        "login.html";
}
// ==========================================
// DASHBOARD GREETING
// ==========================================

function dashboardGreeting() {

    const greetingElement =
        document.getElementById(
            "dashboardGreeting"
        );


    if (!greetingElement) {
        return;
    }


    const userName =
        localStorage.getItem(
            "userName"
        ) || "User";


    greetingElement.innerText =
        `Hello, ${userName}!`;
}


// ==========================================
// DASHBOARD HEALTH STATUS
// ==========================================

function dashboardHealthStatus() {

    const statusElement =
        document.getElementById(
            "dashboardHealthStatus"
        );


    if (!statusElement) {
        return;
    }


    const history =
        JSON.parse(
            localStorage.getItem(
                "assessmentHistory"
            ) || "[]"
        );


    if (!history.length) {

        statusElement.innerText =
            "No assessment yet.";

        return;
    }


    const latest =
        history[
            history.length - 1
        ];


    const analysis =
        latest.aiAnalysis || "";


    const match =
        analysis.match(
            /RISK LEVEL:\s*\*{0,2}\s*(LOW|MODERATE|HIGH)/i
        );


    const risk =
        match
            ? match[1].toUpperCase()
            : "LOW";


    statusElement.innerText =
        risk;
}


// ==========================================
// DASHBOARD
// ==========================================

function loadDashboard() {

    if (!checkLogin()) {
        return;
    }


    dashboardGreeting();
    dashboardHealthStatus();


    const history =
        JSON.parse(
            localStorage.getItem(
                "assessmentHistory"
            ) || "[]"
        );


    const totalElement =
        document.getElementById(
            "totalAssessments"
        );


    if (totalElement) {

        totalElement.innerText =
            history.length;
    }


    const latest =
        history.length
            ? history[
                history.length - 1
            ]
            : null;


    const latestElement =
        document.getElementById(
            "latestAssessment"
        );


    if (latestElement) {

        if (!latest) {

            latestElement.innerText =
                "No assessments yet.";

        } else {

            latestElement.innerText =
                latest.date ||
                latest.timestamp ||
                "Recent assessment";
        }
    }
}


// ==========================================
// DASHBOARD NOTIFICATION
// ==========================================

function showDashboardNotification() {

    const popup =
        document.getElementById(
            "notificationPopup"
        );


    if (!popup) {
        return;
    }


    popup.classList.toggle(
        "show"
    );
}


// ==========================================
// PROFILE AVATAR
// ==========================================

function openProfile() {

    window.location.href =
        "profile.html";
}


// ==========================================
// EMERGENCY CONTACTS
// ==========================================

function openEmergencyContacts() {

    const popup =
        document.getElementById(
            "emergencyContactsPopup"
        );


    if (popup) {

        popup.style.display =
            "flex";

        return;
    }


    alert(
        "Emergency Contacts\n\nIndia Emergency: 112\nAmbulance: 108"
    );
}


function closeEmergencyContacts() {

    const popup =
        document.getElementById(
            "emergencyContactsPopup"
        );


    if (popup) {

        popup.style.display =
            "none";
    }
}


// ==========================================
// ASSESSMENT
// ==========================================

function saveAssessmentData() {

    const symptoms =
        document.getElementById("symptoms")?.value.trim() || "";

    const age =
        document.getElementById("age")?.value || "";

    const gender =
        document.getElementById("gender")?.value || "";

    const duration =
        document.getElementById("duration")?.value || "";

    // Supports both select and radio-button severity
    const severityElement =
        document.querySelector('input[name="severity"]:checked');

    const severity =
        severityElement
            ? severityElement.value
            : (
                document.getElementById("severity")?.value || ""
            );


    if (!symptoms) {
        alert("Please enter your symptoms.");
        return false;
    }

    if (!age) {
        alert("Please enter your age.");
        return false;
    }

    if (!gender) {
        alert("Please select your gender.");
        return false;
    }

    if (!duration) {
        alert("Please select the duration of your symptoms.");
        return false;
    }

    if (!severity) {
        alert("Please select the severity of your symptoms.");
        return false;
    }


    // ==========================================
    // SAVE ALL REQUIRED VALUES
    // ==========================================

    localStorage.setItem("userSymptoms", symptoms);

    localStorage.setItem("userAge", age);
    localStorage.setItem("assessmentAge", age);

    localStorage.setItem("userGender", gender);
    localStorage.setItem("assessmentGender", gender);

    // DURATION
    localStorage.setItem("userDuration", duration);
    localStorage.setItem("assessmentDuration", duration);
    localStorage.setItem("symptomDuration", duration);
    localStorage.setItem("duration", duration);
    localStorage.setItem("durationDisplay", duration);

    // SEVERITY
    localStorage.setItem("userSeverity", severity);
    localStorage.setItem("assessmentSeverity", severity);
    localStorage.setItem("symptomSeverity", severity);
    localStorage.setItem("severity", severity);
    localStorage.setItem("severityDisplay", severity);


    console.log("ASSESSMENT SAVED:");
    console.log("Duration:", duration);
    console.log("Severity:", severity);


    window.location.href = "questions.html";

    return true;
}


// ==========================================
// VOICE INPUT
// ==========================================

function setupVoiceInput() {

    const voiceBtn =
        document.getElementById(
            "voiceBtn"
        );


    const symptomsInput =
        document.getElementById(
            "symptoms"
        );


    if (
        !voiceBtn ||
        !symptomsInput
    ) {
        return;
    }


    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;


    if (!SpeechRecognition) {

        voiceBtn.style.display =
            "none";

        return;
    }


    const recognition =
        new SpeechRecognition();


    recognition.lang =
        "en-US";


    recognition.interimResults =
        false;


    recognition.continuous =
        false;


    recognition.onstart =
        function() {

            voiceBtn.innerText =
                "🎙️ Listening...";
        };


    recognition.onresult =
        function(event) {

            const transcript =
                event.results[0][0]
                    .transcript;


            if (
                symptomsInput.value.trim()
            ) {

                symptomsInput.value +=
                    " " + transcript;

            } else {

                symptomsInput.value =
                    transcript;
            }
        };


    recognition.onerror =
        function() {

            voiceBtn.innerText =
                "🎤 Speak Symptoms";
        };


    recognition.onend =
        function() {

            voiceBtn.innerText =
                "🎤 Speak Symptoms";
        };


    voiceBtn.addEventListener(
        "click",
        function() {

            recognition.start();
        }
    );
}


document.addEventListener(
    "DOMContentLoaded",
    setupVoiceInput
);


// ==========================================
// SAVE FOLLOW-UP DATA
// ==========================================

async function saveFollowUpData() {

    const durationElement =
        document.getElementById(
            "duration"
        );


    const severityElement =
        document.getElementById(
            "severity"
        );


    const feverElement =
        document.getElementById(
            "fever"
        );


    const symptomChangeElement =
        document.getElementById(
            "symptomChange"
        );


    const otherSymptomsElement =
        document.getElementById(
            "otherSymptoms"
        );


    const medicineTakenElement =
        document.getElementById(
            "medicineTaken"
        );


    const duration =
        durationElement
            ? durationElement.value
            : "";


    const severity =
        severityElement
            ? severityElement.value
            : "";


    const fever =
        feverElement
            ? feverElement.value
            : "";


    const symptomChange =
        symptomChangeElement
            ? symptomChangeElement.value
            : "";


    const otherSymptoms =
        otherSymptomsElement
            ? otherSymptomsElement.value.trim()
            : "";


    const medicineTaken =
        medicineTakenElement
            ? medicineTakenElement.value
            : "";


    localStorage.setItem(
        "userDuration",
        duration
    );


    localStorage.setItem(
        "userSeverity",
        severity
    );


    localStorage.setItem(
        "fever",
        fever
    );


    localStorage.setItem(
        "symptomChange",
        symptomChange
    );


    localStorage.setItem(
        "otherSymptoms",
        otherSymptoms
    );


    localStorage.setItem(
        "medicineTaken",
        medicineTaken
    );


    const existingDuration =
        localStorage.getItem(
            "symptomDuration"
        ) || "";


    const existingSeverity =
        localStorage.getItem(
            "symptomSeverity"
        ) || "";


    localStorage.setItem(
        "duration",
        existingDuration
    );


    localStorage.setItem(
        "severity",
        existingSeverity
    );


    const button =
        document.querySelector(
            'button[onclick="saveFollowUpData();"]'
        );


    if (button) {

        button.disabled = true;

        button.innerText =
            "🤖 AI is analyzing your symptoms...";
    }


    const analysisSuccessful =
        await analyzeHealthWithAI();


    if (!analysisSuccessful) {

        if (button) {

            button.disabled = false;

            button.innerText =
                "Continue to AI Analysis →";
        }

        return;
    }


    window.location.href =
        "result.html";
}


// ==========================================
// SAVE QUESTIONS
// ==========================================

function saveQuestionsAndGo() {

    return saveFollowUpData();
}


// ==========================================
// AI HEALTH ANALYSIS
// ==========================================

async function analyzeHealthWithAI() {

    const symptoms =
        localStorage.getItem(
            "userSymptoms"
        ) || "";


    const age =
        localStorage.getItem(
            "userAge"
        ) || "";


    const gender =
        localStorage.getItem(
            "userGender"
        ) || "";


    const duration =
        localStorage.getItem(
            "userDuration"
        ) || "";


    const severity =
        localStorage.getItem(
            "userSeverity"
        ) || "";


    const fever =
        localStorage.getItem(
            "fever"
        ) || "";


    const symptomChange =
        localStorage.getItem(
            "symptomChange"
        ) || "";


    const otherSymptoms =
        localStorage.getItem(
            "otherSymptoms"
        ) || "";


    const medicineTaken =
        localStorage.getItem(
            "medicineTaken"
        ) || "";


    if (!symptoms.trim()) {

        alert(
            "Please enter your symptoms before AI analysis."
        );

        return false;
    }


    try {

        const response =
            await fetch(
                "https://ai-health-assistant-1-3af3.onrender.com/api/analyze",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({

                        symptoms:
                            symptoms,

                        age:
                            age,

                        gender:
                            gender,

                        duration:
                            duration,

                        severity:
                            severity,

                        fever:
                            fever,

                        symptomChange:
                            symptomChange,

                        otherSymptoms:
                            otherSymptoms,

                        medicineTaken:
                            medicineTaken,

                        language:
                            "english"
                    })
                }
            );


        if (!response.ok) {

            throw new Error(
                "Server returned an error."
            );
        }


        const data =
            await response.json();


        if (
            !data ||
            !data.success ||
            !data.analysis
        ) {

            throw new Error(
                "AI did not return a valid analysis."
            );
        }


        localStorage.setItem(
            "aiAnalysis",
            data.analysis
        );


        return true;

    } catch (error) {

        console.error(
            "AI Analysis Error:",
            error
        );


        alert(
            "Unable to connect to the AI Health Assistant. Please make sure the Flask backend is running."
        );


        return false;
    }
}
// ==========================================
// FOLLOW-UP QUESTIONS
// ==========================================

async function saveFollowUpData() {

    // ==========================================
    // GET FOLLOW-UP ANSWERS
    // ==========================================

    const feverElement =
        document.querySelector(
            'input[name="fever"]:checked'
        );

    const symptomChangeElement =
        document.getElementById(
            "symptomChange"
        );

    const otherSymptomsElement =
        document.getElementById(
            "otherSymptoms"
        );

    const medicineTakenElement =
        document.getElementById(
            "medicineTaken"
        );


    const fever =
        feverElement
            ? feverElement.value
            : "";

    const symptomChange =
        symptomChangeElement
            ? symptomChangeElement.value
            : "";

    const otherSymptoms =
        otherSymptomsElement
            ? otherSymptomsElement.value.trim()
            : "";

    const medicineTaken =
        medicineTakenElement
            ? medicineTakenElement.value
            : "";


    // ==========================================
    // GET ORIGINAL ASSESSMENT DATA
    // ==========================================

    const symptoms =
        localStorage.getItem(
            "userSymptoms"
        ) || "";

    const age =
        localStorage.getItem(
            "userAge"
        ) ||
        localStorage.getItem(
            "assessmentAge"
        ) ||
        "";

    const gender =
        localStorage.getItem(
            "userGender"
        ) ||
        localStorage.getItem(
            "assessmentGender"
        ) ||
        "";

    const duration =
        localStorage.getItem(
            "userDuration"
        ) ||
        localStorage.getItem(
            "assessmentDuration"
        ) ||
        localStorage.getItem(
            "symptomDuration"
        ) ||
        "";

    const severity =
        localStorage.getItem(
            "userSeverity"
        ) ||
        localStorage.getItem(
            "assessmentSeverity"
        ) ||
        localStorage.getItem(
            "symptomSeverity"
        ) ||
        "";


    // ==========================================
    // SAVE FOLLOW-UP DATA
    // ==========================================

    localStorage.setItem(
        "fever",
        fever
    );

    localStorage.setItem(
        "symptomChange",
        symptomChange
    );

    localStorage.setItem(
        "otherSymptoms",
        otherSymptoms
    );

    localStorage.setItem(
        "medicineTaken",
        medicineTaken
    );


    // Keep these available for result/report pages

    localStorage.setItem(
        "userDuration",
        duration
    );

    localStorage.setItem(
        "userSeverity",
        severity
    );


    // ==========================================
    // VALIDATE MAIN SYMPTOMS
    // ==========================================

    if (!symptoms.trim()) {

        alert(
            "Please enter your symptoms before continuing."
        );

        return;
    }


    // ==========================================
    // AI ANALYSIS
    // ALL INFORMATION IS SENT TO GEMINI
    // ==========================================

    const button =
        document.querySelector(
            'button[onclick="saveFollowUpData();"]'
        );

    if (button) {

        button.disabled = true;

        button.innerText =
            "🤖 AI is analyzing your symptoms...";
    }


    const analysisSuccessful =
        await analyzeHealthWithAI();


    // ==========================================
    // AI FAILED
    // ==========================================

    if (!analysisSuccessful) {

        if (button) {

            button.disabled = false;

            button.innerText =
                "Continue to AI Analysis →";
        }

        return;
    }


    // ==========================================
    // AI SUCCESS
    // ==========================================

    window.location.href =
        "result.html";
}


// ==========================================
// ASSESSMENT SUBMISSION
// ==========================================

async function submitAssessment() {

    const symptomsElement =
        document.getElementById(
            "symptoms"
        );

    const ageElement =
        document.getElementById(
            "age"
        );

    const genderElement =
        document.getElementById(
            "gender"
        );

    const durationElement =
        document.getElementById(
            "duration"
        );

    const severityElement =
        document.getElementById(
            "severity"
        );


    const symptoms =
        symptomsElement
            ? symptomsElement.value.trim()
            : "";

    const age =
        ageElement
            ? ageElement.value
            : "";

    const gender =
        genderElement
            ? genderElement.value
            : "";

    const duration =
        durationElement
            ? durationElement.value
            : "";

    const severity =
        severityElement
            ? severityElement.value
            : "";


    // ==========================================
    // VALIDATE
    // ==========================================

    if (!symptoms) {

        alert(
            "Please enter your symptoms."
        );

        return;
    }


    // ==========================================
    // SAVE INITIAL ASSESSMENT DATA
    // ==========================================

    localStorage.setItem(
        "userSymptoms",
        symptoms
    );

    localStorage.setItem(
        "userAge",
        age
    );

    localStorage.setItem(
        "userGender",
        gender
    );

    localStorage.setItem(
        "userDuration",
        duration
    );

    localStorage.setItem(
        "userSeverity",
        severity
    );


    // Keep the alternative keys used
    // by the rest of the application.

    localStorage.setItem(
        "assessmentAge",
        age
    );

    localStorage.setItem(
        "assessmentGender",
        gender
    );

    localStorage.setItem(
        "assessmentDuration",
        duration
    );

    localStorage.setItem(
        "assessmentSeverity",
        severity
    );


    // ==========================================
    // DO NOT CALL GEMINI HERE
    // ==========================================
    //
    // The user still needs to answer:
    //
    // Fever
    // Symptom change
    // Other symptoms
    // Medicine taken
    //
    // Gemini will be called AFTER those
    // answers are submitted.


    window.location.href =
        "questions.html";
}


function saveQuestionsAndGo() {

    return saveFollowUpData();
}


// ==========================================
// 🤖 AI HEALTH ANALYSIS
// ==========================================

async function analyzeHealthWithAI() {

    // ==========================================
    // INITIAL ASSESSMENT DATA
    // ==========================================

    const symptoms =
        localStorage.getItem(
            "userSymptoms"
        ) || "";

    const age =
        localStorage.getItem(
            "userAge"
        ) ||
        localStorage.getItem(
            "assessmentAge"
        ) ||
        "";

    const gender =
        localStorage.getItem(
            "userGender"
        ) ||
        localStorage.getItem(
            "assessmentGender"
        ) ||
        "";

    const duration =
        localStorage.getItem(
            "userDuration"
        ) ||
        localStorage.getItem(
            "assessmentDuration"
        ) ||
        localStorage.getItem(
            "symptomDuration"
        ) ||
        "";

    const severity =
        localStorage.getItem(
            "userSeverity"
        ) ||
        localStorage.getItem(
            "assessmentSeverity"
        ) ||
        localStorage.getItem(
            "symptomSeverity"
        ) ||
        "";


    // ==========================================
    // FOLLOW-UP DATA
    // ==========================================

    const fever =
        localStorage.getItem(
            "fever"
        ) || "";

    const symptomChange =
        localStorage.getItem(
            "symptomChange"
        ) || "";

    const otherSymptoms =
        localStorage.getItem(
            "otherSymptoms"
        ) || "";

    const medicineTaken =
        localStorage.getItem(
            "medicineTaken"
        ) || "";


    // ==========================================
    // CHECK MAIN SYMPTOMS
    // ==========================================

    if (!symptoms.trim()) {

        alert(
            "Please enter your symptoms before AI analysis."
        );

        return false;
    }


    // ==========================================
    // COMPLETE DATA SENT TO BACKEND
    // ==========================================

    const payload = {

        symptoms: symptoms,

        age: age,

        gender: gender,

        duration: duration,

        severity: severity,

        fever: fever,

        symptomChange: symptomChange,

        otherSymptoms: otherSymptoms,

        medicineTaken: medicineTaken,

        language: "english"
    };


    // Useful for checking exactly what
    // Gemini is receiving.

    console.log(
        "AI HEALTH ANALYSIS PAYLOAD:",
        payload
    );


    // ==========================================
    // SEND TO FLASK / GEMINI
    // ==========================================

    try {

        const response =
            await fetch(
                "https://ai-health-assistant-1-3af3.onrender.com/api/analyze",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify(
                            payload
                        )
                }
            );


        if (!response.ok) {

            throw new Error(
                "Server returned an error."
            );
        }


        const data =
            await response.json();


        // ==========================================
        // CHECK AI RESPONSE
        // ==========================================

        if (
            !data ||
            !data.success ||
            !data.analysis
        ) {

            throw new Error(
                "AI did not return a valid analysis."
            );
        }


        // ==========================================
        // SAVE COMPLETE GEMINI RESPONSE
        // ==========================================

        localStorage.setItem(
            "aiAnalysis",
            data.analysis
        );


        console.log(
            "AI ANALYSIS RECEIVED:",
            data.analysis
        );


        return true;


    } catch (error) {

        console.error(
            "AI Analysis Error:",
            error
        );


        alert(
            "Unable to connect to the AI Health Assistant. Please make sure the Flask backend is running."
        );


        return false;
    }
}


// ==========================================
// 🔍 RESULT PAGE
// ==========================================

function generateResult() {

    const analysis =
        localStorage.getItem(
            "aiAnalysis"
        ) || "";


    if (!analysis) {

        const loadingElement =
            document.getElementById(
                "aiAnalysisText"
            );

        if (loadingElement) {

            loadingElement.innerText =
                "No AI analysis is available yet.";
        }

        return;
    }


    // --------------------------------------
    // POSSIBLE HEALTH PATTERN
    // --------------------------------------

    const conditionMatch =
        analysis.match(
            /POSSIBLE HEALTH PATTERN:\s*\*{0,2}\s*([\s\S]*?)(?=\n\s*WHY IT MAY MATCH:|$)/i
        );


    const condition =
        conditionMatch
            ? conditionMatch[1].trim()
            : "Not enough information";


    // --------------------------------------
    // WHY IT MAY MATCH
    // --------------------------------------

    const reasonMatch =
        analysis.match(
            /WHY IT MAY MATCH:\s*\*{0,2}\s*([\s\S]*?)(?=\n\s*RISK LEVEL:|$)/i
        );


    const reasons =
        reasonMatch
            ? reasonMatch[1].trim()
            : "No explanation available.";


    // --------------------------------------
    // RISK LEVEL
    // --------------------------------------

    const riskMatch =
        analysis.match(
            /RISK LEVEL:\s*\*{0,2}\s*(LOW|MODERATE|HIGH)/i
        );


    const risk =
        riskMatch
            ? riskMatch[1].toUpperCase()
            : "LOW";


    // --------------------------------------
    // RECOMMENDATIONS
    // --------------------------------------

    const recommendationMatch =
        analysis.match(
            /RECOMMENDATIONS:\s*\*{0,2}\s*([\s\S]*?)(?=\n\s*WHEN TO CONSULT A DOCTOR:|$)/i
        );


    const recommendations =
        recommendationMatch
            ? recommendationMatch[1].trim()
            : "No recommendations available.";


    // --------------------------------------
    // UPDATE RESULT PAGE
    // --------------------------------------

    const conditionElement =
        document.getElementById(
            "resultCondition"
        );


    if (conditionElement) {

        conditionElement.innerText =
            condition;
    }


    const reasonElement =
        document.getElementById(
            "resultReasons"
        );


    if (reasonElement) {

        reasonElement.innerText =
            reasons;
    }


    const recommendationElement =
        document.getElementById(
            "aiExplanation"
        );


    if (recommendationElement) {

        recommendationElement.innerText =
            recommendations;
    }


    const analysisElement =
        document.getElementById(
            "aiAnalysisText"
        );


    if (analysisElement) {

        analysisElement.innerText =
            analysis;
    }


    const riskElement =
        document.getElementById(
            "resultRisk"
        );


    if (riskElement) {

        riskElement.innerText =
            risk;

        riskElement.classList.remove(
            "low",
            "moderate",
            "high"
        );

        riskElement.classList.add(
            risk.toLowerCase()
        );
    }


    // --------------------------------------
    // USER DATA
    // --------------------------------------

    const symptoms =
        localStorage.getItem(
            "userSymptoms"
        ) || "";

    const duration =
        localStorage.getItem(
            "userDuration"
        ) || "";

    const severity =
        localStorage.getItem(
            "userSeverity"
        ) || "";


    const resultSymptoms =
        document.getElementById(
            "resultSymptoms"
        );


    if (resultSymptoms) {

        resultSymptoms.innerText =
            symptoms;
    }


    const resultDuration =
        document.getElementById(
            "resultDuration"
        );


    if (resultDuration) {

        resultDuration.innerText =
            duration;
    }


    const resultSeverity =
        document.getElementById(
            "resultSeverity"
        );


    if (resultSeverity) {

        resultSeverity.innerText =
            severity;
    }


    // --------------------------------------
    // SYMPTOM COUNT
    // --------------------------------------

    const symptomCount =
        symptoms
            .split(/[,.]/)
            .map(function(item) {

                return item.trim();

            })
            .filter(function(item) {

                return item.length > 0;

            })
            .length;


    const resultSymptomsCount =
        document.getElementById(
            "resultSymptoms"
        );


    if (
        resultSymptomsCount &&
        resultSymptomsCount !== resultSymptoms
    ) {

        // Keep the original symptom text.
    }


    // --------------------------------------
    // EMERGENCY WARNING
    // --------------------------------------

    const emergencyMatch =
        analysis.match(
            /EMERGENCY WARNING:\s*\*{0,2}\s*([\s\S]*?)(?=\n\s*DISCLAIMER:|$)/i
        );


    const emergencyText =
        emergencyMatch
            ? emergencyMatch[1].trim()
            : "";


    const emergencyPopup =
        document.getElementById(
            "emergencyPopup"
        );


    if (emergencyPopup) {

        if (
            risk === "HIGH" ||
            (
                emergencyText &&
                !/no immediate emergency/i.test(
                    emergencyText
                )
            )
        ) {

            emergencyPopup.style.display =
                "block";

        } else {

            emergencyPopup.style.display =
                "none";
        }
    }
}


// ==========================================
// RESULT PAGE INITIALIZATION
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        if (
            window.location.pathname
                .toLowerCase()
                .includes("result.html")
        ) {

            generateResult();
        }
    }
);


// ==========================================
// 🔐 LOGIN CHECK
// ==========================================

function checkLogin() {

    const loggedIn =
        localStorage.getItem(
            "loggedIn"
        );


    const email =
        localStorage.getItem(
            "userEmail"
        );


    if (
        loggedIn !== "true" ||
        !email
    ) {

        window.location.href =
            "login.html";

        return false;
    }


    return true;
}


// ==========================================
// DASHBOARD
// ==========================================

function loadDashboard() {

    if (!checkLogin()) {
        return;
    }


    const email =
        localStorage.getItem(
            "userEmail"
        ) || "";


    const userName =
        localStorage.getItem(
            "userName"
        ) || "User";


    const greeting =
        document.getElementById(
            "dashboardGreeting"
        );


    if (greeting) {

        greeting.innerText =
            `Hello, ${userName} 👋`;
    }


    const dashboardEmail =
        document.getElementById(
            "dashboardEmail"
        );


    if (dashboardEmail) {

        dashboardEmail.innerText =
            email;
    }


    // --------------------------------------
    // HEALTH STATUS
    // --------------------------------------

    const healthStatus =
        document.getElementById(
            "dashboardHealthStatus"
        );


    const latestAnalysis =
        localStorage.getItem(
            "aiAnalysis"
        ) || "";


    if (
        healthStatus &&
        latestAnalysis
    ) {

        const riskMatch =
            latestAnalysis.match(
                /RISK LEVEL:\s*\*{0,2}\s*(LOW|MODERATE|HIGH)/i
            );


        if (riskMatch) {

            healthStatus.innerText =
                riskMatch[1].toUpperCase();
        }

    } else if (healthStatus) {

        healthStatus.innerText =
            "No Assessment";
    }


    // --------------------------------------
    // ASSESSMENT COUNT
    // --------------------------------------

    const assessmentCount =
        document.getElementById(
            "assessmentCount"
        );


    const history =
        JSON.parse(
            localStorage.getItem(
                "assessmentHistory"
            ) || "[]"
        );


    if (assessmentCount) {

        assessmentCount.innerText =
            history.length;
    }
}
// ==========================================
// 📜 HISTORY
// ==========================================

function loadHistory() {

    const history =
        JSON.parse(
            localStorage.getItem(
                "assessmentHistory"
            ) || "[]"
        );


    const totalElement =
        document.getElementById(
            "totalAssessments"
        );


    if (totalElement) {

        totalElement.innerText =
            history.length;
    }


    let low = 0;
    let moderate = 0;
    let high = 0;


    history.forEach(
        function(item) {

            const match =
                (
                    item.aiAnalysis ||
                    ""
                ).match(
                    /RISK LEVEL:\s*\*{0,2}\s*(LOW|MODERATE|HIGH)/i
                );


            const risk =
                match
                    ? match[1].toUpperCase()
                    : "LOW";


            if (risk === "LOW") {
                low++;
            }

            if (risk === "MODERATE") {
                moderate++;
            }

            if (risk === "HIGH") {
                high++;
            }
        }
    );


    const lowElement =
        document.getElementById(
            "lowRisk"
        );


    if (lowElement) {

        lowElement.innerText =
            low;
    }


    const moderateElement =
        document.getElementById(
            "moderateRisk"
        );


    if (moderateElement) {

        moderateElement.innerText =
            moderate;
    }


    const highElement =
        document.getElementById(
            "highRisk"
        );


    if (highElement) {

        highElement.innerText =
            high;
    }


    const container =
        document.getElementById(
            "historyContainer"
        );


    if (!container) {
        return;
    }


    if (history.length === 0) {

        container.innerHTML =
            "<p>No assessments found.</p>";

        return;
    }


    container.innerHTML = "";


    history
        .slice()
        .reverse()
        .forEach(
            function(item, reversedIndex) {

                const originalIndex =
                    history.length -
                    1 -
                    reversedIndex;


                const match =
                    (
                        item.aiAnalysis ||
                        ""
                    ).match(
                        /RISK LEVEL:\s*\*{0,2}\s*(LOW|MODERATE|HIGH)/i
                    );


                const risk =
                    match
                        ? match[1].toUpperCase()
                        : "LOW";


                const card =
                    document.createElement(
                        "div"
                    );


                card.className =
                    "history-card";


                card.innerHTML = `

                    <h3>
                        ${item.symptoms || "-"}
                    </h3>

                    <p>
                        <strong>Risk:</strong>
                        ${risk}
                    </p>

                    <p>
                        <strong>Date:</strong>
                        ${item.date || "-"}
                    </p>

                    <button
                        onclick="viewAssessment(${originalIndex})"
                    >
                        View Assessment
                    </button>

                `;


                container.appendChild(
                    card
                );
            }
        );
}


function viewAssessment(index) {

    const history =
        JSON.parse(
            localStorage.getItem(
                "assessmentHistory"
            ) || "[]"
        );


    if (
        index < 0 ||
        index >= history.length
    ) {

        return;
    }


    const item =
        history[index];


    localStorage.setItem(
        "userSymptoms",
        item.symptoms || ""
    );


    localStorage.setItem(
        "userDuration",
        item.duration || ""
    );


    localStorage.setItem(
        "userSeverity",
        item.severity || ""
    );


    localStorage.setItem(
        "fever",
        item.fever || ""
    );


    localStorage.setItem(
        "symptomChange",
        item.symptomChange || ""
    );


    localStorage.setItem(
        "otherSymptoms",
        item.otherSymptoms || ""
    );


    localStorage.setItem(
        "medicineTaken",
        item.medicineTaken || ""
    );


    localStorage.setItem(
        "aiAnalysis",
        item.aiAnalysis || ""
    );


    window.location.href =
        "result.html";
}


document.addEventListener(
    "DOMContentLoaded",
    function() {

        if (
            window.location.pathname
                .toLowerCase()
                .includes("history.html")
        ) {

            if (checkLogin()) {

                loadHistory();
            }
        }
    }
);


// ==========================================
// 👤 PROFILE
// ==========================================

function loadProfile() {

    const name =
        localStorage.getItem(
            "userName"
        ) || "";


    const email =
        localStorage.getItem(
            "userEmail"
        ) || "";


    const age =
        localStorage.getItem(
            "userAge"
        ) || "";


    const gender =
        localStorage.getItem(
            "userGender"
        ) || "";


    const nameElement =
        document.getElementById(
            "profileName"
        );


    if (nameElement) {

        nameElement.value =
            name;
    }


    const emailElement =
        document.getElementById(
            "profileEmail"
        );


    if (emailElement) {

        emailElement.value =
            email;
    }


    const ageElement =
        document.getElementById(
            "profileAge"
        );


    if (ageElement) {

        ageElement.value =
            age;
    }


    const genderElement =
        document.getElementById(
            "profileGender"
        );


    if (genderElement) {

        genderElement.value =
            gender;
    }
}


// ==========================================
// SAVE PROFILE
// ==========================================

const profileForm =
    document.getElementById(
        "profileForm"
    );


if (profileForm) {

    profileForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const name =
                document.getElementById(
                    "profileName"
                ).value.trim();


            const age =
                document.getElementById(
                    "profileAge"
                ).value;


            const gender =
                document.getElementById(
                    "profileGender"
                ).value;


            localStorage.setItem(
                "userName",
                name
            );


            localStorage.setItem(
                "userAge",
                age
            );


            localStorage.setItem(
                "userGender",
                gender
            );


            alert(
                "Profile updated successfully!"
            );
        }
    );
}


// ==========================================
// LOGOUT
// ==========================================

function logoutUser() {

    localStorage.removeItem(
        "loggedIn"
    );

    localStorage.removeItem(
        "userName"
    );

    localStorage.removeItem(
        "userEmail"
    );

    localStorage.removeItem(
        "userPassword"
    );

    localStorage.removeItem(
        "userSymptoms"
    );

    localStorage.removeItem(
        "userAge"
    );

    localStorage.removeItem(
        "userGender"
    );

    localStorage.removeItem(
        "userDuration"
    );

    localStorage.removeItem(
        "userSeverity"
    );

    localStorage.removeItem(
        "fever"
    );

    localStorage.removeItem(
        "symptomChange"
    );

    localStorage.removeItem(
        "otherSymptoms"
    );

    localStorage.removeItem(
        "medicineTaken"
    );

    localStorage.removeItem(
        "aiAnalysis"
    );

    localStorage.removeItem(
        "assessmentHistory"
    );

    localStorage.removeItem(
        "healthInformation"
    );


    window.location.href =
        "login.html";
}


// ==========================================
// PROFILE PAGE INITIALIZATION
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        if (
            window.location.pathname
                .toLowerCase()
                .includes("profile.html")
        ) {

            if (checkLogin()) {

                loadProfile();
            }
        }
    }
);


// ==========================================
// 📄 REPORT PAGE
// ==========================================

function loadReport() {

    const name =
        localStorage.getItem(
            "userName"
        ) || "-";


    const age =
        localStorage.getItem(
            "userAge"
        ) || "-";


    const gender =
        localStorage.getItem(
            "userGender"
        ) || "-";


    const symptoms =
        localStorage.getItem(
            "userSymptoms"
        ) || "-";


    const duration =
        localStorage.getItem(
            "userDuration"
        ) || "-";


    const severity =
        localStorage.getItem(
            "userSeverity"
        ) || "-";


    const fever =
        localStorage.getItem(
            "fever"
        ) || "-";


    const symptomChange =
        localStorage.getItem(
            "symptomChange"
        ) || "-";


    const otherSymptoms =
        localStorage.getItem(
            "otherSymptoms"
        ) || "-";


    const medicineTaken =
        localStorage.getItem(
            "medicineTaken"
        ) || "-";


    const analysis =
        localStorage.getItem(
            "aiAnalysis"
        ) || "";


    // --------------------------------------
    // REPORT BASIC INFORMATION
    // --------------------------------------

    const setValue =
        function(id, value) {

            const element =
                document.getElementById(id);

            if (element) {

                element.innerText =
                    value;
            }
        };


    setValue(
        "reportName",
        name
    );


    setValue(
        "reportAge",
        age
    );


    setValue(
        "reportGender",
        gender
    );


    setValue(
        "reportSymptoms",
        symptoms
    );


    setValue(
        "reportDuration",
        duration
    );


    setValue(
        "reportSeverity",
        severity
    );


    setValue(
        "reportFever",
        fever
    );


    setValue(
        "reportChange",
        symptomChange
    );


    setValue(
        "reportOtherSymptoms",
        otherSymptoms
    );


    setValue(
        "reportMedicine",
        medicineTaken
    );


    // --------------------------------------
    // PARSE AI RESULT
    // --------------------------------------

    const conditionMatch =
        analysis.match(
            /POSSIBLE HEALTH PATTERN:\s*\*{0,2}\s*([\s\S]*?)(?=\n\s*WHY IT MAY MATCH:|$)/i
        );


    const reasonMatch =
        analysis.match(
            /WHY IT MAY MATCH:\s*\*{0,2}\s*([\s\S]*?)(?=\n\s*RISK LEVEL:|$)/i
        );


    const riskMatch =
        analysis.match(
            /RISK LEVEL:\s*\*{0,2}\s*(LOW|MODERATE|HIGH)/i
        );


    const recommendationMatch =
        analysis.match(
            /RECOMMENDATIONS:\s*\*{0,2}\s*([\s\S]*?)(?=\n\s*WHEN TO CONSULT A DOCTOR:|$)/i
        );


    const doctorMatch =
        analysis.match(
            /WHEN TO CONSULT A DOCTOR:\s*\*{0,2}\s*([\s\S]*?)(?=\n\s*EMERGENCY WARNING:|$)/i
        );


    const emergencyMatch =
        analysis.match(
            /EMERGENCY WARNING:\s*\*{0,2}\s*([\s\S]*?)(?=\n\s*DISCLAIMER:|$)/i
        );


    const condition =
        conditionMatch
            ? conditionMatch[1].trim()
            : "-";


    const reasons =
        reasonMatch
            ? reasonMatch[1].trim()
            : "-";


    const risk =
        riskMatch
            ? riskMatch[1].toUpperCase()
            : "-";


    const recommendations =
        recommendationMatch
            ? recommendationMatch[1].trim()
            : "-";


    const doctorAdvice =
        doctorMatch
            ? doctorMatch[1].trim()
            : "-";


    const emergencyWarning =
        emergencyMatch
            ? emergencyMatch[1].trim()
            : "-";


    setValue(
        "reportCondition",
        condition
    );


    setValue(
        "reportRisk",
        risk
    );


    setValue(
        "reportReasons",
        reasons
    );


    setValue(
        "reportGuidance",
        recommendations
    );


    setValue(
        "reportDateTime",
        new Date().toLocaleString()
    );


    // --------------------------------------
    // RISK CLASS
    // --------------------------------------

    const riskElement =
        document.getElementById(
            "reportRisk"
        );


    if (riskElement) {

        riskElement.classList.remove(
            "low",
            "moderate",
            "high"
        );


        if (
            ["LOW", "MODERATE", "HIGH"]
                .includes(risk)
        ) {

            riskElement.classList.add(
                risk.toLowerCase()
            );
        }
    }


    // --------------------------------------
    // STORE EMERGENCY MESSAGE
    // --------------------------------------

    localStorage.setItem(
        "emergencyWarning",
        emergencyWarning
    );
}


// ==========================================
// PRINT REPORT
// ==========================================

function printReport() {

    window.print();
}


// ==========================================
// SAVE REPORT
// ==========================================

function saveReport() {

    const reportElement =
        document.getElementById(
            "reportContainer"
        );


    if (!reportElement) {

        alert(
            "Report content not found."
        );

        return;
    }


    const reportText =
        reportElement.innerText;


    const blob =
        new Blob(
            [reportText],
            {
                type:
                    "text/plain;charset=utf-8"
            }
        );


    const url =
        URL.createObjectURL(
            blob
        );


    const link =
        document.createElement(
            "a"
        );


    link.href =
        url;


    link.download =
        "AI_Health_Report.txt";


    document.body.appendChild(
        link
    );


    link.click();


    document.body.removeChild(
        link
    );


    URL.revokeObjectURL(
        url
    );
}


// ==========================================
// REPORT PAGE INITIALIZATION
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        if (
            window.location.pathname
                .toLowerCase()
                .includes("report.html")
        ) {

            if (checkLogin()) {

                loadReport();
            }
        }
    }
);
// ==========================================
// DASHBOARD NOTIFICATIONS
// ==========================================

function setupNotifications() {

    const notificationButton =
        document.getElementById(
            "notificationBtn"
        );

    const notificationPanel =
        document.getElementById(
            "notificationPanel"
        );


    if (
        !notificationButton ||
        !notificationPanel
    ) {

        return;
    }


    notificationButton.addEventListener(
        "click",
        function(event) {

            event.stopPropagation();

            notificationPanel.classList.toggle(
                "show"
            );
        }
    );


    document.addEventListener(
        "click",
        function(event) {

            if (
                !notificationPanel.contains(
                    event.target
                ) &&
                event.target !==
                    notificationButton
            ) {

                notificationPanel.classList.remove(
                    "show"
                );
            }
        }
    );
}


// ==========================================
// 👤 AVATAR / PROFILE MENU
// ==========================================

function setupAvatarMenu() {

    const avatar =
        document.getElementById(
            "userAvatar"
        );


    const profileMenu =
        document.getElementById(
            "profileMenu"
        );


    if (
        !avatar ||
        !profileMenu
    ) {

        return;
    }


    avatar.addEventListener(
        "click",
        function(event) {

            event.stopPropagation();

            profileMenu.classList.toggle(
                "show"
            );
        }
    );


    document.addEventListener(
        "click",
        function(event) {

            if (
                !profileMenu.contains(
                    event.target
                ) &&
                event.target !== avatar
            ) {

                profileMenu.classList.remove(
                    "show"
                );
            }
        }
    );
}


// ==========================================
// 🚨 EMERGENCY CONTACTS
// ==========================================

function setupEmergencyContacts() {

    const emergencyButton =
        document.getElementById(
            "emergencyContactsBtn"
        );


    const emergencyPanel =
        document.getElementById(
            "emergencyContactsPanel"
        );


    const closeButton =
        document.getElementById(
            "closeEmergencyContacts"
        );


    if (
        !emergencyButton ||
        !emergencyPanel
    ) {

        return;
    }


    emergencyButton.addEventListener(
        "click",
        function() {

            emergencyPanel.style.display =
                "flex";
        }
    );


    if (closeButton) {

        closeButton.addEventListener(
            "click",
            function() {

                emergencyPanel.style.display =
                    "none";
            }
        );
    }


    emergencyPanel.addEventListener(
        "click",
        function(event) {

            if (
                event.target ===
                emergencyPanel
            ) {

                emergencyPanel.style.display =
                    "none";
            }
        }
    );
}


// ==========================================
// 🩺 ASSESSMENT PAGE
// ==========================================

function setupAssessmentPage() {

    const form =
        document.getElementById(
            "assessmentForm"
        );


    if (!form) {
        return;
    }


    form.addEventListener(
        "submit",
        async function(event) {

            event.preventDefault();

            await submitAssessment();
        }
    );


    const continueButton =
        document.getElementById(
            "continueBtn"
        );


    if (
        continueButton &&
        continueButton.form !== form
    ) {

        continueButton.addEventListener(
            "click",
            async function(event) {

                event.preventDefault();

                await submitAssessment();
            }
        );
    }
}


// ==========================================
// 🎤 VOICE INPUT
// ==========================================

function setupVoiceInput() {

    const voiceButton =
        document.getElementById(
            "voiceBtn"
        );


    const symptomsInput =
        document.getElementById(
            "symptoms"
        );


    if (
        !voiceButton ||
        !symptomsInput
    ) {

        return;
    }


    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;


    if (!SpeechRecognition) {

        voiceButton.style.display =
            "none";

        return;
    }


    const recognition =
        new SpeechRecognition();


    recognition.lang =
        "en-US";


    recognition.interimResults =
        false;


    recognition.continuous =
        false;


    voiceButton.addEventListener(
        "click",
        function() {

            try {

                recognition.start();

                voiceButton.innerText =
                    "🎙️ Listening...";

            } catch (error) {

                console.error(
                    "Voice recognition error:",
                    error
                );
            }
        }
    );


    recognition.addEventListener(
        "result",
        function(event) {

            const transcript =
                event.results[0][0]
                    .transcript;


            if (
                symptomsInput.value.trim()
            ) {

                symptomsInput.value +=
                    " " + transcript;

            } else {

                symptomsInput.value =
                    transcript;
            }
        }
    );


    recognition.addEventListener(
        "end",
        function() {

            voiceButton.innerText =
                "🎤 Speak Symptoms";
        }
    );


    recognition.addEventListener(
        "error",
        function(error) {

            console.error(
                "Speech recognition error:",
                error
            );


            voiceButton.innerText =
                "🎤 Speak Symptoms";
        }
    );
}


// ==========================================
// ⏱️ ASSESSMENT TIMER
// ==========================================

let assessmentStartTime =
    null;


function startAssessmentTimer() {

    assessmentStartTime =
        Date.now();


    localStorage.setItem(
        "assessmentStartTime",
        String(
            assessmentStartTime
        )
    );
}


function getAssessmentDuration() {

    const storedStart =
        localStorage.getItem(
            "assessmentStartTime"
        );


    if (!storedStart) {

        return "0 min";
    }


    const elapsed =
        Math.max(
            0,
            Date.now() -
            Number(storedStart)
        );


    const minutes =
        Math.floor(
            elapsed / 60000
        );


    const seconds =
        Math.floor(
            (elapsed % 60000) / 1000
        );


    return `${minutes}m ${seconds}s`;
}


// ==========================================
// 📊 SAVE COMPLETED ASSESSMENT
// ==========================================

function saveAssessmentToHistory() {

    const analysis =
        localStorage.getItem(
            "aiAnalysis"
        ) || "";


    const symptoms =
        localStorage.getItem(
            "userSymptoms"
        ) || "";


    const duration =
        localStorage.getItem(
            "userDuration"
        ) || "";


    const severity =
        localStorage.getItem(
            "userSeverity"
        ) || "";


    const fever =
        localStorage.getItem(
            "fever"
        ) || "";


    const symptomChange =
        localStorage.getItem(
            "symptomChange"
        ) || "";


    const otherSymptoms =
        localStorage.getItem(
            "otherSymptoms"
        ) || "";


    const medicineTaken =
        localStorage.getItem(
            "medicineTaken"
        ) || "";


    if (
        !symptoms &&
        !analysis
    ) {

        return;
    }


    const history =
        JSON.parse(
            localStorage.getItem(
                "assessmentHistory"
            ) || "[]"
        );


    const assessment = {

        symptoms:
            symptoms,

        duration:
            duration,

        severity:
            severity,

        fever:
            fever,

        symptomChange:
            symptomChange,

        otherSymptoms:
            otherSymptoms,

        medicineTaken:
            medicineTaken,

        aiAnalysis:
            analysis,

        date:
            new Date().toLocaleString(),

        assessmentDuration:
            getAssessmentDuration()
    };


    history.push(
        assessment
    );


    localStorage.setItem(
        "assessmentHistory",
        JSON.stringify(history)
    );


    localStorage.removeItem(
        "assessmentStartTime"
    );
}


// ==========================================
// RESULT → HISTORY
// ==========================================

let historySavedForCurrentAssessment =
    false;


function saveCurrentAssessmentOnce() {

    if (
        historySavedForCurrentAssessment
    ) {

        return;
    }


    const analysis =
        localStorage.getItem(
            "aiAnalysis"
        );


    if (!analysis) {

        return;
    }


    saveAssessmentToHistory();


    historySavedForCurrentAssessment =
        true;
}


// ==========================================
// RESULT BUTTONS
// ==========================================

function goToReport() {

    saveCurrentAssessmentOnce();

    window.location.href =
        "report.html";
}


function goToDashboard() {

    saveCurrentAssessmentOnce();

    window.location.href =
        "dashboard.html";
}


// ==========================================
// REPORT BUTTONS
// ==========================================

const printButton =
    document.getElementById(
        "printReportBtn"
    );


if (printButton) {

    printButton.addEventListener(
        "click",
        printReport
    );
}


const saveButton =
    document.getElementById(
        "saveReportBtn"
    );


if (saveButton) {

    saveButton.addEventListener(
        "click",
        saveReport
    );
}


// ==========================================
// PAGE STARTUP
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        setupNotifications();

        setupAvatarMenu();

        setupEmergencyContacts();

        setupAssessmentPage();

        setupVoiceInput();


        const path =
            window.location.pathname
                .toLowerCase();


        // ----------------------------------
        // DASHBOARD
        // ----------------------------------

        if (
            path.includes(
                "dashboard.html"
            )
        ) {

            loadDashboard();
        }


        // ----------------------------------
        // HISTORY
        // ----------------------------------

        if (
            path.includes(
                "history.html"
            )
        ) {

            loadHistory();
        }


        // ----------------------------------
        // PROFILE
        // ----------------------------------

        if (
            path.includes(
                "profile.html"
            )
        ) {

            loadProfile();
        }


        // ----------------------------------
        // REPORT
        // ----------------------------------

        if (
            path.includes(
                "report.html"
            )
        ) {

            loadReport();
        }


        // ----------------------------------
        // ASSESSMENT
        // ----------------------------------

        if (
            path.includes(
                "assessment.html"
            )
        ) {

            startAssessmentTimer();
        }


        // ----------------------------------
        // RESULT
        // ----------------------------------

        if (
            path.includes(
                "result.html"
            )
        ) {

            generateResult();
        }
    }
);


// ==========================================
// CLOSE EMERGENCY POPUP
// ==========================================

function closeEmergencyPopup() {

    const popup =
        document.getElementById(
            "emergencyPopup"
        );


    if (popup) {

        popup.style.display =
            "none";
    }
}


// ==========================================
// CLOSE GENERIC MODALS
// ==========================================

function closeModal(id) {

    const modal =
        document.getElementById(id);


    if (modal) {

        modal.style.display =
            "none";
    }
}


// ==========================================
// ESC KEY
// ==========================================

document.addEventListener(
    "keydown",
    function(event) {

        if (
            event.key !== "Escape"
        ) {

            return;
        }


        const emergencyPopup =
            document.getElementById(
                "emergencyPopup"
            );


        if (emergencyPopup) {

            emergencyPopup.style.display =
                "none";
        }


        const emergencyPanel =
            document.getElementById(
                "emergencyContactsPanel"
            );


        if (emergencyPanel) {

            emergencyPanel.style.display =
                "none";
        }
    }
);


// ==========================================
// BACK BUTTON PROTECTION
// ==========================================

function protectPrivatePage() {

    const privatePages = [
        "dashboard.html",
        "assessment.html",
        "questions.html",
        "result.html",
        "report.html",
        "history.html",
        "profile.html"
    ];


    const currentPage =
        window.location.pathname
            .split("/")
            .pop()
            .toLowerCase();


    if (
        privatePages.includes(
            currentPage
        )
    ) {

        checkLogin();
    }
}


document.addEventListener(
    "DOMContentLoaded",
    protectPrivatePage
);


// ==========================================
// END OF ENGLISH-ONLY SCRIPT
// ==========================================
