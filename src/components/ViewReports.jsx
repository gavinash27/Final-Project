import React, { useState } from "react";

const ViewReports = () => {
  const [reports, setReports] = useState([
    {
      id: 1,
      studentName: "John Doe",
      quizTitle: "React Basics",
      score: 8,
      total: 10,
      date: "2025-11-05",
    },
    {
      id: 2,
      studentName: "Jane Smith",
      quizTitle: "Advanced JavaScript",
      score: 6,
      total: 10,
      date: "2025-11-04",
    },
    {
      id: 3,
      studentName: "Michael Johnson",
      quizTitle: "Node.js Fundamentals",
      score: 9,
      total: 10,
      date: "2025-11-02",
    },
  ]);

  return (
    <div>
      <h1>View Reports</h1>
      <h3>Assessment Performance Reports</h3>

      {reports.length === 0 ? (
        <p>No reports available.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Report ID</th>
              <th>Student Name</th>
              <th>Quiz Title</th>
              <th>Score</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((report) => {
              const status = report.score >= report.total * 0.7 ? "Passed" : "Failed";
              return (
                <tr key={report.id}>
                  <td>{report.id}</td>
                  <td>{report.studentName}</td>
                  <td>{report.quizTitle}</td>
                  <td>
                    {report.score}/{report.total}
                  </td>
                  <td>{status}</td>
                  <td>{report.date}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ViewReports;
