import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  getPendingOrganizers,
  approveOrganizer,
  rejectOrganizer
} from "../../api/admin.api.js";
import Loader from "../../components/common/loader.jsx";
import EmptyState from "../../components/common/empty-state.jsx";

const OrganizerRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState(null);

  const loadRequests = async () => {
    try {
      const response = await getPendingOrganizers();
      setRequests(response.data.data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load requests");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleAction = async (id, action) => {
    try {
      setActionId(id);
      if (action === "approve") {
        await approveOrganizer(id);
        toast.success("Organizer approved");
      } else {
        await rejectOrganizer(id);
        toast.success("Organizer rejected");
      }
      await loadRequests();
    } catch (error) {
      toast.error(error.response?.data?.message || "Action failed");
    } finally {
      setActionId(null);
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (!requests.length) {
    return <EmptyState message="No pending requests" />;
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Organizer Requests</h1>
      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100 text-slate-600">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Email</th>
              <th className="px-4 py-3 font-medium">Applied</th>
              <th className="px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((request) => (
              <tr key={request._id} className="border-t border-slate-200">
                <td className="px-4 py-3 font-medium text-slate-800">{request.name}</td>
                <td className="px-4 py-3 text-slate-600">{request.email}</td>
                <td className="px-4 py-3 text-slate-600">
                  {new Date(request.updatedAt).toLocaleDateString()}
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleAction(request._id, "approve")}
                      disabled={actionId === request._id}
                      className="rounded-md bg-green-500 px-3 py-1 text-xs font-semibold text-white disabled:opacity-60"
                    >
                      {actionId === request._id ? "Working..." : "Approve"}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAction(request._id, "reject")}
                      disabled={actionId === request._id}
                      className="rounded-md bg-red-500 px-3 py-1 text-xs font-semibold text-white disabled:opacity-60"
                    >
                      {actionId === request._id ? "Working..." : "Reject"}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrganizerRequests;
