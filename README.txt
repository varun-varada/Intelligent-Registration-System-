Intelligent Registration Form
--------------------------------------------

This project is a fully client-side “Intelligent Registration System” built
using HTML, CSS, and JavaScript. It performs real-time validation,
dynamic dropdown population, password strength checking, and simulated
backend storage using localStorage.

--------------------------------------------
PROJECT STRUCTURE
--------------------------------------------
index.html       - Main registration form UI
app.js           - Form validation, logic, events, and localStorage "backend"
data.js          - Country → State → City location dataset
styles.css       - Optional styling file (if used)

--------------------------------------------
KEY FEATURES
--------------------------------------------
1. Full client-side validation:
   - Required field checks
   - Email format & disposable email detection
   - Phone number validation with country code enforcement
   - Gender selection validation
   - Password strength meter
   - Confirm password matching
   - Terms & conditions requirement

2. Intelligent dropdowns:
   - Dynamic Country → State → City population based on data.js

3. Security logic (front-end demo):
   - Prevents duplicate email registrations
   - Simulated password hashing using Base64 (demo only)

4. User-friendly features:
   - Real-time error messages
   - Submit button auto-disable until all fields are valid
   - Clear error/success messages on input
   - Auto reset and form cleanup after successful registration

--------------------------------------------
SIMULATED BACKEND (localStorage)
--------------------------------------------
User data is stored in browser localStorage under:
key: "users"

Each new registration:
- Checks if email already exists
- Saves a new user object with timestamp and fake hash

Note: This is a demo implementation, not for production use.

--------------------------------------------
HOW TO RUN
--------------------------------------------
1. Open the project folder.
2. Start a lightweight local HTTP server:
     Option A: VS Code Live Server
     Option B: Python server →
        python -m http.server 8000
3. Open the URL:
     http://localhost:8000/index.html
4. Fill out the form and test validations.

--------------------------------------------
AUTOMATION TESTS (Separate Project)
--------------------------------------------
Selenium tests are provided in a separate folder under:
intelligent_registration_java/

Automation project includes:
- PositiveTest (valid submission)
- NegativeTest (invalid inputs)
- LogicTest (dropdown + validation logic)

--------------------------------------------
AUTHOR
--------------------------------------------
Varun Varada
Parul University
--------------------------------------------
