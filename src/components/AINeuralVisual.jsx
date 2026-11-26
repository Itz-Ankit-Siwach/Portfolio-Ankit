import { useState } from 'react';
import { motion } from 'framer-motion';
import './AINeuralVisual.css';

export default function AINeuralVisual() {
  const [activeNode, setActiveNode] = useState(null);

  return (
    <div className="ai-visual-wrapper">
      <div className="ai-hud-card">
        <div className="ai-hud-header">
          <div className="ai-hud-dots">
            <span className="dot dot-coral" />
            <span className="dot dot-dim" />
            <span className="dot dot-dim" />
          </div>
          <div className="ai-hud-status">
            <span className="status-ping" />
            <span className="status-text">AGENTIC PIPELINE // LIVE</span>
          </div>
          <div className="ai-hud-tag">RAG · 3-STAGE</div>
        </div>

        <div className="ai-network-container">
          <svg className="ai-network-svg" viewBox="0 0 460 320" fill="none" aria-hidden="true">
            <path d="M 90 75 Q 160 115 230 160" className="synapse-path" />
            <path d="M 90 160 L 230 160" className="synapse-path active-synapse" />
            <path d="M 90 245 Q 160 205 230 160" className="synapse-path" />

            <path d="M 230 160 Q 300 115 370 105" className="synapse-path active-synapse-coral" />
            <path d="M 230 160 Q 300 205 370 215" className="synapse-path" />

            <circle r="3.5" fill="#FF6B50" className="signal-particle">
              <animateMotion path="M 90 160 L 230 160" dur="2.2s" repeatCount="indefinite" />
            </circle>
            <circle r="3" fill="#8B5CF6" className="signal-particle">
              <animateMotion path="M 90 75 Q 160 115 230 160" dur="3.1s" repeatCount="indefinite" />
            </circle>
            <circle r="3.5" fill="#FF6B50" className="signal-particle">
              <animateMotion path="M 230 160 Q 300 115 370 105" dur="2.5s" repeatCount="indefinite" />
            </circle>
            <circle r="3" fill="#F5F5F5" className="signal-particle">
              <animateMotion path="M 230 160 Q 300 205 370 215" dur="2.9s" repeatCount="indefinite" />
            </circle>
          </svg>

          <div className="nodes-overlay">
            <div className="node-col">
              <span className="col-label">01 / RETRIEVAL</span>
              <div
                className={`node-chip ${activeNode === 'rag' ? 'active' : ''}`}
                onMouseEnter={() => setActiveNode('rag')}
                onMouseLeave={() => setActiveNode(null)}
              >
                <span className="node-marker" />
                <span className="node-title">RAG Context</span>
              </div>
              <div
                className={`node-chip ${activeNode === 'vector' ? 'active' : ''}`}
                onMouseEnter={() => setActiveNode('vector')}
                onMouseLeave={() => setActiveNode(null)}
              >
                <span className="node-marker violet" />
                <span className="node-title">Pinecone VectorDB</span>
              </div>
              <div
                className={`node-chip ${activeNode === 'prompt' ? 'active' : ''}`}
                onMouseEnter={() => setActiveNode('prompt')}
                onMouseLeave={() => setActiveNode(null)}
              >
                <span className="node-marker" />
                <span className="node-title">Prompt Router</span>
              </div>
            </div>

            <div className="node-col col-center">
              <span className="col-label">02 / REASONING</span>
              <motion.div
                className="central-ai-hub"
                animate={{
                  boxShadow: [
                    '0 0 24px rgba(255, 107, 80, 0.22)',
                    '0 0 42px rgba(139, 92, 246, 0.28)',
                    '0 0 24px rgba(255, 107, 80, 0.22)',
                  ],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="hub-core-ring ring-spin" />
                <div className="hub-inner">
                  <span className="hub-name">LLM CORE</span>
                  <span className="hub-sub">Agentic Loop</span>
                </div>
              </motion.div>
            </div>

            <div className="node-col">
              <span className="col-label">03 / VALIDATION</span>
              <div
                className={`node-chip ${activeNode === 'agent' ? 'active' : ''}`}
                onMouseEnter={() => setActiveNode('agent')}
                onMouseLeave={() => setActiveNode(null)}
              >
                <span className="node-marker" />
                <span className="node-title">Schema Check</span>
              </div>
              <div
                className={`node-chip ${activeNode === 'synth' ? 'active' : ''}`}
                onMouseEnter={() => setActiveNode('synth')}
                onMouseLeave={() => setActiveNode(null)}
              >
                <span className="node-marker violet" />
                <span className="node-title">JSON Synthesis</span>
              </div>
            </div>
          </div>
        </div>

        <div className="ai-hud-footer">
          <div className="telemetry-item">
            <span className="telemetry-label">PIPELINE</span>
            <span className="telemetry-val">Analysis → Match → JSON</span>
          </div>
          <div className="telemetry-divider" />
          <div className="telemetry-item">
            <span className="telemetry-label">VALIDATION</span>
            <span className="telemetry-val accent-coral">Self-Healing (2x)</span>
          </div>
          <div className="telemetry-divider" />
          <div className="telemetry-item">
            <span className="telemetry-label">ORCHESTRATION</span>
            <span className="telemetry-val">LangChain · MCP</span>
          </div>
        </div>
      </div>
    </div>
  );
}
