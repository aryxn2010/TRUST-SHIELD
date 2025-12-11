import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { 
  Shield, MessageSquare, FileText, CreditCard, Activity, Globe, 
  AlertTriangle, Lock, Eye, CheckCircle, Clock, IndianRupee, 
  ScanEye, FileWarning, ShieldCheck, ShieldAlert, Upload, Search, 
  X, Send 
} from 'lucide-react';

// ==========================================
// 1. ANALYZER COMPONENT (Text/Message Scan)
// ==========================================
const Analyzer = () => {
  const [input, setInput] = useState('');
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleScan = async () => {
    setLoading(true);
    const formData = new FormData();
    if (input) formData.append('text', input);
    if (file) formData.append('file', file);

    try {
      const response = await axios.post('http://localhost:8000/api/v1/scan', formData);
      setResult(response.data);
    } catch (error) {
      console.error("Scan failed", error);
    }
    setLoading(false);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto bg-slate-900 text-white rounded-xl shadow-2xl border border-slate-700">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <ShieldCheck className="text-blue-400" /> TrustShield Analyzer
      </h2>

      <div className="space-y-4 mb-8">
        <textarea 
          className="w-full bg-slate-800 border border-slate-600 rounded p-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
          rows="4"
          placeholder="Paste suspicious text or message here..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        
        <div className="flex gap-4 items-center">
          <label className="flex items-center gap-2 cursor-pointer bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded transition">
            <Upload size={18} />
            <span className="text-sm">Upload Screenshot</span>
<input 
  type="file" 
  className="hidden" 
  accept="image/*,application/pdf" 
  onChange={(e) => setFile(e.target.files[0])} 
/>
          </label>
          <button 
            onClick={handleScan}
            disabled={loading}
            className="ml-auto bg-blue-600 hover:bg-blue-500 px-6 py-2 rounded font-semibold flex items-center gap-2 transition"
          >
            {loading ? 'Scanning...' : <><Search size={18} /> Analyze Safety</>}
          </button>
        </div>
        {file && <div className="text-xs text-green-400">File attached: {file.name}</div>}
      </div>

      {result && (
        <div className="animate-fade-in space-y-6">
          <div className={`p-4 rounded-lg border-l-4 ${
            result.trust_score > 80 ? 'bg-green-900/30 border-green-500' : 'bg-red-900/30 border-red-500'
          }`}>
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold">{result.gemini_analysis.verdict}</h3>
                <p className="text-sm opacity-80">{result.gemini_analysis.warning}</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">{result.trust_score}</div>
                <div className="text-xs uppercase tracking-wider">Trust Score</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-800 p-4 rounded border border-slate-700">
              <h4 className="font-semibold text-blue-300 mb-2">AI Technical Analysis</h4>
              <ul className="text-sm space-y-2">
                <li><span className="text-slate-400">Spam Probability:</span> {(result.technical_analysis.spam_probability * 100).toFixed(2)}%</li>
                <li><span className="text-slate-400">Language:</span> {result.technical_analysis.language}</li>
                <li><span className="text-slate-400">Entities Found:</span> {result.technical_analysis.entities_detected}</li>
              </ul>
            </div>
            <div className="bg-slate-800 p-4 rounded border border-slate-700">
              <h4 className="font-semibold text-purple-300 mb-2">Gemini Insight</h4>
              <div className="text-sm space-y-2">
                <p><span className="text-slate-400">Tone:</span> {result.gemini_analysis.tone_analysis}</p>
                <p><span className="text-slate-400">Fraud Path:</span> {result.gemini_analysis.fraud_path}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ==========================================
// 2. URL SCANNER COMPONENT
// ==========================================
// ==========================================
// 2. URL SCANNER COMPONENT (DEEP AUDIT UI)
// ==========================================
const UrlScanner = () => {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState([]);

  const addLog = (msg) => setLogs(prev => [...prev, `> ${msg}`]);

  const handleScan = async () => {
    setLoading(true);
    setLogs([]);
    setResult(null);
    
    addLog("Initializing Ruthless Auditor...");
    addLog(`Targeting: ${url}`);
    
    // UI Simulation logs (real logs would come from websocket)
    setTimeout(() => addLog("Tracing Redirects & Popups..."), 1000);
    setTimeout(() => addLog("Capturing Evidence (Screenshot)..."), 2000);
    setTimeout(() => addLog("Auditing Links & Footer Claims..."), 3000);
    setTimeout(() => addLog("Running Gemini 2.5 Forensics..."), 4500);

    try {
      const response = await fetch(`http://localhost:8000/api/v1/scan-url?url=${encodeURIComponent(url)}`, { method: 'POST' });
      const data = await response.json();
      setResult(data);
      addLog("Audit Complete.");
    } catch (e) {
      addLog("Error connecting to server.");
    }
    setLoading(false);
  };

  return (
    <div className="p-6 bg-slate-900 text-white rounded-xl border border-slate-700">
      <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><Globe className="text-blue-400"/> Website Investigator</h2>

      <div className="flex gap-2 mb-6">
        <input 
          type="text" 
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://suspected-link.com"
          className="flex-1 bg-slate-800 border border-slate-600 rounded px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button 
          onClick={handleScan}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-500 px-6 py-2 rounded font-bold transition"
        >
          {loading ? 'Scanning...' : 'Scan URL'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* LOGS PANEL */}
        <div className="bg-black font-mono text-sm p-4 rounded h-full min-h-[16rem] overflow-y-auto border border-slate-800 text-green-400 shadow-inner">
          {logs.map((log, i) => <div key={i}>{log}</div>)}
          {loading && <div className="animate-pulse">_</div>}
        </div>

        {/* RESULTS PANEL */}
        {result && (
            <div className="col-span-1 md:col-span-2 lg:col-span-1 bg-slate-800 p-6 rounded border border-slate-700 flex flex-col gap-6 animate-fade-in">
                
                {/* 1. TOP HEADER: VERDICT & SCORE */}
                <div className="flex flex-col gap-4">
                    <div className="relative w-full">
                        <img src={result.screenshot_url} alt="Site Scan" className="w-full h-40 object-cover rounded-lg border-2 border-slate-600 shadow-xl" />
                        <div className="absolute top-2 right-2 bg-black/80 px-3 py-1 rounded text-xs font-bold text-white border border-slate-500">
                            AI Vision: {result.visual_ai.layout_type}
                        </div>
                    </div>

                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className={`text-2xl font-bold ${
                                result.gemini_analysis.verdict === 'SAFE' ? 'text-green-400' : 'text-red-500'
                            }`}>
                                {result.gemini_analysis.verdict}
                            </h3>
                            <div className="flex items-center gap-2 mt-1 text-xs">
                                <span className="text-slate-400">Age: {result.domain_data.creation_date?.substring(0,10) || "Unknown"}</span>
                                <span className="text-slate-600">|</span>
                                <span className="text-slate-400">Org: {result.domain_data.org || "Hidden"}</span>
                            </div>
                        </div>
                        <div className="text-center bg-slate-900 px-4 py-2 rounded-lg border border-slate-700">
                            <div className={`text-3xl font-bold ${result.risk_score > 50 ? 'text-red-500' : 'text-green-500'}`}>
                                {result.risk_score}
                            </div>
                            <div className="text-[10px] uppercase text-slate-500 font-bold">Risk Score</div>
                        </div>
                    </div>

                    {/* Red Flags Chips */}
                    <div className="flex flex-wrap gap-2">
                        {result.gemini_analysis.red_flags?.map((flag, i) => (
                            <span key={i} className="bg-red-900/30 text-red-400 px-2 py-1 rounded text-xs border border-red-800 flex items-center gap-1">
                                <AlertTriangle size={12}/> {flag}
                            </span>
                        ))}
                         {result.gemini_analysis.legitimacy_checks?.map((check, i) => (
                            <span key={i} className={`px-2 py-1 rounded text-xs border flex items-center gap-1 ${
                                check.status === 'PASS' ? 'bg-green-900/30 text-green-400 border-green-800' : 'bg-yellow-900/30 text-yellow-400 border-yellow-800'
                            }`}>
                                {check.status === 'PASS' ? <CheckCircle size={12}/> : <FileWarning size={12}/>} 
                                {check.check}: {check.status}
                            </span>
                        ))}
                    </div>
                </div>
                
                {/* 2. THE DEEP AUDIT REPORT */}
                <div className="bg-slate-900 rounded-lg p-4 border border-slate-700 shadow-inner">
    <h4 className="text-sm font-bold text-blue-400 mb-2 flex items-center gap-2">
        <FileText size={16}/> Forensic Summary
    </h4>
    {/* ADD 'whitespace-pre-wrap' TO PRESERVE NEW LINES */}
    <div className="text-slate-300 text-xs whitespace-pre-wrap leading-relaxed">
        {result.gemini_analysis.audit_report}
    </div>
</div>

            </div>
        )}
      </div>
    </div>
  );
};
// ==========================================
// 3. PAYMENT ANALYZER (DATA FUSION MODE)
// ==========================================
// ==========================================
// 3. PAYMENT ANALYZER (CLEAN & DEDUPLICATED)
// ==========================================
const PaymentAnalyzer = () => {
  const [amount, setAmount] = useState('');
  const [recipient, setRecipient] = useState('');
  const [file, setFile] = useState(null);
  const [userQuery, setUserQuery] = useState('');
  const [sourceContext, setSourceContext] = useState('unknown');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleScan = async () => {
    setLoading(true);
    const formData = new FormData();
    if (amount) formData.append('amount', amount);
    if (recipient) formData.append('recipient', recipient);
    if (sourceContext) formData.append('source_context', sourceContext);
    if (userQuery) formData.append('user_query', userQuery);
    if (file) formData.append('file', file);

    try {
      const response = await axios.post('http://localhost:8000/api/v1/analyze-payment', formData);
      setResult(response.data);
    } catch (error) {
      console.error("Payment scan failed", error);
    }
    setLoading(false);
  };

  const isFormValid = file || (recipient && amount) || (userQuery.length > 5);

  return (
    <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* LEFT COLUMN: INPUTS */}
      <div className="bg-slate-900 p-6 rounded-xl border border-slate-700 shadow-xl">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <CreditCard className="text-blue-400" /> Transaction Simulator
        </h2>
        
        <div className="space-y-4">
          
          {/* STEP 1: Evidence Upload */}
          <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-600 border-dashed">
            <label className="text-sm text-blue-300 mb-2 block font-bold">Step 1: Evidence (Screenshot / QR)</label>
            <div className="flex items-center gap-2">
              <label className="flex-1 cursor-pointer bg-blue-600 hover:bg-blue-500 text-white transition rounded p-3 flex items-center justify-center gap-2 font-bold shadow-lg">
                <Upload size={18} />
                {file ? "File Selected" : "Upload Image"}
                <input type="file" className="hidden" onChange={(e) => setFile(e.target.files[0])} />
              </label>
              {file && (
                <button onClick={() => setFile(null)} className="text-red-400 p-3 bg-slate-800 rounded hover:bg-slate-700">
                    <X size={18} />
                </button>
              )}
            </div>
            {file && <div className="text-xs text-green-400 mt-2 text-center">Analysing: {file.name}</div>}
          </div>

          {/* STEP 2: User Query */}
          <div>
            <label className="text-sm text-slate-400 mb-1 block">Step 2: Specific Concern</label>
            <textarea 
              value={userQuery}
              onChange={(e) => setUserQuery(e.target.value)}
              placeholder="e.g. 'Is this a fake refund link?' or 'Does the time match the transaction?'"
              className="w-full bg-slate-800 border border-slate-600 rounded p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none text-sm h-20"
            />
          </div>

          {/* STEP 3: Manual Inputs */}
          <div className="opacity-100 transition-opacity duration-300">
              <div className="mb-4">
                  <label className="text-sm text-slate-400 mb-1 block">Where did you receive this?</label>
                  <select 
                      value={sourceContext}
                      onChange={(e) => setSourceContext(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-600 rounded p-3 text-white outline-none cursor-pointer hover:border-blue-500 transition"
                  >
                      <option value="unknown">Select Source...</option>
                      <option value="friend">Friend / Family (Personal)</option>
                      <option value="merchant">Shop / Official Merchant</option>
                      <option value="olx">OLX / Facebook Marketplace</option>
                      <option value="telegram">Telegram / WhatsApp (Stranger)</option>
                      <option value="sms">SMS / Email Link</option>
                  </select>
              </div>

              <div className="mb-4">
                <label className="text-sm text-slate-400 mb-1 block">Recipient UPI / Link / IBAN</label>
                <input 
                  type="text" 
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  placeholder="e.g. 9876543210@ybl"
                  className="w-full bg-slate-800 border border-slate-600 rounded p-3 text-white outline-none focus:border-blue-500"
                />
              </div>
              
              <div>
                <label className="text-sm text-slate-400 mb-1 block">Amount (INR)</label>
                <div className="relative">
                  <IndianRupee size={18} className="absolute left-3 top-3.5 text-slate-500"/>
                  <input 
                    type="number" 
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="5000"
                    className="w-full bg-slate-800 border border-slate-600 rounded p-3 pl-10 text-white outline-none font-mono text-lg"
                  />
                </div>
              </div>
          </div>

          <button 
            onClick={handleScan}
            disabled={!isFormValid || loading}
            className={`w-full py-3 rounded-lg font-bold transition mt-4 shadow-lg flex justify-center items-center gap-2 
              ${!isFormValid || loading 
                ? 'bg-slate-700 text-slate-500 cursor-not-allowed opacity-50' 
                : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white'
              }`}
          >
            {loading ? 'Analyzing Forensics...' : <><Search size={18}/> Analyze Evidence</>}
          </button>
          
          {/* Optional: Add a helper text to explain why button is disabled */}
          {!isFormValid && (
             <div className="text-xs text-red-400 text-center mt-2 animate-pulse">
                ⚠️ Please upload an Image (Step 1) OR ask a Question (Step 2) to enable analysis.
             </div>
          )}

        </div>
      </div>

      {/* RIGHT COLUMN: RESULTS */}
      <div className="space-y-6">
        {result ? (
          <div className="animate-fade-in space-y-4">
            <div className={`p-6 rounded-xl border-l-4 shadow-lg ${
              result.data.trust_score > 85 ? 'bg-green-900/20 border-green-500' : 'bg-red-900/20 border-red-500'
            }`}>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold text-white">{result.data.verdict}</h3>
                  <p className="text-slate-400 text-sm mt-1">{result.data.explanation}</p>
                </div>
                <div className="text-center">
                  <div className={`text-4xl font-bold ${result.data.trust_score > 85 ? 'text-green-400' : 'text-red-400'}`}>
                    {result.data.trust_score}%
                  </div>
                  <div className="text-xs uppercase tracking-wider text-slate-500">Trust Score</div>
                </div>
              </div>
            </div>

            <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
              <h4 className="font-semibold text-slate-300 mb-3 border-b border-slate-700 pb-2 flex items-center gap-2">
                <ScanEye size={16} className="text-purple-400"/> Forensic Findings
              </h4>
              
              {result.data.visual_evidence?.length > 0 ? (
                 <ul className="space-y-2">
                   {result.data.visual_evidence.map((item, i) => (
                     <li key={i} className="flex items-start gap-2 text-sm text-slate-300 bg-slate-900/50 p-2 rounded">
                        <AlertTriangle size={14} className="text-yellow-500 mt-1 shrink-0"/> {item}
                     </li>
                   ))}
                 </ul>
              ) : (
                <div className="text-green-400 text-sm flex items-center gap-2">
                    <CheckCircle size={16} /> No visual manipulation detected.
                </div>
              )}
            </div>
            
            {result.data.logic_flaws?.length > 0 && (
                <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                    <h4 className="font-semibold text-slate-300 mb-2 text-sm">Risk Factors</h4>
                    <ul className="list-disc pl-5 text-sm text-red-300">
                         {result.data.logic_flaws.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                </div>
            )}
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-slate-500 border-2 border-dashed border-slate-800 rounded-xl bg-slate-900/30 p-8 text-center">
            <ScanEye size={48} className="mb-4 opacity-50"/>
            <p className="font-bold">Ready for Analysis</p>
            <p className="text-sm mt-2">Upload proof, enter details, or ask questions.</p>
          </div>
        )}
      </div>
    </div>
  );
};
// 4. DOCUMENT FORENSICS COMPONENT
// ==========================================
// REPLACE THE ENTIRE 'DocumentForensics' COMPONENT WITH THIS:

// [REPLACE THE ENTIRE DocumentForensics COMPONENT]

// REPLACE THE ENTIRE DocumentForensics COMPONENT
const DocumentForensics = () => {
  const [file, setFile] = useState(null);
  const [userQuery, setUserQuery] = useState("");
  const [analysisResult, setAnalysisResult] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [textContent, setTextContent] = useState(null);
  const [viewMode, setViewMode] = useState('original'); 
  const [loading, setLoading] = useState(false);
  const [scanStep, setScanStep] = useState("");
  const canvasRef = useRef(null);

  // --- PROGRESS LOADER ---
  useEffect(() => {
    if (!loading) { setScanStep(""); return; }
    const steps = ["Reading File...", "Checking Signatures...", "AI Forensic Scan...", "Verifying Query...", "Finalizing..."];
    let stepIndex = 0;
    setScanStep(steps[0]);
    const interval = setInterval(() => { stepIndex++; if (stepIndex < steps.length) setScanStep(steps[stepIndex]); }, 1200);
    return () => clearInterval(interval);
  }, [loading]);

  // --- FILE SELECT ---
  const handleFileSelect = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;
    
    setFile(selectedFile);
    setAnalysisResult(null);
    setTextContent(null);
    setUserQuery(""); 
    
    // Setup Previews
    setPreviewUrl(URL.createObjectURL(selectedFile));

    // FIX: Expanded Regex to include jsx, tsx, ts, env, ini, yaml, etc.
    const isText = selectedFile.type.startsWith('text/') || 
                   selectedFile.name.match(/\.(php|js|jsx|ts|tsx|py|html|css|scss|json|xml|md|txt|csv|log|ini|yaml|yml|conf|sh|bat|sql)$/i);
    
    if (isText) {
        const reader = new FileReader();
        reader.onload = (e) => setTextContent(e.target.result);
        reader.readAsText(selectedFile);
    }
  };

  // --- TRIGGER SCAN ---
  const runAnalysis = async () => {
    if (!file) return;
    setLoading(true);
    
    const formData = new FormData();
    formData.append('file', file);
    formData.append('user_query', userQuery);

    try {
        constHvresponse = await axios.post('http://localhost:8000/api/v1/analyze', formData);
        setAnalysisResult(response.data);
    } catch (error) {
        // console.error(error); // Optional: Log error for debugging
        // alert("Scan Failed: Server Error"); // Optional: Alert user
    }
    setLoading(false);
  };

  // --- CANVAS RENDER (Only for Overlays) ---
  useEffect(() => {
    if (!analysisResult || !canvasRef.current || viewMode === 'original') return;
    
    constLxcanvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const img = new Image();
    img.src = (viewMode === 'heatmap' && analysisResult.forensics.tamper_heatmap) ? analysisResult.forensics.tamper_heatmap : previewUrl;
    img.crossOrigin = "Anonymous";
    
    img.onload = () => {
        const parent = canvas.parentElement;
        if(parent) {
            const scale = Math.min(1, parent.clientWidth / img.width);
            canvas.width = img.width * scale;
            canvas.height = img.height * scale;
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        }
    };
  }, [analysisResult, viewMode, previewUrl]);

  return (
    <div className="bg-slate-900 text-white p-6 rounded-xl border border-slate-700 min-h-[600px] flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <ScanEye className="text-purple-400"/> Document Inspector
        </h2>
        
        {/* TOP CONTROLS */}
        {file && !loading && !analysisResult && (
             <button onClick={runAnalysis} className="bg-blue-600 hover:bg-blue-500 px-6 py-2 rounded font-bold animate-pulse">
                 Run Analysis &rarr;
             </button>
        )}
        {analysisResult && (
            <div className="flex gap-2 bg-slate-800 p-1 rounded-lg">
                <button onClick={() => setViewMode('original')} className={`px-3 py-1 text-sm rounded ${viewMode==='original' ? 'bg-blue-600' : 'hover:bg-slate-700'}`}>Original</button>
                <button onClick={() => setViewMode('heatmap')} className={`px-3 py-1 text-sm rounded ${viewMode==='heatmap' ? 'bg-red-600' : 'hover:bg-slate-700'}`}>Heatmap</button>
                <label className="px-3 py-1 text-sm rounded hover:bg-slate-700 cursor-pointer border-l border-slate-600 ml-2">
                    New Scan
                    <input type="file" className="hidden" onChange={handleFileSelect} />
                </label>
            </div>
        )}
      </div>

      {!file ? (
          // 1. UPLOAD ZONE
          <div className="flex-1HPborder-2 border-dashed border-slate-700 rounded-xl flex flex-col items-center justify-center text-slate-500 hover:bg-slate-800/30Hvtransition-colors cursor-pointer relative">
               <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleFileSelect} />
               <div className="bg-slate-800 p-4 rounded-full mb-4"><Upload size={32} className="text-blue-400"/></div>
               <p className="text-lg font-bold text-slate-300">Drop file to scan</p>
               <p className="text-sm">PDF, Images, Scripts, Text</p>
          </div>
      ) : loading ? (
          // 2. LOADING
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6">
              <ScanEye className="text-blue-400 animate-pulse" size={64}/>
              <h3 className="text-xl font-bold text-white animate-pulse">{scanStep}</h3>
          </div>
      ) : !analysisResult ? (
          // 3. PRE-SCAN: PREVIEW & PROMPT INPUT
          <div className="flex flex-col h-full gap-6">
              <div className="flex-1 bg-black/30 rounded-lg overflow-hidden flex items-center justify-center border border-slate-700 relative">
                  {file.type === 'application/pdf' ? (
                      <embed src={previewUrl} className="w-full h-full"/>
                  ) : textContent ? (
                      // FIX: Ensure pre tag takes full space and handles overflow correctly
                      <div className="absolute inset-0 p-4 overflow-auto">
                        <pre className="text-xs text-green-400 font-mono whitespace-pre-wrap">{textContent}</pre>
                      </div>
                  ) : (
                      <img src={previewUrl} className="max-h-[400px] object-contain shadow-xl rounded-lg"/>
                  )}
              </div>
              
              <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                  <label className="block text-sm font-bold text-blue-300 mb-2">Specific Concern (Optional)</label>
                  <div className="flex gap-4">
                      <input 
                        type="text" 
                        value={userQuery}
                        onChange={(e) => setUserQuery(e.target.value)}
                        placeholder="e.g. 'Is the date edited?', 'Is this script malicious?', 'Check for hidden text'"
                        className="flex-1 bg-slate-900 border border-slate-600 rounded px-4 py-3 outline-none focus:border-blue-500 text-sm"
                        onKeyPress={(e) => e.key === 'Enter' &&HVrunAnalysis()}
                      />
                      <button onClick={runAnalysis} className="bg-blue-600 hover:bg-blue-500 px-8 rounded font-bold transition">
                          Analyze
                      </button>
                  </div>
              </div>
          </div>
      ) : (
          // 4. RESULTS
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
                {/* PREVIEW */}
                <div className="lg:col-span-8 bg-black/50 rounded-lg border border-slate-600 flex flex-col overflow-hidden relative min-h-[500px]">
                    {file.type === 'application/pdf' ? (
                        <embed src={previewUrl} className="w-full h-full"/>
                    ) : textContent ? (
                         // FIX: Ensure result view also handles text correctly
                        <div className="absolute inset-0 p-4 overflow-auto">
                            <pre className="text-xs text-green-400 font-mono whitespace-pre-wrap">{textContent}</pre>
                        </div>
                    ) : (
                     <div className="flex items-center justify-center p-4 h-full">
                        {viewMode === 'original' ? 
                            <img src={previewUrl} className="max-w-full max-h-full object-contain shadow-2xl rounded" /> :
                            <canvas ref={canvasRef} className="max-w-full max-h-full object-contain shadow-2xl"/>
                        }
                     </div>
                    )}
                </div>

                {/* REPORT */}
                <div className="lg:col-span-4 space-y-4 overflow-y-auto max-h-[600px] pr-2">
                    <div className={`p-6 rounded-xl border-l-8 shadow-lg ${
                        analysisResult.content_analysis.verdict === 'MALICIOUS' ? 'bg-red-900/20 border-red-500' :
                        analysisResult.trust_score < 60 ? 'bg-yellow-900/20 border-yellow-500' : 'bg-green-900/20 border-green-500'
                    }`}>
                        <h2 className="text-3xl font-bold">{analysisResult.trust_score}</h2>
                        <div className="mt-1 text-xs uppercase font-bold opacity-70">Trust Score</div>
                    </div>

                    <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                         <h4 className="font-bold text-blue-400 mb-2 flex items-center gap-2"><FileText size={16}/> Forensics Report</h4>
                         {analysisResult.input_query && (
                             <div className="mb-3 pb-3 border-b border-slate-700 text-xs">
                                 <span className="text-slate-500 block mb-1">Your Question:</span>
                                 <span className="italic text-white">"{analysisResult.input_query}"</span>
                             </div>
                         )}
                         <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">{analysisResult.content_analysis.reasoning}</p>
                    </div>
                </div>
          </div>
      )}
    </div>
  );
};
// ==========================================
// 5. CHAT ASSISTANT COMPONENT
// ==========================================
const ChatAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'system', text: 'Hi! I am TrustShield AI. Ask me about any risk.' }
  ]);
  const [input, setInput] = useState('');

  const sendMessage = async () => {
    if (!input.trim()) return;
    const newMsgs = [...messages, { role: 'user', text: input }];
    setMessages(newMsgs);
    setInput('');

    setTimeout(() => {
        setMessages([...newMsgs, { 
            role: 'system', 
            text: 'I am analyzing that risk based on your current session data...' 
        }]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="bg-slate-900 border border-slate-700 w-80 h-96 rounded-xl shadow-2xl flex flex-col mb-4 overflow-hidden">
            <div className="bg-blue-600 p-3 font-bold flex justify-between">
                <span>TrustShield Assistant</span>
                <X size={18} className="cursor-pointer" onClick={() => setIsOpen(false)} />
            </div>
            <div className="flex-1 p-3 overflow-y-auto space-y-3">
                {messages.map((m, i) => (
                    <div key={i} className={`p-2 rounded text-sm ${m.role === 'user' ? 'bg-blue-600 ml-8' : 'bg-slate-700 mr-8'}`}>
                        {m.text}
                    </div>
                ))}
            </div>
            <div className="p-2 border-t border-slate-700 flex gap-2">
                <input 
                    className="flex-1 bg-slate-800 rounded px-2 text-sm outline-none text-white"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder="Ask a question..."
                />
                <button onClick={sendMessage} className="bg-blue-500 p-2 rounded hover:bg-blue-400"><Send size={14}/></button>
            </div>
        </div>
      )}
      
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-blue-600 hover:bg-blue-500 text-white p-4 rounded-full shadow-lg transition transform hover:scale-105"
      >
        <MessageSquare size={24} />
      </button>
    </div>
  );
};

// ==========================================
// 6. HELPER & MAIN DASHBOARD COMPONENT
// ==========================================

const NavButton = ({ icon: Icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
      active ? 'bg-blue-600/20 text-blue-400 border border-blue-600/30' : 'hover:bg-slate-800 text-slate-400'
    }`}
  >
    <Icon size={18} />
    <span className="font-medium">{label}</span>
  </button>
);
const SimplePieChart = ({ data }) => {
  const [safe, susp, danger] = data;
  const total = safe + susp + danger || 1;
  
  // Calculate slice circles (SVG dasharray trick)
  const getOffset = (val) => (val / total) * 100;
  const safeP = getOffset(safe);
  const suspP = getOffset(susp);
  const dangerP = getOffset(danger);

  return (
    <div className="relative w-48 h-48 flex items-center justify-center">
      <svg viewBox="0 0 32 32" className="w-full h-full transform -rotate-90">
        {/* Danger Slice (Red) */}
        <circle r="16" cx="16" cy="16" fill="transparent" stroke="#ef4444" strokeWidth="32" strokeDasharray={`${dangerP} 100`} />
        {/* Suspicious Slice (Yellow) */}
        <circle r="16" cx="16" cy="16" fill="transparent" stroke="#eab308" strokeWidth="32" strokeDasharray={`${suspP} 100`} strokeDashoffset={-dangerP} />
        {/* Safe Slice (Green) */}
        <circle r="16" cx="16" cy="16" fill="transparent" stroke="#22c55e" strokeWidth="32" strokeDasharray={`${safeP} 100`} strokeDashoffset={-(dangerP + suspP)} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="text-2xl font-bold text-white">{total}</span>
        <span className="text-[10px] text-slate-400">ANALYZED</span>
      </div>
    </div>
  );
};
const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [systemHealth, setSystemHealth] = useState(98);
  
  // [ADD THIS] State for Dashboard Stats
  const [stats, setStats] = useState({ 
    total_scans: 0, threats_detected: 0, safe_scans: 0, pie_data: [0,0,0], recent_activity: [] 
});

useEffect(() => {
    if (activeTab === 'overview') {
        axios.get('http://localhost:8000/api/v1/overview-stats')
             .then(res => setStats(res.data))
             .catch(console.error);
    }
}, [activeTab]);
  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans relative">
      
      {/* HEADER */}
      <header className="bg-slate-900 border-b border-slate-800 p-4 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Shield size={24} className="text-white" />
            </div>
            <h1 className="text-xl font-bold">TrustShield <span className="text-blue-500">AI</span></h1>
          </div>
          <div className="h-10 w-10 rounded-full flex items-center justify-center font-bold border-2 border-green-500 text-green-500">
             {systemHealth}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* SIDEBAR */}
        <nav className="lg:col-span-2 space-y-2">
          <NavButton icon={Shield} label="Overview" active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} />
          <NavButton icon={MessageSquare} label="Message Scan" active={activeTab === 'messages'} onClick={() => setActiveTab('messages')} />
          <NavButton icon={FileText} label="Documents" active={activeTab === 'documents'} onClick={() => setActiveTab('documents')} />
          <NavButton icon={Globe} label="URL Scanner" active={activeTab === 'urls'} onClick={() => setActiveTab('urls')} />
          <NavButton icon={CreditCard} label="Payments" active={activeTab === 'payments'} onClick={() => setActiveTab('payments')} />
        </nav>

        {/* MAIN CONTENT */}
        <section className="lg:col-span-10">
          
          {activeTab === 'overview' && (
  <div className="space-y-6 animate-fade-in">
    {/* 1. ANALYTICS ROW */}
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
       
       {/* A. PIE CHART SECTION */}
       <div className="md:col-span-4 bg-slate-900 border border-slate-700 p-6 rounded-xl flex flex-col items-center justify-center shadow-lg">
          <h3 className="text-slate-400 font-bold mb-4 self-start flex items-center gap-2">
             <Activity size={18}/> Threat Distribution
          </h3>
          <SimplePieChart data={stats.pie_data} />
          <div className="flex gap-4 mt-6 text-xs font-bold">
             <div className="flex items-center gap-1"><div className="w-3 h-3 bg-green-500 rounded-full"/> SAFE</div>
             <div className="flex items-center gap-1"><div className="w-3 h-3 bg-yellow-500 rounded-full"/> SUSPICIOUS</div>
             <div className="flex items-center gap-1"><div className="w-3 h-3 bg-red-500 rounded-full"/> THREATS</div>
          </div>
       </div>

       {/* B. METRICS GRID */}
       <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          
          {/* Metric 1: Total Threads Analyzed */}
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 flex flex-col justify-between">
             <div className="bg-blue-900/30 w-12 h-12 rounded-lg flex items-center justify-center text-blue-400 mb-4">
                <Search size={24} />
             </div>
             <div>
                <div className="text-3xl font-bold text-white">{stats.total_scans}</div>
                <div className="text-xs text-slate-400 uppercase font-bold tracking-wider">Threads Analyzed</div>
             </div>
          </div>

          {/* Metric 2: Threats Detected (Red) */}
          <div className="bg-slate-800 p-6 rounded-xl border border-red-900/30 flex flex-col justify-between relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-10"><AlertTriangle size={64}/></div>
             <div className="bg-red-900/30 w-12 h-12 rounded-lg flex items-center justify-center text-red-400 mb-4">
                <ShieldAlert size={24} />
             </div>
             <div>
                <div className="text-3xl font-bold text-red-400">{stats.threats_detected}</div>
                <div className="text-xs text-red-300/70 uppercase font-bold tracking-wider">Threats Detected</div>
             </div>
          </div>

          {/* Metric 3: Safe Threads (Green) */}
          <div className="bg-slate-800 p-6 rounded-xl border border-green-900/30 flex flex-col justify-between">
             <div className="bg-green-900/30 w-12 h-12 rounded-lg flex items-center justify-center text-green-400 mb-4">
                <ShieldCheck size={24} />
             </div>
             <div>
                <div className="text-3xl font-bold text-green-400">{stats.safe_scans}</div>
                <div className="text-xs text-green-300/70 uppercase font-bold tracking-wider">Non-Threats (Safe)</div>
             </div>
          </div>
       </div>
    </div>

    {/* 2. RECENT LOGS TABLE */}
    <div className="bg-slate-900 border border-slate-700 rounded-xl overflow-hidden">
       <div className="p-4 border-b border-slate-700 bg-slate-800/50">
          <h3 className="font-bold text-white flex items-center gap-2"><Clock size={16}/> Live Analysis Log</h3>
       </div>
       <table className="w-full text-left text-sm text-slate-400">
          <thead className="bg-slate-950 text-xs uppercase font-bold text-slate-500">
             <tr>
                <th className="p-4">Time</th>
                <th className="p-4">Module</th>
                <th className="p-4">Verdict</th>
                <th className="p-4">Details</th>
             </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
             {stats.recent_activity.map((log, i) => (
                <tr key={i} className="hover:bg-slate-800/50 transition">
                   <td className="p-4 font-mono text-xs">{log.timestamp}</td>
                   <td className="p-4"><span className="bg-slate-800 px-2 py-1 rounded text-xs border border-slate-600">{log.type}</span></td>
                   <td className="p-4">
                      <span className={`px-2 py-1 rounded text-xs font-bold ${
                         ['SAFE', 'REAL', 'LEGIT'].includes(log.verdict) ? 'text-green-400 bg-green-900/20' : 
                         ['DANGEROUS', 'MALICIOUS'].includes(log.verdict) ? 'text-red-400 bg-red-900/20' : 'text-yellow-400 bg-yellow-900/20'
                      }`}>
                         {log.verdict}
                      </span>
                   </td>
                   <td className="p-4 truncate max-w-xs">{log.details}</td>
                </tr>
             ))}
             {stats.recent_activity.length === 0 && (
                <tr><td colSpan="4" className="p-8 text-center opacity-50">System Initialized. Waiting for data...</td></tr>
             )}
          </tbody>
       </table>
    </div>
  </div>
)}
        {/* ... (Keep other tabs) ... */}
        {activeTab === 'messages' && <Analyzer />}
        {activeTab === 'documents' && <DocumentForensics />}
        {activeTab === 'urls' && <UrlScanner />}
        {activeTab === 'payments' && <PaymentAnalyzer />}

      </section>
      </main>

      <ChatAssistant />
    </div>
  );
};

export default Dashboard;