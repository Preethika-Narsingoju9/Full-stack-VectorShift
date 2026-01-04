# VectorShift Technical Assessment - Preethika

## Complete workflow ✅

**Part 1: Node Abstraction**
- `SimpleNode` base reused 9x
- 5 NEW nodes: `math`, `delay`, `filter`, `merge`, `debug`

**Part 2: Modern Styling**  
- Glassmorphism + gradients
- Hover animations + shadows
- Responsive toolbar

**Part 3: Text Node Logic**
- Dynamic textarea resize
- `{{variable}}` → auto input handles
- Real-time variable preview

**Part 4: Backend Integration**
- FastAPI `/pipelines/parse`
- NetworkX DAG validation
- CORS-enabled fetch + alert

## Quick Start (90 seconds)
```bash
# Backend  
cd backend && pip install -r requirements.txt && python main.py
# → http://127.0.0.1:8000/docs

# Frontend
cd frontend && npm install && npm start
# → localhost:3000 → 9 nodes + Analyze

##Files (minimal)
text
frontend/src/     → [Google Drive link - Phase 2]
backend/main.py   → FastAPI + NetworkX
backend/requirements.txt

##Demo Flow
Node palette (+5 new types)
TextNode → "Hello {{input}}" → handles appear
Connect pipeline → ANALYZE → Backend response
Swagger UI validation
Production-ready | Self-contained | 300 LOC


## **Your folder structure now:**
VectorShift-Assessment/
├── frontend/
│ └── src/ → Google Drive link (3 files)
├── backend/
│ ├── main.py
│ └── requirements.txt
├── README.md 
└── [no junk files].