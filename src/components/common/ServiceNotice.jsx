import { useServices } from "../../context/useServices";

export default function ServiceNotice() {
  const { services, loading, error, retry } = useServices();
  const style = "mb-6 text-center text-[#081B33] dark:text-slate-200";
  if (loading) return <p className={style} role="status">Loading services…</p>;
  if (error) return (
    <div className={style} role="alert">
      {services.length ? "Could not refresh services. Showing the last available list." : "Services are temporarily unavailable."}
      <button type="button" onClick={retry} className="ml-3 font-semibold underline underline-offset-4 cursor-pointer">
        Try again
      </button>
    </div>
  );
  return services.length ? null : <p className={style} role="status">No services have been published yet.</p>;
}
