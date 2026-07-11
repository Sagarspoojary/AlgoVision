import React from 'react';
import type { QuizResult, User } from '../types';

interface ExportProps {
  user: User;
}

export const Export: React.FC<ExportProps> = ({ user }) => {
  const getQuizHistory = (): QuizResult[] => {
    return JSON.parse(localStorage.getItem('quizHistory') || '[]');
  };

  const handleExportJSON = () => {
    const data = {
      user,
      quizHistory: getQuizHistory(),
      exportedAt: new Date().toISOString(),
    };
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(data, null, 2)
    )}`;
    const link = document.createElement('a');
    link.href = jsonString;
    link.download = 'AlgoVision_Report.json';
    link.click();
  };
  
  const generateHTMLReport = () => {
    const quizHistory = getQuizHistory();
    let historyHtml = '<tr><td colspan="3" style="text-align: center; padding: 10px;">No quiz history found.</td></tr>';

    if (quizHistory.length > 0) {
      historyHtml = quizHistory.map(result => `
        <tr>
          <td style="padding: 8px; border: 1px solid #4A5568;">${new Date(result.timestamp).toLocaleString()}</td>
          <td style="padding: 8px; border: 1px solid #4A5568;">${result.score} / ${result.total}</td>
          <td style="padding: 8px; border: 1px solid #4A5568;">${((result.score / result.total) * 100).toFixed(2)}%</td>
        </tr>
      `).join('');
    }

    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>AlgoVision Learning Report</title>
        <style>
          body { font-family: sans-serif; background-color: #1A202C; color: #E2E8F0; padding: 20px; }
          .container { max-width: 800px; margin: auto; background-color: #2D3748; padding: 20px; border-radius: 8px; border: 1px solid #4A5568;}
          h1, h2 { color: #9F7AEA; border-bottom: 2px solid #6B46C1; padding-bottom: 5px;}
          table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          th, td { text-align: left; padding: 12px; border: 1px solid #4A5568; }
          th { background-color: #4A5568; }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>AlgoVision Learning Report</h1>
          <p><strong>Student Name:</strong> ${user.name}</p>
          <p><strong>Student ID:</strong> ${user.studentId}</p>
          <p><strong>Email:</strong> ${user.email}</p>
          <p><strong>Report Generated:</strong> ${new Date().toLocaleString()}</p>
          
          <h2>Quiz Performance History</h2>
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Score</th>
                <th>Percentage</th>
              </tr>
            </thead>
            <tbody>
              ${historyHtml}
            </tbody>
          </table>
        </div>
      </body>
      </html>
    `;
  };


  const handleExportHTML = () => {
    const htmlContent = generateHTMLReport();
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'AlgoVision_Report.html';
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-gray-800/50 rounded-lg border border-gray-700">
      <h2 className="text-3xl font-bold mb-6 text-center">Export Your Progress</h2>
      <p className="text-center text-gray-400 mb-8">Download a report of your learning journey and quiz results for your records.</p>
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <button
          onClick={handleExportJSON}
          className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-md transition-transform transform hover:scale-105"
        >
          Download JSON Report
        </button>
        <button
          onClick={handleExportHTML}
          className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-md transition-transform transform hover:scale-105"
        >
          Download HTML Report
        </button>
      </div>
    </div>
  );
};