export default function ResponseBox({ response, loading, error }) {
  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!response) return null;

  return (
    <div>
      <h3>AI Response</h3>
      <p>{response}</p>
    </div>
  );
}
