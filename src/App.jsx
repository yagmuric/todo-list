import { useEffect, useState } from "react";

export default function App() {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("todo-items");
    return saved ? JSON.parse(saved) : [];
  });
  const [text, setText] = useState("");

  useEffect(() => {
    localStorage.setItem("todo-items", JSON.stringify(items));
  }, [items]);

  const addItem = (e) => {
    e.preventDefault();
    const clean = text.trim();
    if (!clean) return;
    setItems((prev) => [
      ...prev,
      { id: crypto.randomUUID(), text: clean, done: false },
    ]);
    setText("");
  };

  const toggleItem = (id) =>
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, done: !it.done } : it))
    );

  const deleteItem = (id) =>
    setItems((prev) => prev.filter((it) => it.id !== id));

  const editItem = (id) => {
    const item = items.find((it) => it.id === id);
    const newText = prompt("Görevi değiştir:", item.text);
    if (!newText) return;
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, text: newText } : it))
    );
  };

  const clearCompleted = () =>
    setItems((prev) => prev.filter((it) => !it.done));

  return (
    <div className="app">
      <h1>To-Do List</h1>

      <form onSubmit={addItem} className="add-form">
        <input
          placeholder="Bir görev yaz..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Ekle</button>
      </form>

      <ul className="list">
        {items.length === 0 && <li className="empty">Henüz öğe yok.</li>}
        {items.map((it) => (
          <li key={it.id} className={it.done ? "done" : ""}>
            <label>
              <input
                type="checkbox"
                checked={it.done}
                onChange={() => toggleItem(it.id)}
              />
              <span>{it.text}</span>
            </label>
            <div className="actions">
              <button onClick={() => editItem(it.id)}>Düzenle</button>
              <button className="delete" onClick={() => deleteItem(it.id)}>
                Sil
              </button>
            </div>
          </li>
        ))}
      </ul>

      {items.some((it) => it.done) && (
        <button className="clear-completed" onClick={clearCompleted}>
          Tamamlananları Temizle
        </button>
      )}
    </div>
  );
}
