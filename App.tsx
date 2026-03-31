import React, { useState } from 'react';
import { analyzeCredit } from './lib/gemini';
import { CreditResponse } from './types';
import { 
  Activity, AlertCircle, ArrowRight, CheckCircle2, ChevronRight, 
  CreditCard, FileText, Info, MessageSquare, ShieldCheck, 
  TrendingUp, UploadCloud, Wallet, XCircle 
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';

const DEMO_TRANSACTIONS = `Date,Type,Amount,Balance,Description
2023-10-01,Deposit,5000,5000,Customer Payment - John
2023-10-02,Withdrawal,1000,4000,Supplier - Unga Ltd
2023-10-03,Deposit,3000,7000,Customer Payment - Mary
2023-10-05,Deposit,4500,11500,Customer Payment - Peter
2023-10-07,Withdrawal,2000,9500,Rent Payment
2023-10-10,Deposit,6000,15500,Customer Payment - Alice
2023-10-12,Withdrawal,1500,14000,Utility Bill
2023-10-15,Deposit,5500,19500,Customer Payment - Bob
2023-10-18,Withdrawal,3000,16500,Supplier - KPLC
2023-10-20,Deposit,4000,20500,Customer Payment - David`;

const DEMO_SMS = `"Confirmed. Ksh 5,000 sent to your account by John Doe on 1/10/23."
"Dear customer, your stock order from Unga Ltd has been dispatched."
"Confirmed. Ksh 3,000 sent to your account by Mary Jane on 3/10/23."
"Reminder: Your loan installment of Ksh 1,000 is due in 3 days."
"Confirmed. Ksh 4,500 sent to your account by Peter Pan on 5/10/23."
"Thank you for your payment of Ksh 1,000. Your new loan balance is Ksh 4,000."
"Confirmed. Ksh 6,000 sent to your account by Alice on 10/10/23."`;

const DEMO_PROFILE = `Business Type: Retail Shop
Age of Business: 2 years
Region: Nairobi
Phone Usage Consistency: High
Account Tenure: 3 years
Device Stability: Same device for 2 years`;

export default function App() {
  const [transactions, setTransactions] = useState('');
  const [sms, setSms] = useState('');
  const [profile, setProfile] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CreditResponse | null>(null);
  const [error, setError] = useState('');

  const handleDemoFill = () => {
    setTransactions(DEMO_TRANSACTIONS);
    setSms(DEMO_SMS);
    setProfile(DEMO_PROFILE);
  };

  const handleAnalyze = async () => {
    if (!transactions || !sms || !profile) {
      setError('Please provide all required data or use Demo Mode.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const res = await analyzeCredit(transactions, sms, profile);
      setResult(res);
    } catch (err: any) {
      setError(err.message || 'An error occurred during analysis.');
    } finally {
      setLoading(false);
    }
  };

  const parseChartData = () => {
    if (!transactions) return [];
    const lines = transactions.split('\\n').slice(1);
    return lines.map(line => {
      const [date, type, amount, balance] = line.split(',');
      return {
        date: date?.substring(5), // MM-DD
        balance: parseInt(balance, 10) || 0,
      };
    }).filter(d => !isNaN(d.balance));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <Activity size={20} />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">KwanzaCredit AI</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded-full flex items-center gap-1">
              <ShieldCheck size={14} />
              Privacy Preserving Demo
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {!result ? (
          <div className="grid md:grid-cols-2 gap-8">
            {/* Input Section */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight mb-2">Assess Creditworthiness</h2>
                <p className="text-slate-500 text-sm">
                  Upload synthetic transaction and SMS data to generate an explainable credit score.
                </p>
              </div>

              {error && (
                <div className="bg-red-50 text-red-700 p-4 rounded-xl text-sm flex items-start gap-3 border border-red-100">
                  <AlertCircle className="shrink-0 mt-0.5" size={16} />
                  <p>{error}</p>
                </div>
              )}

              <div className="space-y-4">
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <label className="font-medium text-sm flex items-center gap-2">
                      <FileText size={16} className="text-indigo-600" />
                      Transaction History (CSV)
                    </label>
                  </div>
                  <textarea
                    className="w-full h-32 p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                    placeholder="Date,Type,Amount,Balance,Description..."
                    value={transactions}
                    onChange={(e) => setTransactions(e.target.value)}
                  />
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <label className="font-medium text-sm flex items-center gap-2">
                      <MessageSquare size={16} className="text-indigo-600" />
                      Business SMS Records
                    </label>
                  </div>
                  <textarea
                    className="w-full h-32 p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                    placeholder="Paste simulated SMS messages here..."
                    value={sms}
                    onChange={(e) => setSms(e.target.value)}
                  />
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <label className="font-medium text-sm flex items-center gap-2">
                      <Info size={16} className="text-indigo-600" />
                      Profile Metadata
                    </label>
                  </div>
                  <textarea
                    className="w-full h-24 p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                    placeholder="Business Type, Region, Tenure..."
                    value={profile}
                    onChange={(e) => setProfile(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex items-center gap-4 pt-2">
                <button
                  onClick={handleDemoFill}
                  className="px-5 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  Load Demo Data
                </button>
                <button
                  onClick={handleAnalyze}
                  disabled={loading}
                  className="flex-1 px-5 py-2.5 text-sm font-medium text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-70 flex items-center justify-center gap-2 shadow-sm shadow-indigo-200"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Analyzing Signals...
                    </>
                  ) : (
                    <>
                      Generate Credit Score
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Info Panel */}
            <div className="hidden md:block">
              <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-3xl p-8 text-white h-full flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full blur-3xl opacity-20 -mr-20 -mt-20"></div>
                
                <div className="relative z-10">
                  <h3 className="text-2xl font-semibold mb-4">How it works</h3>
                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                        <UploadCloud size={20} className="text-indigo-300" />
                      </div>
                      <div>
                        <h4 className="font-medium text-indigo-100">1. Ingest Signals</h4>
                        <p className="text-sm text-slate-400 mt-1 leading-relaxed">
                          We parse raw transaction logs and extract NLP features from business SMS records without storing PII.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                        <Activity size={20} className="text-indigo-300" />
                      </div>
                      <div>
                        <h4 className="font-medium text-indigo-100">2. Feature Engineering</h4>
                        <p className="text-sm text-slate-400 mt-1 leading-relaxed">
                          The AI identifies cash flow stability, payment intent, and recurring business activity.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                        <ShieldCheck size={20} className="text-indigo-300" />
                      </div>
                      <div>
                        <h4 className="font-medium text-indigo-100">3. Explainable Scoring</h4>
                        <p className="text-sm text-slate-400 mt-1 leading-relaxed">
                          Generates a credit score with transparent "reason codes" to ensure fairness and trust.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative z-10 mt-12 p-4 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
                  <p className="text-xs text-slate-400 flex items-start gap-2">
                    <Info size={14} className="shrink-0 mt-0.5" />
                    This is a hackathon prototype. It uses synthetic data and does not make real lending decisions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Results Dashboard */
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight">Credit Assessment Result</h2>
                <p className="text-slate-500 text-sm mt-1">
                  Analysis complete. Confidence level: {(result.confidence * 100).toFixed(0)}%
                </p>
              </div>
              <button
                onClick={() => setResult(null)}
                className="px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
              >
                New Assessment
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Main Score Card */}
              <div className="md:col-span-1 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center relative overflow-hidden">
                <div className="absolute top-0 w-full h-2 bg-gradient-to-r from-emerald-400 to-indigo-500"></div>
                <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-6">Credit Score</h3>
                
                <div className="relative w-48 h-48 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="#f1f5f9" strokeWidth="8" />
                    <circle 
                      cx="50" cy="50" r="45" fill="none" 
                      stroke={result.credit_score > 70 ? "#10b981" : result.credit_score > 40 ? "#f59e0b" : "#ef4444"} 
                      strokeWidth="8" 
                      strokeDasharray={`${(result.credit_score / 100) * 283} 283`}
                      className="transition-all duration-1000 ease-out"
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="text-5xl font-bold tracking-tighter text-slate-900">{result.credit_score}</span>
                    <span className="text-sm font-medium text-slate-500 mt-1">/ 100</span>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-2">
                  <span className="text-sm text-slate-500">Risk Band:</span>
                  <span className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full ${
                    result.risk_band === 'Low' ? 'bg-emerald-100 text-emerald-700' :
                    result.risk_band === 'Medium' ? 'bg-amber-100 text-amber-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {result.risk_band}
                  </span>
                </div>
              </div>

              {/* Summary & Loan Limit */}
              <div className="md:col-span-2 grid grid-rows-2 gap-6">
                <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-center">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center shrink-0">
                      <Wallet className="text-indigo-600" size={24} />
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-1">Suggested Loan Limit</h3>
                      <div className="text-3xl font-bold text-slate-900">
                        {result.loan_limit_suggestion.currency} {result.loan_limit_suggestion.min.toLocaleString()} - {result.loan_limit_suggestion.max.toLocaleString()}
                      </div>
                      <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                        {result.summary_for_user}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
                  <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <TrendingUp size={16} />
                    Cash Flow Trend
                  </h3>
                  <div className="h-32 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={parseChartData()}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                        <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                        <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} width={40} />
                        <Tooltip 
                          contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                          labelStyle={{color: '#64748b', fontSize: '12px', marginBottom: '4px'}}
                        />
                        <Line type="monotone" dataKey="balance" stroke="#4f46e5" strokeWidth={3} dot={{r: 4, strokeWidth: 2}} activeDot={{r: 6}} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>

            {/* Explainability Section */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <CheckCircle2 className="text-emerald-500" size={20} />
                  Key Driving Factors
                </h3>
                <div className="space-y-4">
                  {result.top_reasons.map((reason, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                      <div className={`mt-0.5 shrink-0 ${reason.impact === 'positive' ? 'text-emerald-500' : 'text-amber-500'}`}>
                        {reason.impact === 'positive' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
                      </div>
                      <div>
                        <h4 className="font-medium text-sm text-slate-900">{reason.feature}</h4>
                        <p className="text-sm text-slate-600 mt-1">{reason.explanation}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                {result.alerts.length > 0 && (
                  <div className="bg-amber-50 rounded-3xl p-6 border border-amber-100">
                    <h3 className="text-lg font-semibold text-amber-900 mb-4 flex items-center gap-2">
                      <AlertCircle className="text-amber-600" size={20} />
                      Risk Alerts
                    </h3>
                    <ul className="space-y-3">
                      {result.alerts.map((alert, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-amber-800">
                          <XCircle size={16} className="shrink-0 mt-0.5 text-amber-500" />
                          {alert}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="bg-indigo-50 rounded-3xl p-6 border border-indigo-100">
                  <h3 className="text-lg font-semibold text-indigo-900 mb-2 flex items-center gap-2">
                    <ArrowRight className="text-indigo-600" size={20} />
                    Next Best Action
                  </h3>
                  <p className="text-sm text-indigo-800 leading-relaxed">
                    {result.next_best_action}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
