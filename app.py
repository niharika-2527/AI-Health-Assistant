from flask import Flask, jsonify, request
from flask_cors import CORS
from dotenv import load_dotenv
from google import genai
import os

# ==========================================
# LOAD ENVIRONMENT VARIABLES
# ==========================================

load_dotenv()


# ==========================================
# FLASK APP
# ==========================================

app = Flask(__name__)

CORS(app)


# ==========================================
# GEMINI API
# ==========================================

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

client = genai.Client(
    api_key=GEMINI_API_KEY
)


# ==========================================
# HOME
# ==========================================

@app.route("/")
def home():

    return "AI Health Assistant Backend is running!"


# ==========================================
# TEST GEMINI
# ==========================================

@app.route("/api/test-ai")
def test_ai():

    response = client.models.generate_content(
        model="gemini-3.1-flash-lite",
        contents="Say hello to my AI Health Assistant project in one short sentence."
    )

    return jsonify({
        "message": response.text
    })


# ==========================================
# AI HEALTH ANALYSIS
# ==========================================
@app.route("/api/analyze", methods=["POST"])
def analyze_health():

    data = request.get_json() or {}
    print("\n================ AI ANALYSIS DATA RECEIVED ================")
    print(data)
    print("============================================================\n")

    # ======================================
    # GET USER DATA
    # ======================================

    symptoms = data.get("symptoms", "")
    age = data.get("age", "")
    gender = data.get("gender", "")
    duration = data.get("duration", "")
    severity = data.get("severity", "")
    fever = data.get("fever", "")
    symptom_change = data.get("symptomChange", "")
    other_symptoms = data.get("otherSymptoms", "")
    medicine_taken = data.get("medicineTaken", "")
    language = data.get("language", "english")

    print("LANGUAGE RECEIVED FROM FRONTEND:", language)

    # ======================================
    # NORMALIZE LANGUAGE
    # ======================================

    language = str(language).strip().lower()

    if language not in ["english", "telugu", "hindi"]:
        language = "english"


    # ======================================
    # SELECT RESPONSE LANGUAGE
    # ======================================

    if language == "telugu":

        response_language = """
The selected language is TELUGU.


IMPORTANT:
Write ALL explanatory/content text in Telugu script.

Do NOT write the explanation in English.
Do NOT translate the Telugu response back into English.
Use simple, natural Telugu that an ordinary user can understand.

The ONLY text that must remain in English is the required section
headings and the risk value LOW, MODERATE, or HIGH.
"""

    elif language == "hindi":

        response_language = """
The selected language is HINDI.

IMPORTANT:
Write ALL explanatory/content text in Hindi script.

Do NOT write the explanation in English.
Do NOT translate the Hindi response back into English.
Use simple, natural Hindi that an ordinary user can understand.

The ONLY text that must remain in English is the required section
headings and the risk value LOW, MODERATE, or HIGH.
"""

    else:

        response_language = """
The selected language is ENGLISH.

Write all explanatory/content text in simple and clear English.
"""


    # ======================================
    # GEMINI PROMPT
    # ======================================

    prompt = f"""
You are an AI Health Education Assistant.

Your purpose is to provide general educational health guidance.

You are NOT a doctor.
You must NOT provide a confirmed medical diagnosis.


==================================================
LANGUAGE INSTRUCTION
==================================================

{response_language}

The selected language is: {language}

THIS LANGUAGE INSTRUCTION HAS HIGH PRIORITY.

The explanatory text after every heading MUST be written
in the selected language.

Do NOT switch to English when the selected language is Telugu or Hindi.

Do NOT mix English sentences into Telugu or Hindi explanations.

Do NOT translate the response into multiple languages.

Generate ONLY ONE response in the selected language.


==================================================
REQUIRED SECTION HEADINGS
==================================================

The following headings MUST remain EXACTLY as written:

POSSIBLE HEALTH PATTERN:
WHY IT MAY MATCH:
RISK LEVEL:
RECOMMENDATIONS:
WHEN TO CONSULT A DOCTOR:
EMERGENCY WARNING:
DISCLAIMER:


Do NOT translate these headings.

For RISK LEVEL, use exactly ONE of:

LOW
MODERATE
HIGH

Do NOT translate these three risk values.


==================================================
USER INFORMATION
==================================================

Age:
{age}

Gender:
{gender}

Main symptoms:
{symptoms}

Duration:
{duration}

Severity:
{severity}

Fever:
{fever}

Symptoms getting:
{symptom_change}

Additional symptoms:
{other_symptoms}

Medicine taken:
{medicine_taken}


==================================================
IMPORTANT SAFETY RULES
==================================================

Provide educational health guidance only.

Do NOT claim to diagnose the user.

Use ONLY information explicitly provided by the user.

Do NOT invent symptoms.

Do NOT assume symptoms that the user did not mention.

Do NOT add headache, fever, vomiting, stomach pain, chest pain,
or any other symptom unless the user explicitly provided it.

Do NOT present a possible health pattern as a confirmed diagnosis.

If the information is insufficient, clearly say that the information
is insufficient instead of guessing.


==================================================
RESPONSE FORMAT
==================================================

POSSIBLE HEALTH PATTERN:
[Write one or two possible health patterns based only on the
information provided. Write this content in the selected language.]

WHY IT MAY MATCH:
[Briefly explain why the pattern may match the user's provided
information. Write this content in the selected language.]

RISK LEVEL:
[Use exactly LOW, MODERATE, or HIGH.]

RECOMMENDATIONS:
- [Recommendation 1 in the selected language]
- [Recommendation 2 in the selected language]
- [Recommendation 3 in the selected language]

WHEN TO CONSULT A DOCTOR:
[Give appropriate guidance based only on the provided information.
Write this content in the selected language.]

EMERGENCY WARNING:
[State an emergency warning only if appropriate.
Otherwise say that there is no immediate emergency warning based
on the information provided.
Write this content in the selected language.]

DISCLAIMER:
[Write the disclaimer in the selected language.]


==================================================
FINAL LANGUAGE CHECK
==================================================

Before returning the answer, verify:

1. All explanatory text is in the selected language.
2. Telugu selection = Telugu script.
3. Hindi selection = Hindi script.
4. English selection = English.
5. Required headings remain exactly unchanged.
6. LOW, MODERATE, HIGH remain unchanged.
7. No symptoms were invented.
8. No confirmed diagnosis is given.

Return ONLY the final structured health guidance.
"""


    # ======================================
    # CALL GEMINI
    # ======================================

    response = client.models.generate_content(
        model="gemini-3.1-flash-lite",
        contents=prompt
    )


    # ======================================
    # CHECK GEMINI RESPONSE
    # ======================================

    if not response or not response.text:

        return jsonify({
            "success": False,
            "error": "Gemini returned an empty response."
        }), 500


    # ======================================
    # RETURN RESULT
    # ======================================

    return jsonify({
        "success": True,
        "analysis": response.text
    })


# ==========================================
# START FLASK SERVER
# ==========================================

if __name__ == "__main__":

    app.run(
        debug=True
    )

