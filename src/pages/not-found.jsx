import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-lg bg-white p-10 text-center shadow">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="text-slate-600">The page you are looking for does not exist.</p>
      <Link to="/" className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
        Go Home
      </Link>
    </div>
  );
};

export default NotFound;
