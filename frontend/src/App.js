import React, { useCallback, useMemo, useState, useEffect } from 'react';
import ReactFlow, { Background, Controls, MiniMap, useNodesState, useEdgesState, addEdge, ConnectionLineType, ReactFlowProvider, Handle, Position } from 'reactflow';
import 'reactflow/dist/style.css';

const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data.text || '');
  const vars = (text.match(/\{\{([^}]+)\}\}/g) || []).map(m => m.slice(2,-2));

  useEffect(() => {
    window.saveNodeData?.(id, { ...data, text });
  }, [text]);

  return (
    <div style={{
      padding: 12, background: 'linear-gradient(135deg, #f59e0b, #d97706)',
      color: 'white', borderRadius: 12, minWidth: 160, boxShadow: '0 4px 20px rgba(245,158,11,0.3)'
    }}>
      <Handle type="target" position={Position.Left} id={`${id}-in`} />
      <textarea value={text} onChange={e => setText(e.target.value)}
        style={{width: '100%', height: 80, background: 'rgba(255,255,255,0.1)', 
                border: 'none', borderRadius: 6, color: 'white', resize: 'vertical'}}
        placeholder="Text... use {{var}} for variables" />
      {vars.length > 0 && <div style={{fontSize: 10}}>Vars: {vars.join(',')}</div>}
      <Handle type="source" position={Position.Right} id={`${id}-out`} />
    </div>
  );
};

function FlowContent() {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  const onAddNode = useCallback((type) => {
    setNodes(nds => nds.concat({
      id: `${type}-${Date.now()}`,
      type,
      data: { label: type.toUpperCase() },
      position: { x: Math.random() * 400, y: Math.random() * 400 }
    }));
  }, [setNodes]);

  const onConnect = useCallback((params) => setEdges(eds => addEdge(params, eds)), []);

  //  NODE ABSTRACTION 
  const nodeTypes = useMemo(() => ({
    input: ({data}) => <SimpleNode label={data.label} color="#10b981"/>,
    llm: ({data}) => <SimpleNode label={data.label} color="#3b82f6"/>,
    output: ({data}) => <SimpleNode label={data.label} color="#ef4444"/>,
    text: TextNode,  // text node logics
    math: ({data}) => <SimpleNode label={data.label} color="#8b5cf6"/>,
    delay: ({data}) => <SimpleNode label={data.label} color="#f59e0b"/>,
    filter: ({data}) => <SimpleNode label={data.label} color="#059669"/>,
    merge: ({data}) => <SimpleNode label={data.label} color="#7c3aed"/>,
    debug: ({data}) => <SimpleNode label={data.label} color="#6b7280"/>
  }), []);

  const onSubmit = useCallback(async () => {
    //  Backend integration
    const response = await fetch('http://127.0.0.1:8000/pipelines/parse', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({nodes, edges})
    });
    const result = await response.json();
    alert(`✅ Analysis Complete!\nNodes: ${result.num_nodes}\nEdges: ${result.num_edges}\nDAG: ${result.is_dag ? '✅ YES' : '❌ NO'}`);
  }, [nodes, edges]);

  const SimpleNode = ({label, color}) => (
    <div style={{
      padding: 16, minWidth: 140, height: 80, background: color,
      color: 'white', borderRadius: 12, display: 'flex', alignItems: 'center',
      justifyContent: 'center', fontWeight: 600, boxShadow: `0 4px 20px ${color}20`,
      border: `2px solid ${color}`
    }}>
      {label}
      <Handle type="source" position={Position.Right} style={{right: -8, background: 'white'}} />
      <Handle type="target" position={Position.Left} style={{left: -8, background: 'white'}} />
    </div>
  );

  return (
    <div style={{width: '100vw', height: '100vh'}}>
      {/* STYLING */}
      <div style={{
        position: 'absolute', top: 20, left: 20, zIndex: 1000,
        background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(20px)',
        padding: 24, borderRadius: 20, boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
      }}>
        <div style={{fontSize: 18, fontWeight: 700, marginBottom: 16, color: '#1f2937'}}>
          🚀 Node Palette 
        </div>
        {['input','llm','text','output','math','delay','filter','merge','debug'].map(type => (
          <button key={type} onClick={()=>onAddNode(type)}
            style={{
              display: 'block', width: '100%', marginBottom: 8, padding: 12,
              background: 'linear-gradient(135deg, #4f46e5, #7c3aed)', color: 'white',
              border: 'none', borderRadius: 12, cursor: 'pointer', fontWeight: 600
            }}
          >
            + {type.toUpperCase()}
          </button>
        ))}
      </div>

      <button onClick={onSubmit} style={{
        position: 'absolute', top: 20, right: 20, zIndex: 1000,
        padding: '16px 32px', background: 'linear-gradient(135deg, #10b981, #059669)',
        color: 'white', border: 'none', borderRadius: 16, fontSize: 16, fontWeight: 700,
        cursor: 'pointer', boxShadow: '0 8px 32px rgba(16,185,129,0.4)'
      }}>
        🎯 Submit Pipeline
      </button>

      <ReactFlow nodes={nodes} edges={edges} onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange} onConnect={onConnect} nodeTypes={nodeTypes}
        connectionLineType={ConnectionLineType.SmoothStep} fitView>
        <Background />
        <Controls />
        <MiniMap />
      </ReactFlow>
    </div>
  );
}

export default () => <ReactFlowProvider><FlowContent /></ReactFlowProvider>;



