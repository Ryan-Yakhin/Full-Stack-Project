import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api";

const emptyForm = { name: "", studentIds: [] };

const getErrorMessage = (error, fallback) =>
  error.response?.data?.message || error.message || fallback;

export default function Parents() {
  const [parents, setParents] = useState([]);
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const loadData = async () => {
    try {
      const [parentResponse, studentResponse] = await Promise.all([
        api.get("/parents"),
        api.get("/students"),
      ]);

      setParents(parentResponse.data);
      setStudents(studentResponse.data);
      setError("");
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Gagal memuat data orang tua."));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      if (editingId) {
        await api.put(`/parents/${editingId}`, form);
      } else {
        await api.post("/parents", form);
      }

      setForm(emptyForm);
      setEditingId(null);
      await loadData();
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Gagal menyimpan data orang tua."));
    }
  };

  const editParent = (parent) => {
    setEditingId(parent._id);
    setForm({
      name: parent.name,
      studentIds: (parent.studentIds || []).map((student) => student._id),
    });
    setError("");
  };

  const deleteParent = async (id) => {
    if (!confirm("Hapus data orang tua ini?")) return;

    setError("");

    try {
      await api.delete(`/parents/${id}`);
      if (editingId === id) {
        setEditingId(null);
        setForm(emptyForm);
      }
      await loadData();
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Gagal menghapus data orang tua."));
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold">Kelola Orang Tua</h1>

        {error && (
          <div
            role="alert"
            className="mt-4 rounded-lg bg-red-100 p-3 text-red-700"
          >
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="mt-6 grid gap-4 rounded-xl bg-white p-6 shadow md:grid-cols-2"
        >
          <label className="grid gap-2">
            <span className="font-medium">Nama orang tua</span>
            <input
              required
              value={form.name}
              onChange={(event) =>
                setForm({ ...form, name: event.target.value })
              }
              placeholder="Masukkan nama orang tua"
              className="rounded-lg border px-4 py-3"
            />
          </label>

          <label className="grid gap-2">
            <span className="font-medium">Siswa yang terkait</span>
            <select
              multiple
              required
              value={form.studentIds}
              onChange={(event) =>
                setForm({
                  ...form,
                  studentIds: Array.from(
                    event.target.selectedOptions,
                    (option) => option.value
                  ),
                })
              }
              className="min-h-32 rounded-lg border px-4 py-3"
            >
              {students.map((student) => (
                <option key={student._id} value={student._id}>
                  {student.name} — NIS {student.nis}
                  {student.classId?.name ? ` (${student.classId.name})` : ""}
                </option>
              ))}
            </select>
            <span className="text-sm text-slate-500">
              Pilih satu atau beberapa siswa. Gunakan Ctrl (Windows) atau
              Command (Mac) untuk memilih lebih dari satu.
            </span>
          </label>

          <div className="flex gap-2 md:col-span-2">
            <button
              type="submit"
              disabled={students.length === 0}
              className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {editingId ? "Simpan Perubahan" : "Tambah Orang Tua"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={cancelEdit}
                className="rounded-lg bg-slate-200 px-5 py-3 hover:bg-slate-300"
              >
                Batal
              </button>
            )}
          </div>
        </form>

        <div className="mt-6 overflow-x-auto rounded-xl bg-white shadow">
          <table className="w-full text-left">
            <thead className="bg-slate-800 text-white">
              <tr>
                <th className="p-4">Nama Orang Tua</th>
                <th className="p-4">Siswa Terkait</th>
                <th className="p-4">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan="3" className="p-4 text-center text-slate-500">
                    Memuat data orang tua...
                  </td>
                </tr>
              ) : parents.length === 0 ? (
                <tr>
                  <td colSpan="3" className="p-4 text-center text-slate-500">
                    Belum ada data orang tua.
                  </td>
                </tr>
              ) : (
                parents.map((parent) => (
                  <tr key={parent._id} className="border-b">
                    <td className="p-4">{parent.name}</td>
                    <td className="p-4">
                      {parent.studentIds?.length ? (
                        <ul className="list-inside list-disc">
                          {parent.studentIds.map((student) => (
                            <li key={student._id}>
                              {student.name} (NIS {student.nis})
                              {student.classId?.name
                                ? ` — ${student.classId.name}`
                                : ""}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        "-"
                      )}
                    </td>
                    <td className="flex gap-2 p-4">
                      <button
                        type="button"
                        onClick={() => editParent(parent)}
                        className="rounded bg-yellow-500 px-3 py-2 text-white hover:bg-yellow-600"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteParent(parent._id)}
                        className="rounded bg-red-500 px-3 py-2 text-white hover:bg-red-600"
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
