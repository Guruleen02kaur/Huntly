import { useEffect, useState } from "react";
import API from "./api";
import JobCard from "./components/JobCard";

function App() {
  const [jobs, setJobs] = useState([]);

  const fetchJobs = async () => {
    const res = await API.get("/jobs");
    setJobs(res.data);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Huntly Dashboard 🚀</h1>

      {jobs.map((job) => (
        <JobCard key={job.id} job={job} refresh={fetchJobs} />
      ))}
    </div>
  );
}

export default App;