
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict
import networkx as nx
import uvicorn

app = FastAPI()

# ✅ CORS FIX
app.add_middleware(
    CORSMiddleware,
    allow_origins=[ "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Pipeline(BaseModel):
    nodes: List[Dict]
    edges: List[Dict]

@app.post("/pipelines/parse")
async def parse_pipeline(pipeline: Pipeline):
    G = nx.DiGraph()
    for node in pipeline.nodes: 
        G.add_node(node.get('id', ''))
    for edge in pipeline.edges: 
        G.add_edge(edge.get('source', ''), edge.get('target', ''))
    return {
        "num_nodes": len(pipeline.nodes),
        "num_edges": len(pipeline.edges),
        "is_dag": nx.is_directed_acyclic_graph(G)
    }

if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=8000)
