import { useEffect, useMemo, useState } from "react";
import { Activity, Cpu, Eye, Play, RotateCcw, Sparkles } from "lucide-react";
import type { ProjectItem } from "../../types/portfolio";
import { getProjectArtworkDataUrl } from "../../utils/projectTextures";

interface ProjectInteractiveStageProps {
  project: ProjectItem;
}

type StageTab = "lab" | "architecture" | "poster";

const SAMPLE_REVIEWS = [
  "Strong engineering culture, supportive AI team, and great hands-on LLM workflow ownership.",
  "Fast-paced sprints with tight deadlines, though technical mentorship and learning curve are solid.",
  "Legacy tools slow down deployments occasionally, but leadership listens to automation ideas."
];

const POSITIVE_WORDS = [
  "strong",
  "supportive",
  "great",
  "solid",
  "ownership",
  "learning",
  "good",
  "fast",
  "innovative",
  "clean"
];
const NEGATIVE_WORDS = ["slow", "tight", "legacy", "issue", "hard", "delay", "burnout", "bug"];

const CNN_ARCHITECTURES = [
  { name: "ResNet50 (Selected)", acc: 96.0, note: "Best generalization via residual skip connections" },
  { name: "DenseNet121", acc: 93.4, note: "Strong feature reuse, higher memory footprint" },
  { name: "InceptionV3", acc: 91.7, note: "Multi-scale kernel extraction on leaf textures" },
  { name: "VGG16", acc: 89.2, note: "Solid baseline, heavier parameter count" },
  { name: "Custom 4-Layer CNN", acc: 84.8, note: "Fast training, lower accuracy on subtle lesions" }
];

const YOLO_BOXES = [
  { id: "loader", label: "EXCAVATOR_LOADER", conf: 0.94, x: 14, y: 24, w: 36, h: 42 },
  { id: "haul", label: "DUMP_TRUCK_LOAD", conf: 0.89, x: 54, y: 30, w: 34, h: 38 },
  { id: "zone", label: "UNLOAD_BAY_ACTIVE", conf: 0.81, x: 26, y: 68, w: 48, h: 20 },
  { id: "helmet", label: "SAFETY_ZONE_OK", conf: 0.72, x: 74, y: 14, w: 16, h: 16 }
];

export function ProjectInteractiveStage({ project }: ProjectInteractiveStageProps) {
  const [tab, setTab] = useState<StageTab>("lab");
  const artworkUrl = useMemo(() => getProjectArtworkDataUrl(project), [project]);

  // YOLOv8 simulator state
  const [confidence, setConfidence] = useState(0.75);
  const [showBoxes, setShowBoxes] = useState(true);

  // Plant disease 5-architecture selector
  const [selectedArch, setSelectedArch] = useState(0);

  // Glassdoor NLP live analyzer
  const [reviewText, setReviewText] = useState(SAMPLE_REVIEWS[0]);

  // HireMitra / IRMA / SMTP live workflow stepper
  const [activeStep, setActiveStep] = useState(0);
  const [runningFlow, setRunningFlow] = useState(false);

  // Reset interactive state smoothly when switching projects
  useEffect(() => {
    setTab("lab");
    setConfidence(0.75);
    setShowBoxes(true);
    setSelectedArch(0);
    setActiveStep(0);
    setRunningFlow(false);
  }, [project.id]);

  // Animated workflow trace runner
  useEffect(() => {
    if (!runningFlow) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => {
        if (prev >= 3) {
          setRunningFlow(false);
          return 3;
        }
        return prev + 1;
      });
    }, 650);
    return () => window.clearInterval(timer);
  }, [runningFlow]);

  const sentimentAnalysis = useMemo(() => {
    const tokens = reviewText.toLowerCase().match(/[a-z]+/g) ?? [];
    const pos = tokens.filter((t) => POSITIVE_WORDS.includes(t));
    const neg = tokens.filter((t) => NEGATIVE_WORDS.includes(t));
    const rawScore = pos.length - neg.length;
    const polarity = rawScore > 0 ? "POSITIVE" : rawScore < 0 ? "CRITICAL" : "NEUTRAL";
    const confidencePct = Math.min(97, 68 + Math.abs(rawScore) * 9);
    const keywords = Array.from(new Set([...pos, ...neg])).slice(0, 5);
    return { polarity, confidencePct, keywords };
  }, [reviewText]);

  const architectureNodes = useMemo(() => {
    const s = project.stack;
    return [
      { step: "01", title: "INGESTION", detail: s[0] ?? "Python Input Stream" },
      { step: "02", title: "CORE ENGINE", detail: s[1] ?? "ML / LLM Processing" },
      { step: "03", title: "ORCHESTRATION", detail: s[2] ?? "REST API / Pipeline" },
      { step: "04", title: "OUTPUT & STORE", detail: s[3] ?? s[0] ?? "Analytics & Delivery" }
    ];
  }, [project.stack]);

  const renderLab = () => {
    // 1. Computer Vision YOLOv8 Detection Lab
    if (project.id === "coal-mine-detection" || project.id === "coal-mine-cv") {
      const visibleBoxes = YOLO_BOXES.filter((b) => b.conf >= confidence);
      return (
        <div className="lab-panel">
          <div className="lab-header-row">
            <span className="mono-tag">
              <Eye size={13} /> YOLOV8 INFERENCE SIMULATOR
            </span>
            <button
              type="button"
              className="lab-mini-btn"
              onClick={() => setShowBoxes((v) => !v)}
            >
              {showBoxes ? "HIDE BOXES" : "SHOW BOXES"}
            </button>
          </div>

          <div className="cv-viewport">
            <div className="cv-grid-bg" />
            <div className="cv-scene-silhouette" />
            {showBoxes &&
              visibleBoxes.map((box) => (
                <div
                  key={box.id}
                  className="cv-bbox"
                  style={{
                    left: `${box.x}%`,
                    top: `${box.y}%`,
                    width: `${box.w}%`,
                    height: `${box.h}%`
                  }}
                >
                  <span className="cv-bbox-label">
                    {box.label} {(box.conf * 100).toFixed(0)}%
                  </span>
                </div>
              ))}
          </div>

          <div className="lab-controls-block">
            <label className="lab-slider-row">
              <span className="mono-tag">CONFIDENCE THRESHOLD: {confidence.toFixed(2)}</span>
              <input
                type="range"
                min="0.5"
                max="0.95"
                step="0.01"
                value={confidence}
                onChange={(e) => setConfidence(Number(e.target.value))}
              />
            </label>
            <div className="lab-metrics-strip">
              <div>
                <span className="mono-muted">MAP@50</span>
                <strong>86.3%</strong>
              </div>
              <div>
                <span className="mono-muted">RECALL</span>
                <strong>89.0%</strong>
              </div>
              <div>
                <span className="mono-muted">PRECISION</span>
                <strong>77.1%</strong>
              </div>
              <div>
                <span className="mono-muted">DATASET</span>
                <strong>7,314 IMG</strong>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 2. Plant Disease 5-Architecture Benchmark Lab
    if (project.id === "plant-disease-cnn") {
      const current = CNN_ARCHITECTURES[selectedArch];
      return (
        <div className="lab-panel">
          <div className="lab-header-row">
            <span className="mono-tag">
              <Cpu size={13} /> 5-ARCHITECTURE BENCHMARK
            </span>
            <span className="mono-muted">TRANSFER LEARNING</span>
          </div>

          <div className="arch-bench-list">
            {CNN_ARCHITECTURES.map((arch, idx) => (
              <button
                key={arch.name}
                type="button"
                className={`arch-bench-item ${idx === selectedArch ? "is-active" : ""}`}
                onClick={() => setSelectedArch(idx)}
              >
                <div className="arch-bench-top">
                  <span>{arch.name}</span>
                  <span className="mono-tag">{arch.acc.toFixed(1)}%</span>
                </div>
                <div className="arch-bench-track">
                  <div className="arch-bench-fill" style={{ width: `${arch.acc}%` }} />
                </div>
              </button>
            ))}
          </div>

          <div className="lab-callout">
            <span className="mono-tag">MODEL OBSERVATION</span>
            <p>{current.note}</p>
          </div>
        </div>
      );
    }

    // 3. Glassdoor NLP Live Sentiment Lab
    if (project.id === "glassdoor-nlp") {
      return (
        <div className="lab-panel">
          <div className="lab-header-row">
            <span className="mono-tag">
              <Sparkles size={13} /> LIVE SENTIMENT &amp; KEYWORD LAB
            </span>
            <span className="mono-muted">100+ REVIEWS</span>
          </div>

          <div className="nlp-preset-row">
            {SAMPLE_REVIEWS.map((sample, i) => (
              <button
                key={i}
                type="button"
                className={`lab-mini-btn ${reviewText === sample ? "is-active" : ""}`}
                onClick={() => setReviewText(sample)}
              >
                SAMPLE 0{i + 1}
              </button>
            ))}
          </div>

          <textarea
            className="nlp-input"
            rows={3}
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            aria-label="Test review text for sentiment analysis"
          />

          <div className="lab-metrics-strip">
            <div>
              <span className="mono-muted">SENTIMENT</span>
              <strong>{sentimentAnalysis.polarity}</strong>
            </div>
            <div>
              <span className="mono-muted">CONFIDENCE</span>
              <strong>{sentimentAnalysis.confidencePct}%</strong>
            </div>
            <div>
              <span className="mono-muted">EXTRACTED TOKENS</span>
              <strong>
                {sentimentAnalysis.keywords.length > 0
                  ? sentimentAnalysis.keywords.join(", ").toUpperCase()
                  : "GENERAL"}
              </strong>
            </div>
          </div>
        </div>
      );
    }

    // 4. AI Workflow / API / SMTP / ERP Live Pipeline Trace
    const steps =
      project.id.includes("castwide")
        ? [
            { title: "QUEUE INGEST", detail: "Batch payload validated (up to 10,000/day)" },
            { title: "TEMPLATE RENDER", detail: "Dynamic JSON fields merged cleanly" },
            { title: "SMTP DISPATCH", detail: "Rate-paced TLS delivery & retry worker" },
            { title: "LOG & TELEMETRY", detail: "Delivery status persisted to MySQL" }
          ]
        : project.id.includes("ecse")
          ? [
              { title: "ROLE GATEWAY", detail: "Admin / Faculty / Student session auth" },
              { title: "ACADEMIC MODULE", detail: "Attendance, grading & timetable workflows" },
              { title: "FLASK REST API", detail: "Validated CRUD & report endpoints" },
              { title: "POSTGRES SYNC", detail: "Normalized relational transaction commit" }
            ]
          : [
              { title: "EVENT TRIGGER", detail: "Structured payload received via REST webhook" },
              { title: "LLM / RAG STAGE", detail: "Prompt engineering + vector context grounding" },
              { title: "API ORCHESTRATION", detail: "Synced across 25+ third-party integrations" },
              { title: "AUTOMATED ACTION", detail: "Workflow completed & state logged in Python" }
            ];

    return (
      <div className="lab-panel">
        <div className="lab-header-row">
          <span className="mono-tag">
            <Activity size={13} /> INTERACTIVE EXECUTION TRACE
          </span>
          <button
            type="button"
            className="lab-mini-btn is-active"
            onClick={() => {
              setActiveStep(0);
              setRunningFlow(true);
            }}
          >
            {runningFlow ? (
              <>
                <RotateCcw size={12} /> RUNNING...
              </>
            ) : (
              <>
                <Play size={12} /> RUN TRACE
              </>
            )}
          </button>
        </div>

        <div className="workflow-trace-list">
          {steps.map((s, idx) => {
            const isCurrent = idx === activeStep;
            const isDone = idx < activeStep;
            return (
              <button
                key={s.title}
                type="button"
                className={`workflow-trace-step ${isCurrent ? "is-current" : ""} ${
                  isDone ? "is-done" : ""
                }`}
                onClick={() => {
                  setRunningFlow(false);
                  setActiveStep(idx);
                }}
              >
                <span className="mono-tag">0{idx + 1}</span>
                <div>
                  <strong>{s.title}</strong>
                  <p>{s.detail}</p>
                </div>
                <span className="trace-status-dot" />
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="interactive-stage-shell">
      <div className="stage-tab-bar" role="tablist" aria-label="Case study visual mode">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "lab"}
          className={`stage-tab-btn ${tab === "lab" ? "is-active" : ""}`}
          onClick={() => setTab("lab")}
        >
          INTERACTIVE LAB
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "architecture"}
          className={`stage-tab-btn ${tab === "architecture" ? "is-active" : ""}`}
          onClick={() => setTab("architecture")}
        >
          ARCHITECTURE
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "poster"}
          className={`stage-tab-btn ${tab === "poster" ? "is-active" : ""}`}
          onClick={() => setTab("poster")}
        >
          POSTER ART
        </button>
      </div>

      {tab === "lab" && renderLab()}

      {tab === "architecture" && (
        <div className="lab-panel">
          <div className="lab-header-row">
            <span className="mono-tag">SYSTEM DATA FLOW</span>
            <span className="mono-muted">{project.year}</span>
          </div>
          <div className="arch-flow-grid">
            {architectureNodes.map((node) => (
              <div key={node.step} className="arch-flow-node">
                <span className="mono-tag">STAGE {node.step}</span>
                <strong>{node.title}</strong>
                <p>{node.detail}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "poster" && (
        <div className="case-study-visual">
          <img src={artworkUrl} alt={project.title} />
        </div>
      )}
    </div>
  );
}
