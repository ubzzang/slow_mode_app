import { useEffect, useState } from "react";
import "./admin.css";
import {
  getAllHabits,
  createHabit,
  updateHabit,
  deleteHabit,
} from "../../service/admin.service";

function Admin() {
  const [habits, setHabits] = useState([]);
  const [editingHabit, setEditingHabit] = useState(null);

  const [form, setForm] = useState({
    name: "",
    categoryId: "1",
    defaultScore: "",
    isSlow: true,
    difficulty: "easy",
    iconKey: ""
  });


  const loadHabits = () => {
    getAllHabits().then((res) => setHabits(res.data));
  };

  useEffect(() => {
    loadHabits();
  }, []);

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async () => {
    if (!form.name || !form.categoryId || !form.defaultScore || !form.iconKey) {
      alert("모든 값을 입력해주세요.");
      return;
    }
    if (editingHabit) {
      await updateHabit(editingHabit.id, form);
      alert("습관이 수정되었습니다.");
    } else {
      await createHabit(form);
      alert("습관이 추가되었습니다.");
    }

    setForm({ name: "", category: "", defaultScore: "", isSlow: true });
    setEditingHabit(null);
    loadHabits();
  };

  const handleEdit = (habit) => {
    setEditingHabit(habit);

    setForm({
      name: habit.name,
      categoryId: habit.category.id,
      defaultScore: habit.defaultScore,
      isSlow: habit.isSlow,
      difficulty: habit.difficulty,
      iconKey: habit.iconKey
    });
  };


  const handleDelete = async (id) => {
    if (!window.confirm("삭제할까요?")) return;

    await deleteHabit(id);
    loadHabits();
  };

  return (
    <div className="container admin">
      <div className="inner">
        <h1>습관 관리</h1>
        <div className="adminCon">
          <div className="admin-form">
            <h2>{editingHabit ? "습관 수정" : "습관 추가"}</h2>

            <input
              type="text"
              name="name"
              placeholder="습관 이름"
              value={form.name}
              onChange={onChange}
            />

            <select name="categoryId" value={form.categoryId} onChange={onChange}>
              <option value="1">BODY</option>
              <option value="2">FOOD</option>
              <option value="3">MIND</option>
              <option value="4">LIFE</option>
            </select>

            <select name="difficulty" value={form.difficulty} onChange={onChange}>
              <option value="easy">easy</option>
              <option value="medium">medium</option>
              <option value="difficult">difficult</option>
            </select>

            <input
              type="text"
              name="iconKey"
              placeholder="아이콘 키 (ex: water)"
              value={form.iconKey}
              onChange={onChange}
            />

            <input
              type="number"
              name="defaultScore"
              placeholder="기본 점수"
              value={form.defaultScore}
              onChange={onChange}
            />

            <div className="flex">
              <label className="check-row">
                <input
                  type="checkbox"
                  name="isSlow"
                  checked={form.isSlow}
                  onChange={onChange}
                />
                저속노화 습관인가요?
              </label>
            </div>

            <button onClick={handleSubmit}>
              {editingHabit ? "수정 완료" : "추가하기"}
            </button>
          </div>

          <div className="admin-list">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>습관명</th>
                  <th>카테고리</th>
                  <th>점수</th>
                  <th>Type</th>
                  <th>관리</th>
                </tr>
              </thead>
              <tbody>
                {habits.map((h) => (
                  <tr key={h.id}>
                    <td>{h.id}</td>
                    <td>{h.name}</td>
                    <td>
                      <span className={`category-tag ${h.category.code}`}>
                        {h.category.code.toUpperCase()}
                      </span>
                    </td>
                    <td>{h.defaultScore}</td>
                    <td>{h.isSlow ? "저속노화" : "고속노화"}</td>
                    <td>
                      <button onClick={() => handleEdit(h)} className="edit">수정</button>
                      <button onClick={() => handleDelete(h.id)} className="delete">삭제</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Admin;
