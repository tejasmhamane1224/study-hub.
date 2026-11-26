import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, BookOpen, Scale, AlertTriangle, ArrowLeft, Lock, FileText, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Legal = () => {
  return (
    <div className="min-h-screen bg-[#070709] text-slate-200 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Navigation back */}
        <div className="mb-8 flex items-center justify-between">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-white px-3 py-1.5 rounded-full bg-white/5 border border-white/10 transition-colors"
          >
            <ArrowLeft size={14} /> Back to Dashboard
          </Link>
          <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full flex items-center gap-1.5">
            <CheckCircle size={12} /> Last Updated: November 2026
          </span>
        </div>

        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-white/5 border border-white/10 mb-4 text-cyan-400">
            <Scale size={28} />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-3">
            Terms of Service & Privacy Policy
          </h1>
          <p className="text-sm text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Please read these terms carefully. By creating an account or uploading materials to Study Hub, you agree to these legal and operational standards.
          </p>
        </motion.div>

        {/* Quick Highlights / Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
            <div className="flex items-center gap-2 text-white font-medium text-sm mb-1">
              <Lock size={16} className="text-cyan-400" /> Private by Default
            </div>
            <p className="text-xs text-slate-400">
              Your uploaded notes and study materials are strictly scoped to your private account. They are never shared publicly or resold.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
            <div className="flex items-center gap-2 text-white font-medium text-sm mb-1">
              <AlertTriangle size={16} className="text-amber-400" /> Educational Aid
            </div>
            <p className="text-xs text-slate-400">
              AI Tutor is a study assistant. Outputs may contain errors and must always be cross-checked with primary academic sources.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
            <div className="flex items-center gap-2 text-white font-medium text-sm mb-1">
              <FileText size={16} className="text-emerald-400" /> User Ownership
            </div>
            <p className="text-xs text-slate-400">
              You must own or have permission to upload your course materials. You retain all ownership rights to your original files.
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="space-y-10 text-sm leading-relaxed text-slate-300">
          
          {/* Section 1 */}
          <section className="p-6 md:p-8 rounded-2xl bg-white/[0.02] border border-white/10">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span className="text-cyan-400 font-mono text-xs">01.</span> Terms of Service & Acceptable Use
            </h2>
            <div className="space-y-3 text-slate-400 text-xs sm:text-sm">
              <p>
                Study Hub provides students and instructors with cognitive productivity, AI-assisted document breakdown, 3D conceptual summaries, and focus management tools.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong className="text-slate-200">Eligibility:</strong> Users must be at least 13 years old (or the applicable age in your jurisdiction) to register an account.</li>
                <li><strong className="text-slate-200">Account Security:</strong> You are responsible for safeguarding your login credentials. You agree to notify us immediately of any unauthorized use of your account.</li>
                <li><strong className="text-slate-200">Prohibited Activities:</strong> You may not use Study Hub to upload harmful payloads, conduct malicious automation, attempt to reverse-engineer serverless infrastructure, or violate institutional academic integrity honor codes.</li>
              </ul>
            </div>
          </section>

          {/* Section 2 */}
          <section className="p-6 md:p-8 rounded-2xl bg-white/[0.02] border border-white/10">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span className="text-cyan-400 font-mono text-xs">02.</span> Uploaded Content & Copyright Warranty
            </h2>
            <div className="space-y-3 text-slate-400 text-xs sm:text-sm">
              <p>
                Study Hub operates strictly as a <strong className="text-slate-200">private cognitive productivity suite</strong>, not a public file-sharing portal. 
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong className="text-slate-200">User Warranty:</strong> By uploading any document (PDF, notes, lecture slides), you warrant that you either own the copyright or have lawful permission / fair-use rights to process the file for your personal supplemental study.</li>
                <li><strong className="text-slate-200">No Public Distribution:</strong> Uploaded materials are stored in isolated chunks linked exclusively to your user ID. Other students or web visitors have zero access to your documents.</li>
                <li><strong className="text-slate-200">DMCA & Takedown:</strong> If you believe any material processed on the platform infringes upon your copyright, contact our compliance contact immediately at <code className="text-cyan-300 font-mono">tejas@studyhub.internal</code> for prompt removal.</li>
              </ul>
            </div>
          </section>

          {/* Section 3 */}
          <section className="p-6 md:p-8 rounded-2xl bg-white/[0.02] border border-white/10">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span className="text-cyan-400 font-mono text-xs">03.</span> AI Output Disclaimer & Academic Limitation
            </h2>
            <div className="space-y-3 text-slate-400 text-xs sm:text-sm">
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-200 text-xs leading-relaxed">
                <strong className="font-semibold block mb-1">CRITICAL EDUCATIONAL DISCLAIMER:</strong>
                Study Hub utilizes advanced Generative Artificial Intelligence (powered by Google Gemini). Large language models can occasionally produce inaccurate statements, hallucinated facts, or flawed mathematical deductions.
              </div>
              <p>
                All AI-generated explanations, quiz keys, and video summaries are provided strictly on an <strong className="text-slate-200">"AS-IS" and "AS-AVAILABLE" basis</strong> for supplemental reference. 
              </p>
              <p>
                Study Hub disclaims all liability for academic grades, professional examinations, certifications, or decisions made based on AI output. Users are solely responsible for cross-verifying formulas and critical concepts with official textbooks and instructors.
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section className="p-6 md:p-8 rounded-2xl bg-white/[0.02] border border-white/10">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span className="text-cyan-400 font-mono text-xs">04.</span> Privacy Policy & Data Handling
            </h2>
            <div className="space-y-3 text-slate-400 text-xs sm:text-sm">
              <p>
                We believe in total transparency regarding your personal information:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong className="text-slate-200">Information We Collect:</strong> Your name, email address, cryptographically hashed passwords (via bcrypt), and study workspace data (subjects, chapters, tasks, and notes).</li>
                <li><strong className="text-slate-200">Third-Party AI Sub-processors:</strong> In order to provide AI chat, quizzes, and 3D video generation, text snippets from your uploaded study materials are transmitted securely via API to <strong className="text-slate-200">Google Gemini API</strong>. We do not sell your personal data or document contents to advertising brokers.</li>
                <li><strong className="text-slate-200">Data Deletion:</strong> You have full control over your data. Deleting a subject or chapter permanently purges its associated PDF chunks and chat history from our database.</li>
              </ul>
            </div>
          </section>

          {/* Section 5 */}
          <section className="p-6 md:p-8 rounded-2xl bg-white/[0.02] border border-white/10">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span className="text-cyan-400 font-mono text-xs">05.</span> Contact & Governing Terms
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm">
              For any privacy inquiries, data deletion requests, or copyright concerns, reach out directly to the Study Hub administration team. Continued use of the platform after updates to these terms constitutes acceptance of the modified policy.
            </p>
          </section>

        </div>

        {/* Bottom Back Button */}
        <div className="mt-12 text-center">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-black font-semibold text-xs tracking-wider uppercase hover:bg-slate-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.15)]"
          >
            <ArrowLeft size={16} /> Return to Workspace
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Legal;
