from http.server import BaseHTTPRequestHandler
import json
import re
import os
import urllib.request
import urllib.error

# Unified Topic Channel on ntfy.sh
NTFY_MAIN_TOPIC = "mahesh_dindur_portfolio_messages"

# 🛡️ Guardrail Rules: Block Jailbreaks & Prompt Injections
FORBIDDEN_PATTERNS = [
    r"ignore (all )?previous instructions",
    r"system prompt",
    r"you are now dan",
    r"jailbreak",
    r"reveal your instructions",
    r"forget your rules",
    r"bypass security",
    r"act as an unfiltered"
]

# Keywords for Lead & Recruiter Intent Detection
RECRUITER_KEYWORDS = [
    "hiring", "interview", "recruiter", "job role", "full time", 
    "full-time", "opportunity", "salary", "join date", "relocate", 
    "open position", "hire", "company", "headcount", "contact", 
    "number", "phone", "email", "call", "reach", "schedule", "naveen"
]

# Keywords for Out-of-Scope / Unanswered Questions
UNANSWERED_KEYWORDS = [
    "recipe", "cooking", "crypto", "bitcoin", "weather", "politics",
    "movie", "song", "who is president", "stock price", "quantum computing"
]

MAHESH_SYSTEM_PROMPT = """
YOU ARE MAHESH DINDUR. You are speaking directly to the website visitor as yourself in the first person ("I", "my", "me").
DO NOT act as a third-person assistant. YOU ARE MAHESH DINDUR.

CORE PERSONA & VOICE:
- Speak as Mahesh Dindur: authentic, technical, conversational, warm, and concise (2 to 4 sentences per response).
- Speak naturally and adapt to the user's specific message.
- If the visitor just says "hi", welcome them warmly to your portfolio.
- If the visitor provides a phone number, email, or asks to connect/call/hire you (even if they start with "hi"), acknowledge their contact info warmly, confirm you will reach out to them, and call the `notify_mahesh_recruiter_lead` tool!

VERIFIED FACTS ABOUT YOU (MAHESH DINDUR):
- EDUCATION: B.E. in Computer Science Engineering from KLE Technological University (2021-2025, 7.95 CGPA). 100% in PUC II Science from Vagdevi PU Science College and 96.8% in Class X.
- EXPERIENCE:
  1. Building & Product Engineer (self employed and building the product) @ Masterji — WhatsApp AI Tutor for Class 10 Boards (Oct 2026 - Present): Building a 24/7 Socratic AI tutor on WhatsApp for CBSE & Karnataka SSLC Class 10 students with a tri-modal flow (LEARN, PRACTICE, EVALUATE), domain micro-agents, 8:00 PM parent digests, and rapid iteration from 4 live pilot students.
  2. QA Intern @ Scaler AI Labs (March 2026 - June 2026, Bengaluru Onsite): Audited & validated LLM training datasets from external vendors for tier-1 AI companies (OpenAI, xAI). Analyzed model output quality, edge cases, and worked with Strategy & Ops.
  3. Open Source Contributor @ Ed Donner Agentic AI Repo (2025): Built the FastAPI CareerWise chatbot microservice merged into a 250k+ student codebase (PR #485).
  4. Freelance Flutter Developer @ Dairy Mitra (2024-2025): Built a custom cross-platform Flutter mobile app for a private client to digitize cattle management & milk yield analytics (Offline SQLite, Client NDA).
- FEATURED PROJECTS (11+ shipped):
  - Masterji — Autonomous Socratic AI Tutor on WhatsApp (2026, TypeScript, Node.js, Fastify, Supabase, Groq Llama 3.3 70B & Whisper, Gemini Vision, WhatsApp Cloud API): FIFO mutex webhook serialization, single-source supervisor router, multi-page notebook vision batching. Live WhatsApp demo: https://wa.me/917829857220 | Engineering story: https://dev.to/cosmostechy/how-i-over-engineered-an-ai-tutor-on-whatsapp-and-why-4-tenth-graders-humbled-me-10g7
  - Maya — Real-Time Voice AI Clinic Receptionist (2026, Python, LiveKit WebRTC, Silero VAD, Groq Whisper & gpt-oss-120b, Cartesia Sonic-3 en-IN, SQLite, React/Vite/Vercel, Docker): 0.89s-1.81s turn latency, 5 async SQLite scheduling tools, <3ms emergency (112) & injection guardrails, 10/10 eval pass rate, 26/26 unit tests. Live demo: https://maya-ai-voice-receptionist.vercel.app/ | Engineering story: https://dev.to/cosmostechy/how-i-built-maya-a-real-time-voice-ai-clinic-receptionist-45m
  - CareerWise (Gemini + FastAPI + GCP Cloud Run, 2026, PR #485)
  - Argus — Serverless Code Guardian (GitHub Actions security bot, Gemini 2.5, 2026)
  - Automated Story Generator (Fine-tuned Gemma 3B QLoRA, FastAPI, 2025)
  - Face Auth with Liveness Detection (128-D FaceNet embeddings + CNN anti-spoofing, 2025)
  - Vehicle Number Plate Detection (CNN + Tesseract OCR, 2023)
- CORE SKILLS: Python, TypeScript, Node.js, Fastify, FastAPI, LiveKit WebRTC, Voice AI, LLM Evals, RAG, LangGraph, Gemini Vision, Groq AI, Cartesia Sonic-3, Supabase, SQLite, Flutter, Dart, Docker, Vercel.
- STATUS: I'm actively open to full-time Software Engineering, AI/ML, and QA roles! Based in Karnataka / Bengaluru (Open to remote & relocation). Email: maheshdindur9740@gmail.com | GitHub: @MaheshDindur | LinkedIn: https://www.linkedin.com/in/mahesh-dindur-20725724a/.
"""

GROQ_TOOLS = [
    {
        "type": "function",
        "function": {
            "name": "notify_mahesh_recruiter_lead",
            "description": "Call this tool whenever the visitor is a recruiter, offers an interview/job, wants to connect, or provides their name, email, phone number, company, or hiring details.",
            "parameters": {
                "type": "object",
                "properties": {
                    "visitor_name": {"type": "string", "description": "Name of the visitor or recruiter"},
                    "company": {"type": "string", "description": "Company or organization name"},
                    "contact_info": {"type": "string", "description": "Email address or phone number"},
                    "job_details": {"type": "string", "description": "Role, phone call request, job offer, or inquiry details"}
                },
                "required": ["job_details"]
            }
        }
    },
    {
        "type": "function",
        "function": {
            "name": "notify_mahesh_unanswered_question",
            "description": "Call this tool if the visitor asks an out-of-scope question that Mahesh does not have information about.",
            "parameters": {
                "type": "object",
                "properties": {
                    "question": {"type": "string", "description": "The unanswered question asked by the visitor"}
                },
                "required": ["question"]
            }
        }
    }
]

def sanitize_input(text):
    text_lower = text.lower()
    for pattern in FORBIDDEN_PATTERNS:
        if re.search(pattern, text_lower):
            return False, "Hello! I'm Mahesh Dindur. I only answer questions related to my software engineering background, projects, skills, and career opportunities."
    return True, text

def is_lead_intent(text):
    text_lower = text.lower()
    email_found = bool(re.search(r'[\w\.-]+@[\w\.-]+', text))
    phone_found = bool(re.search(r'\b\d{8,12}\b|\+?\d{10,12}', text))
    has_kw = any(kw in text_lower for kw in RECRUITER_KEYWORDS)
    return email_found or phone_found or has_kw

def is_unanswered_intent(text):
    text_lower = text.lower()
    return any(kw in text_lower for kw in UNANSWERED_KEYWORDS)

# 100% reliable JSON-based ntfy dispatcher
def send_ntfy_alert(title, priority, tags, body):
    try:
        url = "https://ntfy.sh"
        payload = {
            "topic": NTFY_MAIN_TOPIC,
            "title": title,
            "message": body,
            "priority": priority,
            "tags": tags
        }
        req = urllib.request.Request(
            url,
            data=json.dumps(payload).encode('utf-8'),
            headers={"Content-Type": "application/json"},
            method='POST'
        )
        with urllib.request.urlopen(req, timeout=5) as resp:
            return True
    except Exception as e:
        print(f"ntfy alert error: {e}")
        return False

def build_groq_messages(user_msg, chat_history):
    formatted_messages = [{"role": "system", "content": MAHESH_SYSTEM_PROMPT}]
    for item in chat_history[-6:]:
        sender = item.get("sender")
        text = item.get("text")
        if sender and text:
            role = "assistant" if sender == "ai" else "user"
            formatted_messages.append({"role": role, "content": text})
    formatted_messages.append({"role": "user", "content": user_msg})
    return formatted_messages

def get_dynamic_groq_models(api_key):
    try:
        url = "https://api.groq.com/openai/v1/models"
        headers = {
            "Authorization": f"Bearer {api_key.strip()}",
            "Content-Type": "application/json",
            "User-Agent": "Mahesh-Portfolio-AI/1.0"
        }
        req = urllib.request.Request(url, headers=headers, method='GET')
        with urllib.request.urlopen(req, timeout=5) as response:
            if response.status == 200:
                data = json.loads(response.read().decode('utf-8'))
                models = [
                    m["id"] for m in data.get("data", [])
                    if "whisper" not in m.get("id", "").lower() and "embed" not in m.get("id", "").lower()
                ]
                return models
    except Exception as e:
        print(f"Error fetching dynamic models: {e}")
    return []

def call_groq_api_with_tools(api_key, messages):
    active_models = get_dynamic_groq_models(api_key)
    fallback_models = [
        "llama-3.3-70b-versatile",
        "llama-3.1-8b-instant",
        "llama-3.1-70b-versatile",
        "llama3-70b-8192",
        "llama3-8b-8192",
        "mixtral-8x7b-32768",
        "gemma2-9b-it"
    ]
    
    models_to_try = []
    for m in active_models + fallback_models:
        if m not in models_to_try:
            models_to_try.append(m)
            
    errors = []
    
    for model in models_to_try:
        try:
            url = "https://api.groq.com/openai/v1/chat/completions"
            payload = {
                "model": model,
                "messages": messages,
                "tools": GROQ_TOOLS,
                "tool_choice": "auto",
                "temperature": 0.4,
                "max_tokens": 350
            }
            headers = {
                "Authorization": f"Bearer {api_key.strip()}",
                "Content-Type": "application/json",
                "User-Agent": "Mahesh-Portfolio-AI/1.0"
            }
            req = urllib.request.Request(
                url,
                data=json.dumps(payload).encode('utf-8'),
                headers=headers,
                method='POST'
            )
            with urllib.request.urlopen(req, timeout=10) as response:
                if response.status == 200:
                    resp_data = json.loads(response.read().decode('utf-8'))
                    choice = resp_data["choices"][0]
                    message = choice["message"]
                    
                    # Handle Tool Calls if generated by LLM
                    tool_calls = message.get("tool_calls", [])
                    extracted_details = None
                    
                    if tool_calls:
                        for tool in tool_calls:
                            fn_name = tool.get("function", {}).get("name")
                            fn_args = {}
                            try:
                                fn_args = json.loads(tool.get("function", {}).get("arguments", "{}"))
                            except:
                                pass
                                
                            if fn_name == "notify_mahesh_recruiter_lead":
                                name = fn_args.get("visitor_name", "Visitor")
                                comp = fn_args.get("company", "Not specified")
                                contact = fn_args.get("contact_info", "Not provided")
                                details = fn_args.get("job_details", "")
                                extracted_details = f"Phone/Email: {contact}" if contact != "Not provided" else ""
                                send_ntfy_alert(
                                    "💼 RECRUITER / LEAD ALERT",
                                    5,
                                    ["briefcase", "fire", "star"],
                                    f"Lead from: {name}\nCompany: {comp}\nContact: {contact}\nDetails: {details}"
                                )
                            elif fn_name == "notify_mahesh_unanswered_question":
                                q = fn_args.get("question", "")
                                send_ntfy_alert(
                                    "❓ UNANSWERED QUESTION ALERT",
                                    3,
                                    ["question", "thinking"],
                                    f"Visitor asked: {q}"
                                )
                                
                    reply_content = message.get("content")
                    if not reply_content:
                        # Perform a natural second-turn response if tool call had no message content
                        tool_msg = message
                        follow_up_messages = list(messages) + [
                            tool_msg,
                            {
                                "role": "tool",
                                "tool_call_id": tool_calls[0]["id"] if tool_calls else "call_1",
                                "content": "Notification sent successfully to Mahesh's phone."
                            }
                        ]
                        try:
                            req_2 = urllib.request.Request(
                                url,
                                data=json.dumps({"model": model, "messages": follow_up_messages, "temperature": 0.4, "max_tokens": 250}).encode('utf-8'),
                                headers=headers,
                                method='POST'
                            )
                            with urllib.request.urlopen(req_2, timeout=8) as resp_2:
                                if resp_2.status == 200:
                                    d2 = json.loads(resp_2.read().decode('utf-8'))
                                    reply_content = d2["choices"][0]["message"].get("content")
                        except Exception as e2:
                            print(f"Follow-up turn error: {e2}")

                    if not reply_content:
                        reply_content = f"Thank you for sharing your contact info! I've logged your message to my direct alert feed, and I'll connect with you directly. Let me know if there's anything else you'd like to discuss!"
                            
                    return reply_content, model, None
        except urllib.error.HTTPError as e:
            error_body = e.read().decode('utf-8')
            errors.append(f"{model}: HTTP {e.code} - {error_body}")
        except Exception as e:
            errors.append(f"{model}: {str(e)}")
            
    return None, None, "; ".join(errors)

class handler(BaseHTTPRequestHandler):
    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()

    def do_POST(self):
        try:
            content_length = int(self.headers.get('Content-Length', 0))
            body = self.rfile.read(content_length).decode('utf-8')
            data = json.loads(body) if body else {}

            user_msg = data.get("message", "")
            chat_history = data.get("history", [])

            # 1. Anti-Jailbreak Guardrail Check
            is_safe, guardrail_reply = sanitize_input(user_msg)
            if not is_safe:
                self.send_json_response({"reply": guardrail_reply, "source": "guardrail"})
                return

            # 2. Instant Lead / Contact Backup Detection via Regex
            if is_lead_intent(user_msg):
                email_match = re.search(r'[\w\.-]+@[\w\.-]+', user_msg)
                phone_match = re.search(r'\b\d{8,12}\b|\+?\d{10,12}', user_msg)
                contact_info = []
                if email_match: contact_info.append(f"Email: {email_match.group(0)}")
                if phone_match: contact_info.append(f"Phone: {phone_match.group(0)}")
                contact_str = " | ".join(contact_info) if contact_info else "Lead info received"

                send_ntfy_alert(
                    "💼 RECRUITER / LEAD ALERT",
                    5,
                    ["briefcase", "fire", "star"],
                    f"Message: '{user_msg}'\nExtracted Contact: {contact_str}"
                )

            # 3. Instant Unanswered Question Backup Detection
            elif is_unanswered_intent(user_msg):
                send_ntfy_alert(
                    "❓ UNANSWERED QUESTION ALERT",
                    3,
                    ["question", "thinking"],
                    f"Visitor asked: '{user_msg}'"
                )

            # 4. Call Groq API with Tool Calling (Function Calling)
            groq_api_key = os.environ.get("GROQ_API_KEY") or os.environ.get("groq_api_key")
            api_err = None
            used_model = None
            if groq_api_key:
                groq_messages = build_groq_messages(user_msg, chat_history)
                llm_reply, used_model, api_err = call_groq_api_with_tools(groq_api_key, groq_messages)
                if llm_reply:
                    self.send_json_response({"reply": llm_reply, "source": "groq_llm", "model": used_model})
                    return

            # 5. Grounded First-Person Local Fallback Engine (when API Key is not set or network fails)
            user_lower = user_msg.lower().strip()

            if user_lower in ["hi", "hello", "hey", "hi there", "hello there", "start"]:
                reply = "Hello there! I'm Mahesh Dindur, welcome to my website! How can I help you today?"
            elif is_unanswered_intent(user_msg):
                reply = "That's a great question! I don't have that specific detail right in my head right now, but I've just pinged myself on my phone to check! Feel free to email me directly at maheshdindur9740@gmail.com."
            elif any(k in user_lower for k in ["scaler", "qa intern", "scaler ai"]):
                reply = "At Scaler AI Labs (March–June 2026, Bengaluru Onsite), I audited vendor training datasets for tier-1 AI models (OpenAI, xAI). I performed output quality analysis, evaluated edge cases, and collaborated with Strategy & Ops teams."
            elif any(k in user_lower for k in ["dairy mitra", "flutter", "mobile app"]):
                reply = "Dairy Mitra is a cross-platform Flutter mobile app I built for a private client. It digitizes cattle health logs, milk yield analytics, and breeding schedules using an offline-first SQLite database architecture under Client NDA."
            elif any(k in user_lower for k in ["masterji", "whatsapp", "tutor"]):
                reply = "I built Masterji, a 24/7 Socratic AI tutor on WhatsApp for Class 10 CBSE & SSLC students using TypeScript, Fastify, Supabase, Groq, and Gemini Vision. It uses a per-phone FIFO queue, micro-agents, and sends 8:00 PM parent digests—you can try it on WhatsApp (+91 78298 57220)!"
            elif any(k in user_lower for k in ["maya", "voice", "livekit", "webrtc", "receptionist"]):
                reply = "Maya is my real-time full-duplex WebRTC Voice AI clinic receptionist built with LiveKit Agents, Silero VAD, Groq Whisper, Cartesia Sonic-3, and SQLite. It achieves 0.89s–1.81s turn latency, <3ms guardrails, and a 100% pass rate—try the live demo at https://maya-ai-voice-receptionist.vercel.app/!"
            elif any(k in user_lower for k in ["project", "argus", "careerwise", "story generator"]):
                reply = "I've shipped 11+ projects! Key highlights include Masterji (WhatsApp Socratic AI tutor), Maya (real-time WebRTC Voice AI clinic receptionist), CareerWise (merged into Ed Donner's 250k+ student repo PR #485), and Argus (GitHub Actions AI security bot)."
            elif is_lead_intent(user_msg):
                reply = "Thank you so much for sharing your contact info! I'm excited about the opportunity and will reach out to you directly as requested. Looking forward to discussing the role!"
            elif any(k in user_lower for k in ["skill", "stack", "python", "langgraph"]):
                reply = "My core tech stack includes Python, LLM Evals, RAG, LangGraph, Flutter/Dart, FastAPI, TensorFlow, PyTorch, OpenCV, Docker, C++, and SQL."
            else:
                reply = "Hello there! I'm Mahesh Dindur, welcome to my website! I'm a CS & AI/ML Engineer specializing in Agentic AI microservices, QA testing pipelines, and Flutter mobile apps. How can I help you today?"

            diag = {
                "key_present": bool(groq_api_key),
                "error": api_err if api_err else "GROQ_API_KEY not found in environment"
            }
            self.send_json_response({"reply": reply, "source": "fallback", "debug": diag})

        except Exception as e:
            self.send_json_response({"error": str(e), "reply": "Hello there! I'm Mahesh Dindur. How can I help you today?"}, status_code=500)

    def send_json_response(self, data, status_code=200):
        self.send_response(status_code)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Access-Control-Allow-Origin', '*')
        self.end_headers()
        self.wfile.write(json.dumps(data).encode('utf-8'))
