/* ====== EDIT YOUR CONTENT HERE ====== */
/* Formspree: paste your form ID in place of YOUR_FORM_ID */
var FORM_URL='https://formspree.io/f/xnpdwbee'; /* paste your Formspree form ID here */

/* ---------- data: projects drive the project cards AND the skills panel ---------- */
var COL={py:'#2ff5d6',ml:'#bda4ff',db:'#ffc857',web:'#6ab7ff',os:'#ff8f6b'};
var PROJECTS=[
 {n:'ADIRA: AI Document Intelligence & Research Agent',cat:'LLM agent · RAG',isNew:true,
  pts:['Document question-answering with file and page citations.','Gemini API for embeddings, generation and multi-step agent reasoning.','Agent with web search, calculator and file-reader tools.','Streamlit chat with streaming replies and Pydantic-validated extraction.'],
  tools:[['Python','py'],['LangChain','ml'],['pypdf','py'],['ChromaDB','db'],['Gemini API','ml'],['Streamlit','web'],['Pydantic','py']]},
 {n:'AI-Log Analyzer',cat:'Anomaly detection',
  d:'Reads Linux system logs and uses Isolation Forest to detect suspicious activity and raise alerts.',
  tools:[['Python','py'],['Scikit-learn','ml'],['Isolation Forest','ml'],['Linux','os']]},
 {n:'Document → Alpaca Dataset Converter',cat:'LLM data pipeline',
  d:'Turns uploaded documents into structured Alpaca-format datasets for LLM fine-tuning.',
  tools:[['Python','py'],['FastAPI','web'],['Next.js','web'],['Supabase','db'],['Gemini API','ml']]},
 {n:'MedShop',cat:'Inventory system',
  d:'Flask inventory system for medical shops with stock tracking and low-stock monitoring.',
  tools:[['Python','py'],['Flask','web'],['SQLAlchemy','db'],['SQLite','db']]},
 {n:'Workout Log App',cat:'Web app',
  d:'Flask app with user authentication and exercise history tracking.',
  tools:[['Python','py'],['Flask','web']]}
];
var GROUPS=[
 ['Data & Analysis',['Python','Pandas','NumPy','SQL']],
 ['Machine Learning',['Scikit-learn','Isolation Forest','Gemini API','LangChain']],
 ['Databases',['SQLite','SQLAlchemy','Supabase','ChromaDB']],
 ['Backend & Apps',['FastAPI','Flask','Next.js','Streamlit','Pydantic','pypdf']],
 ['Linux & Cloud',['Linux','AWS','Ansible']]
];
