import { useEffect, useState } from "react";
import { fetchSubmissionHistory } from "../../api/submissions";
import TalentSidebar from "../../components/talent/TalentSidebar";


const SubmissionHistory = () => {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const { data } = await fetchSubmissionHistory();
        setSubmissions(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadHistory();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case "Approved":
        return "bg-green-500";
      case "Rejected":
        return "bg-red-500";
      default:
        return "bg-yellow-500";
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <TalentSidebar/>

      <main className="ml-[240px] px-10 py-10">
        <h1 className="text-4xl font-bold">
          Submission History
        </h1>

        <p className="text-gray-400 mt-2">
          View all your previous task submissions.
        </p>

        {loading ? (
          <div className="mt-12 text-gray-400">
            Loading...
          </div>
        ) : submissions.length === 0 ? (
          <div className="mt-12 text-gray-500">
            No submission history found.
          </div>
        ) : (
          <div className="relative mt-12 ml-4 border-l border-gray-700">
            {submissions.map((submission) => (
              <div
                key={submission._id}
                className="relative mb-10 pl-8"
              >
                {/* Timeline Dot */}
                <div
                  className={`absolute -left-[7px] top-2 w-3.5 h-3.5 rounded-full ${getStatusColor(
                    submission.reviewStatus
                  )}`}
                />

                {/* Card */}
                <div className="rounded-xl border border-gray-800 bg-[#111111] p-5 hover:border-blue-500 transition">
                  <h3 className="text-lg font-semibold">
                    {submission.taskId?.title}
                  </h3>

                  <p className="mt-2 text-sm text-gray-400">
                    Submitted on{" "}
                    {new Date(
                      submission.createdAt
                    ).toLocaleDateString()}
                  </p>

                  {submission.notes && (
                    <p className="mt-3 text-gray-300">
                      {submission.notes}
                    </p>
                  )}

                  <div className="mt-4 flex items-center justify-between">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        submission.reviewStatus === "Approved"
                          ? "bg-green-500/20 text-green-400"
                          : submission.reviewStatus === "Rejected"
                          ? "bg-red-500/20 text-red-400"
                          : "bg-yellow-500/20 text-yellow-400"
                      }`}
                    >
                      {submission.reviewStatus}
                    </span>

                    {submission.fileUrl && (
                      <a
                        href={submission.fileUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-400 hover:underline text-sm"
                      >
                        View File
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default SubmissionHistory;