import { askAI } from "../services/aiService";

function PromptForm() {
  return (
    <div>
      <h2>Prompt Form</h2>
      <input placeholder="Type something..." />
      <button>Ask AI</button>
    </div>
  );
}

export default PromptForm;
