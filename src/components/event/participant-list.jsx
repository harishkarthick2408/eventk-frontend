const ParticipantList = ({ participants }) => {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-100 text-slate-600">
          <tr>
            <th className="px-4 py-3 font-medium">Name</th>
            <th className="px-4 py-3 font-medium">Email</th>
          </tr>
        </thead>
        <tbody>
          {participants.map((participant) => (
            <tr key={participant._id} className="border-t border-slate-200">
              <td className="px-4 py-3 font-medium text-slate-800">{participant.name}</td>
              <td className="px-4 py-3 text-slate-600">{participant.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ParticipantList;
