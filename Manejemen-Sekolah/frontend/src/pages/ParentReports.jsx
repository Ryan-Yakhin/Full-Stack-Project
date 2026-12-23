import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api";

export default function ParentReports() {
  const [parents, setParents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadReport = async () => {
    setIsLoading(true);
    setError("");

    try {
      const response = await api.get("/parents");

      if (
        !Array.isArray(response.data) ||
        !response.data.every(
          (parent) => parent && typeof parent.name === "string"
        )
      ) {
        throw new Error("Format data laporan orang tua tidak valid.");
      }

      setParents(response.data);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          requestError.message ||
          "Gagal memuat laporan orang tua."
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadReport();
  }, []);

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8">
        <h1 className="text-2xl font-bold">Laporan Orang Tua dan Siswa</h1>

        <div className="mt-6 overflow-x-auto rounded-xl bg-white shadow">
          <table className="w-full border-collapse text-left">
            <thead className="bg-slate-800 text-white">
              <tr>
                <th className="p-4">Orang Tua</th>
                <th className="p-4">Siswa</th>
                <th className="p-4">NIS</th>
                <th className="p-4">Kelas</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan="4" className="p-4 text-center text-slate-500">
                    Memuat laporan orang tua...
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan="4" className="p-4 text-center text-red-600">
                    {error}{" "}
                    <button
                      type="button"
                      onClick={loadReport}
                      className="font-semibold underline"
                    >
                      Coba lagi
                    </button>
                  </td>
                </tr>
              ) : parents.length === 0 ? (
                <tr>
                  <td colSpan="4" className="p-4 text-center text-slate-500">
                    Belum ada data laporan orang tua.
                  </td>
                </tr>
              ) : (
                parents.flatMap((parent) => {
                  const students = parent.studentIds || [];
                  const rowCount = Math.max(students.length, 1);

                  return Array.from({ length: rowCount }, (_, index) => {
                    const student = students[index];

                    return (
                      <tr
                        key={`${parent._id}-${student?._id || "no-student"}`}
                        className="border-b"
                      >
                        {index === 0 && (
                          <td
                            rowSpan={rowCount}
                            className="bg-slate-50 p-4 font-semibold align-top"
                          >
                            {parent.name}
                          </td>
                        )}
                        <td className="p-4">{student?.name || "-"}</td>
                        <td className="p-4">{student?.nis || "-"}</td>
                        <td className="p-4">{student?.classId?.name || "-"}</td>
                      </tr>
                    );
                  });
                })
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
