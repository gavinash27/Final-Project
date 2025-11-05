import React, { useState, useEffect } from "react";

const ViewResults = () => {
  // State to store results data
  const [results, setResults] = useState([]);

  // Simulate fetching data from backend or API
  useEffect(() => {
    // Example placeholder data
    const fetchedResults = [
      { id: 1, subject: "Mathematics", score: 88, grade: "A" },
      { id: 2, subject: "Science", score: 75, grade: "B+" },
      { id: 3, subject: "English", score: 92, grade: "A+" },
    ];

    setResults(fetchedResults);
  }, []);

  return (
    <div>
      <h1>Your Results</h1>
      <p>View your performance in each subject or assessment below.</p>

      {results.length > 0 ? (
        <table border="1">
          <thead>
            <tr>
              <th>Subject</th>
              <th>Score</th>
              <th>Grade</th>
            </tr>
          </thead>
          <tbody>
            {results.map((result) => (
              <tr key={result.id}>
                <td>{result.subject}</td>
                <td>{result.score}</td>
                <td>{result.grade}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No results available.</p>
      )}
    </div>
  );
};

export default ViewResults;
