
# TestSprite AI Testing Report(MCP)

---

## 1️⃣ Document Metadata
- **Project Name:** praveensingh00
- **Date:** 2026-03-11
- **Prepared by:** TestSprite AI Team

---

## 2️⃣ Requirement Validation Summary

#### Test TC001 Jump to Projects section and highlight becomes active
- **Test Code:** [TC001_Jump_to_Projects_section_and_highlight_becomes_active.py](./TC001_Jump_to_Projects_section_and_highlight_becomes_active.py)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/211256b4-bbaa-4abc-bb6b-67de965852ea/0f398e66-915a-4b8b-abb5-b4798271d53f
- **Status:** ✅ Passed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC002 Jump to About section and highlight becomes active
- **Test Code:** [TC002_Jump_to_About_section_and_highlight_becomes_active.py](./TC002_Jump_to_About_section_and_highlight_becomes_active.py)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/211256b4-bbaa-4abc-bb6b-67de965852ea/683a2738-d038-43ac-ae97-aba3f6065fd2
- **Status:** ✅ Passed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC004 Scroll updates active navigation highlight to Projects
- **Test Code:** [TC004_Scroll_updates_active_navigation_highlight_to_Projects.py](./TC004_Scroll_updates_active_navigation_highlight_to_Projects.py)
- **Test Error:** TEST FAILURE

ASSERTIONS:
- Page DOM contains 0 interactive elements (empty DOM) preventing any verification of navigation or content.
- Header/top navigation is not present in the current page snapshot, so its active state cannot be observed.
- 'Projects' / 'Featured Work' section not found in the DOM; visibility cannot be verified.
- Unable to confirm that manual scrolling changes the active navigation state because the SPA did not render within the available attempts/waits.

- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/211256b4-bbaa-4abc-bb6b-67de965852ea/8463a976-2ecc-4c0c-bcab-30b39862e4fb
- **Status:** ❌ Failed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC005 Scroll updates active navigation highlight to Experience
- **Test Code:** [TC005_Scroll_updates_active_navigation_highlight_to_Experience.py](./TC005_Scroll_updates_active_navigation_highlight_to_Experience.py)
- **Test Error:** TEST FAILURE

ASSERTIONS:
- Experience navigation item did not display an active state when the Experience section entered the viewport.
- No 'aria-current' attribute or equivalent was present on any header navigation link to indicate the currently active section.
- No visible CSS class or highlight marker was detected on the 'Experience' nav item in the header after scrolling to the Experience section.

Attachments:

extracted_content_0.md:
<url>
http://localhost:3000/
</url>
<query>
Extract the visible page text and any attributes or markers for the header navigation links. Specifically: (1) Return the visible text around the 'Experience' section header (nearby paragraphs/section title) to confirm the Experience section is visible in the viewport. (2) Return the header/navigation items and include any visible attributes or markers (e.g., 'aria-current', 'class' values, or nearby text nodes) that indicate which nav item is currently active or highlighted. Present the results so it is possible to determine whether the Experience nav item is active. Only extract visible content; do not navigate away. 
</query>
<result>
1) Visible text around the "Experience" section header (exact visible lines shown, in-order):

## 03. Featured Work
Scroll to explore
![CyberShield IDS](/_next/image?url=project-1.png&w=3840&q=75)
Cybersecurity
### CyberShield IDS
An AI-powered Intrusion Detection System built with Python, TensorFlow, and a robust Next.js dashboard.
PythonTensorFlowNext.jsRedis
View Details
![Quantum Secure Chat](/_next/image?url=project-2.png&w=3840&q=75)
Full-Stack Security
### Quantum Secure Chat
A real-time messaging application utilizing post-quantum cryptographic algorithms for ultimate privacy.
Node.jsWebSocketsReactRust
View Details
![Neural Vision API](/_next/image?url=project-3.png&w=3840&q=75)
AI & ML
### Neural Vision API
A high-performance object detection API serving scalable ML models using FastAPI and Docker.
FastAPIPyTorchDockerAWS
View Details
![Zero-Trust Architecture Demo](/_next/image?url=project-4.png&w=3840&q=75)
Architecture & DevOps
### Zero-Trust Architecture Demo
A comprehensive demonstration of zero-trust network principles deployed on Kubernetes.
KubernetesTerraformGoEnvoy
View Details
## 04. Experience & Research
Recent
### Developer
#### Cyclora Tech
Worked on technical development tasks. Contributed to cybersecurity related projects. Helped in designing and developing digital solutions.
Previous
### HR Intern
#### Cyclora Tech
Managed internship coordination and communication with interns. Organized workflow and helped manage internship projects. Assisted with recruitment and team collaboration.
### CyberShield Research
CyberShield is a cybersecurity initiative focused on researching and developing intelligent systems for detecting, monitoring, and preventing cyber threats in real-time.
Research on cyber attacks
Threat detection techniques
Network security concepts
AI based cybersecurity approaches
CYBERSHIELD_NODE_01
STATUS: ANALYZINGSECURE
### Blog & Research Articles
Oct 12, 2023
#### Zero-Trust Architecture in Modern Enterprises
Exploring how continuous verification prevents lateral movement inside compromised networks.
Read More

2) Header / navigation items and visible attributes/markers (exact visible text and notes on attributes):

Visible header/navigation text (top of page, exact visible fragment):
Praveen.AboutSkillsProjectsExperience
Contact Me

Interpretation as discrete items (based only on visible text):
- "Praveen" (branding)
- "About"
- "Skills"
- "Projects"
- "Experience"
- "Contact Me"

Visible attribute/marker data in the provided content:
- No aria-* attributes (e.g., aria-current) are present in the visible markdown.
- No class values or other explicit CSS markers are visible in the provided markdown.
- No nearby visible text nodes explicitly indicate which nav item is active (e.g., no "active", no highlighted label, no current/selected marker).

Conclusion (based solely on the provided page content):
- The "04. Experience & Research" section content is visible in the viewport (see extract above).
- The page's header navigation items are visible as listed, but there are no visible attributes or markers in the provided content that indicate any nav item (including "Experience") is currently active.
</result>
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/211256b4-bbaa-4abc-bb6b-67de965852ea/150b3073-cea3-4036-bf0f-a572efaf456c
- **Status:** ❌ Failed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC006 Experience navigation link fails to scroll and highlight remains unchanged (negative flow)
- **Test Code:** [TC006_Experience_navigation_link_fails_to_scroll_and_highlight_remains_unchanged_negative_flow.py](./TC006_Experience_navigation_link_fails_to_scroll_and_highlight_remains_unchanged_negative_flow.py)
- **Test Error:** TEST FAILURE

ASSERTIONS:
- URL changed to '#experience' after clicking the 'Experience' navigation item (expected no URL/anchor change).
- Current viewport does not show the 'Featured Work' / Projects content after the click — the page appears at the top navigation instead.
- Projects navigation item active/highlight state is not preserved or cannot be confirmed because the URL and visible content indicate navigation to Experience.
- Experience anchor/content is present and the page anchor reflects '#experience', indicating the click caused an anchor/navigation change.
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/211256b4-bbaa-4abc-bb6b-67de965852ea/a8260d20-ccf2-44bd-a9cc-3810a0ef4bdf
- **Status:** ❌ Failed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC009 View Hero and scroll through About, Skills, and Projects sections with visible content
- **Test Code:** [TC009_View_Hero_and_scroll_through_About_Skills_and_Projects_sections_with_visible_content.py](./TC009_View_Hero_and_scroll_through_About_Skills_and_Projects_sections_with_visible_content.py)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/211256b4-bbaa-4abc-bb6b-67de965852ea/0cab224a-ce3e-4070-8c12-c5e46f2f030b
- **Status:** ✅ Passed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC010 Hero section core content is visible on initial load
- **Test Code:** [TC010_Hero_section_core_content_is_visible_on_initial_load.py](./TC010_Hero_section_core_content_is_visible_on_initial_load.py)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/211256b4-bbaa-4abc-bb6b-67de965852ea/f5f6787e-83fa-4abd-9b5b-2b18551592f6
- **Status:** ✅ Passed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC012 Skills section shows a skills list and progress indicators when in view
- **Test Code:** [TC012_Skills_section_shows_a_skills_list_and_progress_indicators_when_in_view.py](./TC012_Skills_section_shows_a_skills_list_and_progress_indicators_when_in_view.py)
- **Test Error:** TEST FAILURE

ASSERTIONS:
- Skill progress indicators not found on page: the Skills section contains listed skills but no progress bars, percentage labels, or circular progress elements were present.
- Unable to verify skill progress indicators because no progress-style UI elements exist in the Skills section.
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/211256b4-bbaa-4abc-bb6b-67de965852ea/6cd03cda-81e9-480d-b295-daffa9411ee8
- **Status:** ❌ Failed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC013 Projects section displays project cards and supports basic interaction
- **Test Code:** [TC013_Projects_section_displays_project_cards_and_supports_basic_interaction.py](./TC013_Projects_section_displays_project_cards_and_supports_basic_interaction.py)
- **Test Error:** TEST FAILURE

ASSERTIONS:
- Projects section is present and project cards are rendered, but clicking a project card does not show project details.
- Click action on the first project's 'View Details' (index 216) was executed twice and produced no details panel or content.
- Second project's 'View Details' (index 244) was unavailable when attempted, preventing interaction with that card.
- No navigation errors (URL remained on the same page) were observed, but the expected project-details functionality is not functioning.
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/211256b4-bbaa-4abc-bb6b-67de965852ea/30c669ac-3c1d-40be-9936-84a6106c7bc7
- **Status:** ❌ Failed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC015 Contact section is visible and displays the in-page contact form
- **Test Code:** [TC015_Contact_section_is_visible_and_displays_the_in_page_contact_form.py](./TC015_Contact_section_is_visible_and_displays_the_in_page_contact_form.py)
- **Test Error:** TEST FAILURE

ASSERTIONS:
- Contact form not found on page: no input or textarea elements for Name/Email/Message present
- Expected 'Name' input field missing from Contact section
- Expected 'Email' input field missing from Contact section
- Expected 'Message' textarea missing from Contact section
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/211256b4-bbaa-4abc-bb6b-67de965852ea/d890011b-efd3-4f2c-99c3-5101e18ac3bd
- **Status:** ❌ Failed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC017 Submit contact form successfully with valid inputs
- **Test Code:** [TC017_Submit_contact_form_successfully_with_valid_inputs.py](./TC017_Submit_contact_form_successfully_with_valid_inputs.py)
- **Test Error:** TEST FAILURE

ASSERTIONS:
- Contact form input fields (name, email, message) not found in the page DOM or interactive elements list.
- Clicking "Say Hello" (index 514) twice did not reveal a contact form or input fields.
- Clicking "Email Me" (index 517) did not expose an in-page contact form (no submit button or inputs visible).
- Contact form fields are not present inside the two open shadow roots as exposed interactive elements.
- Unable to perform form submission because the submit button and input fields were not found.
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/211256b4-bbaa-4abc-bb6b-67de965852ea/97cd72e1-3bf9-45e3-80d4-ea380933946a
- **Status:** ❌ Failed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC018 Show validation error for invalid email format
- **Test Code:** [TC018_Show_validation_error_for_invalid_email_format.py](./TC018_Show_validation_error_for_invalid_email_format.py)
- **Test Error:** TEST FAILURE

ASSERTIONS:
- Contact form input fields (Name, Email, Message) not found on page; no interactive <input> or <textarea> elements corresponding to the contact form were present in the page's interactive elements.
- Submit button for the contact form not found on page; no clear clickable element corresponding to form submission was present.
- Invalid-email validation could not be verified because the form and its controls are not present on the page.
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/211256b4-bbaa-4abc-bb6b-67de965852ea/5d49762a-2d97-4950-9c9f-95fdbcdf2c78
- **Status:** ❌ Failed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC019 Prevent submission when message is empty
- **Test Code:** [TC019_Prevent_submission_when_message_is_empty.py](./TC019_Prevent_submission_when_message_is_empty.py)
- **Test Error:** TEST FAILURE

ASSERTIONS:
- Contact form inputs (Name, Email, Message) not found on the page; no inline contact form is present to interact with.
- Submit button for the contact form is not present or not interactable, so the form cannot be submitted to trigger validation.
- Validation message 'required' could not be observed because the message field or contact form could not be located.
- Attempts to open the form (clicked 'Say Hello' twice and used multiple scrolls/find_text) did not reveal any input fields.
- Page contains contact-related buttons/links (e.g., 'Email Me') but no observable form elements to validate required-field behavior.
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/211256b4-bbaa-4abc-bb6b-67de965852ea/403576a5-f180-408b-957c-345b5c613dff
- **Status:** ❌ Failed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC003 Jump to Skills section and highlight becomes active
- **Test Code:** [TC003_Jump_to_Skills_section_and_highlight_becomes_active.py](./TC003_Jump_to_Skills_section_and_highlight_becomes_active.py)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/211256b4-bbaa-4abc-bb6b-67de965852ea/b42b6eb5-7a11-4ee1-a9d1-2d70b42fe407
- **Status:** ✅ Passed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---

#### Test TC007 Rapidly switching navigation targets ends on the last clicked section
- **Test Code:** [TC007_Rapidly_switching_navigation_targets_ends_on_the_last_clicked_section.py](./TC007_Rapidly_switching_navigation_targets_ends_on_the_last_clicked_section.py)
- **Test Visualization and Result:** https://www.testsprite.com/dashboard/mcp/tests/211256b4-bbaa-4abc-bb6b-67de965852ea/5c795289-866c-46d2-b5ff-6133c89ba087
- **Status:** ✅ Passed
- **Analysis / Findings:** {{TODO:AI_ANALYSIS}}.
---


## 3️⃣ Coverage & Matching Metrics

- **40.00** of tests passed

| Requirement        | Total Tests | ✅ Passed | ❌ Failed  |
|--------------------|-------------|-----------|------------|
| ...                | ...         | ...       | ...        |
---


## 4️⃣ Key Gaps / Risks
{AI_GNERATED_KET_GAPS_AND_RISKS}
---