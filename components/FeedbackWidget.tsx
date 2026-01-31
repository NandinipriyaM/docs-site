"use client";
import { useState } from "react";

export default function FeedbackWidget() {
  const [text, setText] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (text.trim() === "") {
      setError("Please enter feedback first.");
      return;
    }

    setError("");
    setSubmitted(true);
  }

  if (submitted) {
    return <p data-testid="feedback-thanks">Thanks for the feedback!</p>;
  }

  return (
    <form onSubmit={handleSubmit} data-testid="feedback-widget">
      <textarea
        data-testid="feedback-input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter your feedback"
        rows={3}
        style={{ width: "100%", border: "1px solid #ccc", padding: "8px" }}
      />
      {error && (
        <p style={{ color: "red" }} data-testid="feedback-error">
          {error}
        </p>
      )}
      <button
        type="submit"
        data-testid="feedback-submit"
        style={{ marginTop: "8px", padding: "6px 12px" }}
      >
        Submit Feedback
      </button>
    </form>
  );
}
