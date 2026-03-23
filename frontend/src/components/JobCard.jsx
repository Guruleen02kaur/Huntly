import API from "../api";

function JobCard({ job, refresh }) {
  const updateStatus = async (status) => {
    await API.patch(`/jobs/${job.id}`, { status });
    refresh();
  };

  const updateNotes = async (e) => {
    await API.patch(`/jobs/${job.id}/notes`, {
      notes: e.target.value,
    });
  };

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        marginBottom: "10px",
        borderRadius: "10px",
      }}
    >
      <h3>{job.title}</h3>
      <p>{job.company} — {job.location}</p>

      <select
        value={job.status}
        onChange={(e) => updateStatus(e.target.value)}
      >
        <option>New</option>
        <option>Applied</option>
        <option>Interview</option>
        <option>Offer</option>
        <option>Rejected</option>
      </select>

      <br /><br />

      <textarea
        placeholder="Add notes..."
        defaultValue={job.notes || ""}
        onBlur={updateNotes}
        style={{ width: "100%" }}
      />
    </div>
  );
}

export default JobCard;