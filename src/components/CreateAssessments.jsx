import React, { useState } from "react";

const CreateAssessments = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [questions, setQuestions] = useState([
    { id: 1, question: "", options: ["", "", "", ""], correctAnswer: "" },
  ]);

  const handleQuestionChange = (index, value) => {
    const updatedQuestions = [...questions];
    updatedQuestions[index].question = value;
    setQuestions(updatedQuestions);
  };

  const handleOptionChange = (qIndex, optIndex, value) => {
    const updatedQuestions = [...questions];
    updatedQuestions[qIndex].options[optIndex] = value;
    setQuestions(updatedQuestions);
  };

  const handleCorrectAnswerChange = (index, value) => {
    const updatedQuestions = [...questions];
    updatedQuestions[index].correctAnswer = value;
    setQuestions(updatedQuestions);
  };

  const addQuestion = () => {
    const newQuestion = {
      id: questions.length + 1,
      question: "",
      options: ["", "", "", ""],
      correctAnswer: "",
    };
    setQuestions([...questions, newQuestion]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({
      title,
      description,
      questions,
    });
    alert("Assessment created successfully!");
    setTitle("");
    setDescription("");
    setQuestions([{ id: 1, question: "", options: ["", "", "", ""], correctAnswer: "" }]);
  };

  return (
    <div>
      <h1>Create Assessments</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Assessment Title:</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Description:</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <h3>Questions</h3>
        {questions.map((q, qIndex) => (
          <div key={q.id}>
            <label>Question {q.id}:</label>
            <input
              type="text"
              value={q.question}
              onChange={(e) => handleQuestionChange(qIndex, e.target.value)}
              required
            />

            <div>
              {q.options.map((option, optIndex) => (
                <div key={optIndex}>
                  <label>Option {optIndex + 1}:</label>
                  <input
                    type="text"
                    value={option}
                    onChange={(e) =>
                      handleOptionChange(qIndex, optIndex, e.target.value)
                    }
                    required
                  />
                </div>
              ))}
            </div>

            <div>
              <label>Correct Answer:</label>
              <input
                type="text"
                value={q.correctAnswer}
                onChange={(e) =>
                  handleCorrectAnswerChange(qIndex, e.target.value)
                }
                required
              />
            </div>
          </div>
        ))}

        <button type="button" onClick={addQuestion}>
          Add Another Question
        </button>

        <div>
          <button type="submit">Create Assessment</button>
        </div>
      </form>
    </div>
  );
};

export default CreateAssessments;
