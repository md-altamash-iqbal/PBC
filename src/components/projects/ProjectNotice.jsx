export default function ProjectNotice({ loading, error, retry, projects, empty }) {
  if (loading) return <p role="status" className="mb-6">Loading projects…</p>;
  if (error) return (
    <div role="alert" className="mb-6 flex flex-wrap items-center gap-3">
      <span>{projects.length ? "Showing the last loaded projects. Refresh failed." : "Projects are temporarily unavailable."}</span>
      <button type="button" onClick={retry} className="underline underline-offset-4 font-semibold cursor-pointer">Try again</button>
    </div>
  );
  return empty ? <p role="status" className="mb-6">{empty}</p> : null;
}
