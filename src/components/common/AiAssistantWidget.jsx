import { useState, useEffect, useRef } from "react";
import {
  Sparkles,
  X,
  Send,
  Calculator,
  MessageSquareText,
  Loader2,
  Bot,
  Clock,
} from "lucide-react";
import { API_BASE_URL } from "../../config/api";

const formatInr = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN")}`;

const quickPrompts = [
  "Construction rate per sq ft?",
  "How long does a duplex take?",
  "What services do you offer?",
];

const AiAssistantWidget = () => {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState("chat");
  const [backendStatus, setBackendStatus] = useState(null);
  const [input, setInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! I'm the Perfect Building Construction AI Advisor powered by our Spring Boot backend. Ask about costs, timelines, approvals, or try the Cost Estimator tab.",
      provider: "READY",
    },
  ]);

  const [estimateForm, setEstimateForm] = useState({
    projectType: "Residential Construction",
    areaSqFt: 1500,
    floors: 2,
    qualityTier: "STANDARD",
    location: "Danapur, Patna",
  });
  const [estimateLoading, setEstimateLoading] = useState(false);
  const [estimateResult, setEstimateResult] = useState(null);
  const [estimateError, setEstimateError] = useState("");
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    fetch(`${API_BASE_URL}/api/v1/health`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("Offline"))))
      .then((data) => setBackendStatus(data))
      .catch(() => setBackendStatus(null));
  }, [open]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const sendMessage = async (textOverride) => {
    const trimmed = (textOverride ?? input).trim();
    if (!trimmed || chatLoading) return;

    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setChatLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/api/v1/ai/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.reply,
          provider: data.provider,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Could not reach the Spring Boot backend at http://localhost:8080. Start the backend server or call us at +91 92294 51145.",
          provider: "OFFLINE",
        },
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  const handleEstimate = async (e) => {
    e.preventDefault();
    setEstimateLoading(true);
    setEstimateError("");
    try {
      const res = await fetch(`${API_BASE_URL}/api/v1/ai/estimate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...estimateForm,
          areaSqFt: Number(estimateForm.areaSqFt),
          floors: Number(estimateForm.floors),
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setEstimateResult(data);
    } catch {
      setEstimateError(
        "Backend unreachable at http://localhost:8080. Make sure the Spring Boot server is running.",
      );
    } finally {
      setEstimateLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open PBC AI Construction Advisor"
          className="group flex items-center gap-2.5 bg-[#081B33] hover:bg-[#F4B400] text-white hover:text-[#081B33] border-2 border-[#F4B400] rounded-full px-5 py-3.5 shadow-2xl transition-all duration-300 cursor-pointer font-semibold text-sm"
        >
          <Sparkles size={18} className="text-[#F4B400] group-hover:text-[#081B33]" />
          <span>AI Advisor</span>
        </button>
      ) : (
        <div className="w-[340px] sm:w-[390px] h-[520px] max-h-[82vh] bg-white dark:bg-[#0F213B] rounded-2xl shadow-2xl border border-gray-200 dark:border-white/15 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-[#081B33] text-white px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#F4B400] text-[#081B33] flex items-center justify-center shrink-0">
                <Bot size={20} />
              </div>
              <div>
                <p className="font-bold text-sm leading-tight">
                  PBC AI Construction Advisor
                </p>
                <p className="text-[11px] text-gray-300 flex items-center gap-1.5 mt-0.5">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      backendStatus ? "bg-green-400" : "bg-amber-400"
                    }`}
                  />
                  {backendStatus
                    ? `API Online · ${backendStatus.aiProvider}`
                    : "Checking Spring Boot API..."}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close AI Advisor"
              className="p-1.5 rounded-lg hover:bg-white/10 text-gray-300 hover:text-white cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          {/* Tabs */}
          <div className="grid grid-cols-2 border-b border-gray-200 dark:border-white/10 bg-[#F8FAFC] dark:bg-[#081B33] text-xs font-semibold">
            <button
              type="button"
              onClick={() => setTab("chat")}
              className={`py-2.5 flex items-center justify-center gap-1.5 cursor-pointer transition border-b-2 ${
                tab === "chat"
                  ? "border-[#F4B400] text-[#081B33] dark:text-white bg-white dark:bg-[#0F213B]"
                  : "border-transparent text-gray-500 dark:text-slate-400 hover:text-[#081B33] dark:hover:text-white"
              }`}
            >
              <MessageSquareText size={14} />
              AI Chat
            </button>
            <button
              type="button"
              onClick={() => setTab("estimate")}
              className={`py-2.5 flex items-center justify-center gap-1.5 cursor-pointer transition border-b-2 ${
                tab === "estimate"
                  ? "border-[#F4B400] text-[#081B33] dark:text-white bg-white dark:bg-[#0F213B]"
                  : "border-transparent text-gray-500 dark:text-slate-400 hover:text-[#081B33] dark:hover:text-white"
              }`}
            >
              <Calculator size={14} />
              Cost Estimator
            </button>
          </div>

          {/* Chat Tab */}
          {tab === "chat" ? (
            <>
              <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F8FAFC] dark:bg-[#0B1628]">
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${
                      msg.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-5 shadow-sm ${
                        msg.role === "user"
                          ? "bg-[#081B33] dark:bg-[#F4B400] text-white dark:text-[#081B33] rounded-br-sm"
                          : "bg-white dark:bg-[#0F213B] text-[#081B33] dark:text-slate-100 border border-gray-200 dark:border-white/10 rounded-bl-sm"
                      }`}
                    >
                      <p>{msg.text}</p>
                      {msg.provider && msg.provider !== "READY" && (
                        <p className="text-[10px] text-gray-400 mt-1">
                          Source: {msg.provider}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
                {chatLoading && (
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Loader2 size={14} className="animate-spin text-[#F4B400]" />
                    Thinking...
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              <div className="px-3 pt-2 pb-1 flex gap-1.5 overflow-x-auto bg-white dark:bg-[#0F213B] border-t border-gray-100 dark:border-white/10">
                {quickPrompts.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="text-[11px] whitespace-nowrap px-2.5 py-1 rounded-full bg-gray-100 dark:bg-white/10 hover:bg-[#F4B400]/20 text-[#081B33] dark:text-slate-100 transition cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage();
                }}
                className="p-3 bg-white dark:bg-[#0F213B] flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about costs, plans, timelines..."
                  className="flex-1 border border-gray-300 dark:border-white/15 bg-white dark:bg-[#0A192F] text-[#081B33] dark:text-white dark:placeholder:text-slate-400 rounded-xl px-3 py-2 text-xs outline-none focus:border-[#F4B400]"
                />
                <button
                  type="submit"
                  disabled={chatLoading || !input.trim()}
                  aria-label="Send message"
                  className="bg-[#F4B400] hover:bg-[#081B33] hover:text-white text-[#081B33] p-2.5 rounded-xl transition cursor-pointer disabled:opacity-50"
                >
                  <Send size={15} />
                </button>
              </form>
            </>
          ) : (
            /* Cost Estimator Tab */
            <div className="flex-1 overflow-y-auto p-4 bg-[#F8FAFC] dark:bg-[#0B1628] space-y-4">
              <form onSubmit={handleEstimate} className="space-y-3 bg-white dark:bg-[#0F213B] p-3.5 rounded-xl border border-gray-200 dark:border-white/10">
                <div>
                  <label className="text-[11px] font-semibold text-gray-600 dark:text-slate-300 block mb-1">
                    Project Type
                  </label>
                  <select
                    value={estimateForm.projectType}
                    onChange={(e) =>
                      setEstimateForm((p) => ({ ...p, projectType: e.target.value }))
                    }
                    className="w-full border border-gray-300 dark:border-white/15 rounded-lg px-2.5 py-2 text-xs bg-white dark:bg-[#0A192F] text-[#081B33] dark:text-white outline-none focus:border-[#F4B400]"
                  >
                    <option>Residential Construction</option>
                    <option>Commercial Construction</option>
                    <option>Interior Design</option>
                    <option>Renovation &amp; Remodeling</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="text-[11px] font-semibold text-gray-600 dark:text-slate-300 block mb-1">
                      Area / Floor (Sq.Ft.)
                    </label>
                    <input
                      type="number"
                      min={200}
                      max={200000}
                      value={estimateForm.areaSqFt}
                      onChange={(e) =>
                        setEstimateForm((p) => ({ ...p, areaSqFt: e.target.value }))
                      }
                      className="w-full border border-gray-300 dark:border-white/15 bg-white dark:bg-[#0A192F] text-[#081B33] dark:text-white rounded-lg px-2.5 py-2 text-xs outline-none focus:border-[#F4B400]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-gray-600 dark:text-slate-300 block mb-1">
                      Floors
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={estimateForm.floors}
                      onChange={(e) =>
                        setEstimateForm((p) => ({ ...p, floors: e.target.value }))
                      }
                      className="w-full border border-gray-300 dark:border-white/15 bg-white dark:bg-[#0A192F] text-[#081B33] dark:text-white rounded-lg px-2.5 py-2 text-xs outline-none focus:border-[#F4B400]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="text-[11px] font-semibold text-gray-600 dark:text-slate-300 block mb-1">
                      Quality Tier
                    </label>
                    <select
                      value={estimateForm.qualityTier}
                      onChange={(e) =>
                        setEstimateForm((p) => ({ ...p, qualityTier: e.target.value }))
                      }
                      className="w-full border border-gray-300 dark:border-white/15 rounded-lg px-2.5 py-2 text-xs bg-white dark:bg-[#0A192F] text-[#081B33] dark:text-white outline-none focus:border-[#F4B400]"
                    >
                      <option value="STANDARD">Standard</option>
                      <option value="PREMIUM">Premium</option>
                      <option value="LUXURY">Luxury</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-gray-600 dark:text-slate-300 block mb-1">
                      Location
                    </label>
                    <input
                      type="text"
                      value={estimateForm.location}
                      onChange={(e) =>
                        setEstimateForm((p) => ({ ...p, location: e.target.value }))
                      }
                      className="w-full border border-gray-300 dark:border-white/15 bg-white dark:bg-[#0A192F] text-[#081B33] dark:text-white rounded-lg px-2.5 py-2 text-xs outline-none focus:border-[#F4B400]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={estimateLoading}
                  className="w-full bg-[#F4B400] hover:bg-[#081B33] hover:text-white text-[#081B33] font-bold py-2.5 rounded-lg text-xs transition cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  {estimateLoading ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      Calculating...
                    </>
                  ) : (
                    <>
                      <Sparkles size={14} />
                      Generate AI Estimate
                    </>
                  )}
                </button>
              </form>

              {estimateError && (
                <div className="text-xs bg-amber-100 text-amber-800 border border-amber-200 dark:bg-amber-900/40 dark:text-amber-200 dark:border-amber-700/50 rounded-xl p-3">
                  {estimateError}
                </div>
              )}

              {estimateResult && (
                <div className="bg-white dark:bg-[#0F213B] rounded-xl border border-gray-200 dark:border-white/10 p-3.5 space-y-3">
                  <div className="bg-[#081B33] text-white rounded-lg p-3">
                    <p className="text-[11px] text-[#F4B400] font-semibold uppercase tracking-wider">
                      Estimated Budget ({estimateResult.totalBuiltUpAreaSqFt} sq.ft.)
                    </p>
                    <p className="text-base font-bold mt-1">
                      {formatInr(estimateResult.estimatedCostMinInr)} –{" "}
                      {formatInr(estimateResult.estimatedCostMaxInr)}
                    </p>
                    <p className="text-[11px] text-gray-300 flex items-center gap-1 mt-1">
                      <Clock size={12} className="text-[#F4B400]" />
                      Timeline: {estimateResult.estimatedDuration} · {estimateResult.provider}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    {estimateResult.breakdown.map((b) => (
                      <div
                        key={b.category}
                        className="flex items-center justify-between text-[11px] border-b border-gray-100 dark:border-white/10 pb-1"
                      >
                        <span className="text-gray-700 dark:text-slate-300">
                          {b.category} ({b.percentage}%)
                        </span>
                        <span className="font-semibold text-[#081B33] dark:text-white">
                          {formatInr(b.minInr)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="text-[11px] text-gray-600 dark:text-slate-300 leading-5 bg-[#F8FAFC] dark:bg-[#081B33] p-2.5 rounded-lg">
                    {estimateResult.aiAdvice}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AiAssistantWidget;
