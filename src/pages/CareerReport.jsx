import React from 'react';
import { useUser } from '../context/UserContext';
import { Briefcase, Download, Sparkles, TrendingUp, DollarSign } from 'lucide-react';
import html2pdf from 'html2pdf.js';
import CareerReportPDF from '../components/CareerReportPDF';

function CareerReport() {
    const { user } = useUser();
    const report = user?.aiReport;

    const downloadPDF = () => {
        const element = document.getElementById('pdf-content');
        const opt = {
            margin: 0,
            filename: `Career_Strategy_Report_${user.name.replace(/\s+/g, '_')}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: {
                scale: 2,
                useCORS: true,
                letterRendering: true,
                onclone: (clonedDoc) => {
                    // html2canvas fails on oklab/oklch colors in CSS rules (Tailwind 4 default)
                    const styleTags = clonedDoc.getElementsByTagName('style');
                    for (let i = 0; i < styleTags.length; i++) {
                        const style = styleTags[i];
                        if (style.innerHTML.includes('oklch') || style.innerHTML.includes('oklab')) {
                            style.innerHTML = style.innerHTML.replace(/[^{}]*\{[^}]*okl(ab|ch)[^}]*\}/g, '');
                        }
                    }
                }
            },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };

        // Temporarily show the PDF container for capture if needed,
        // but html2pdf/html2canvas can usually grab hidden elements if they are in the DOM
        html2pdf().set(opt).from(element).save();
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-[#ffffff] font-poppins mb-1 flex items-center gap-2">
                        <Sparkles className="text-[#F1B814]" /> AI Career Analysis
                    </h1>
                    <p className="text-[#9ca3af]">
                        Detailed analysis of your profile and future career matches.
                    </p>
                </div>
                <button
                    onClick={downloadPDF}
                    className="flex items-center gap-2 bg-secondary text-white px-5 py-2.5 rounded-xl hover:bg-accent hover:text-primary transition-colors font-medium shadow-md"
                >
                    <Download size={18} />
                    Download Career Report (PDF)
                </button>
            </div>

            <div id="report-content" className="space-y-6">
                {report?.career_matches?.map((match, idx) => (
                    <div key={idx} className="bg-[#1E293B] p-6 rounded-xl shadow-[0_10px_15px_-3px_rgba(0,0,0,0.3)]">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-2xl bg-[rgba(189,30,81,0.2)] text-[#BD1E51] flex items-center justify-center">
                                    <Briefcase size={28} />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-[#ffffff] font-poppins">{match.career}</h2>
                                    <p className="text-[#F1B814] font-semibold flex items-center gap-1">
                                        Match Score: {match.score}%
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="bg-[rgba(55,65,81,0.5)] px-4 py-2 rounded-xl flex flex-col items-center">
                                    <span className="text-xs text-[#d1d5db] font-medium uppercase tracking-wider">Demand</span>
                                    <span className="text-[#ffffff] font-bold flex items-center gap-1">
                                        <TrendingUp size={14} className="text-[#22c55e]" /> High
                                    </span>
                                </div>
                                <div className="bg-[rgba(55,65,81,0.5)] px-4 py-2 rounded-xl flex flex-col items-center">
                                    <span className="text-xs text-[#d1d5db] font-medium uppercase tracking-wider">Avg Salary</span>
                                    <span className="text-[#ffffff] font-bold flex items-center gap-1">
                                        <DollarSign size={14} className="text-[#22c55e]" /> $100k+
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <h3 className="text-lg font-bold text-[#ffffff] font-poppins mb-3">Why it matches your profile</h3>
                                <ul className="space-y-2">
                                    <li className="flex items-start gap-2">
                                        <span className="text-[#22c55e] mt-1">✔</span>
                                        <span className="text-[#d1d5db]">Strong foundation in your current field</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-[#22c55e] mt-1">✔</span>
                                        <span className="text-[#d1d5db]">Interest aligns with this career path</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-[#ef4444] mt-1">❌</span>
                                        <span className="text-[#d1d5db]">Missing hands-on experience in advanced frameworks</span>
                                    </li>
                                </ul>
                            </div>

                            <div>
                                <h3 className="text-lg font-bold text-[#ffffff] font-poppins mb-3">Required Skills</h3>
                                <div className="flex flex-wrap gap-2">
                                    {report?.skill_gap?.slice(0, 4).map((skill, sIdx) => (
                                        <span key={sIdx} className="bg-[rgba(73,11,61,0.2)] text-[#e5e7eb] border border-[rgba(73,11,61,0.3)] px-3 py-1.5 rounded-lg text-sm font-medium">
                                            {skill}
                                        </span>
                                    ))}
                                    <span className="bg-[rgba(73,11,61,0.2)] text-[#e5e7eb] border border-[rgba(73,11,61,0.3)] px-3 py-1.5 rounded-lg text-sm font-medium">
                                        Problem Solving
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Hidden PDF Layout */}
            <CareerReportPDF />
        </div>
    );
}

export default CareerReport;
