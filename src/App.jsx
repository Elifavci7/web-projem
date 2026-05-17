import { useState } from 'react'

function App() {
  // 1. STATE (HAFIZA) TANIMLAMALARI
  // Uygulamadaki görevleri (tasks) hafızada tuttuğumuz yer
  const [tasks, setTasks] = useState([
    { id: 1, title: "Proje dosya yapısını hazırla", completed: true },
    { id: 2, title: "CRUD fonksiyonlarını test et", completed: false }
  ]);

  // Yeni bir görev eklerken input alanındaki yazıyı tutan yer
  const [newTitle, setNewTitle] = useState("");
  
  // Güncellenmekte olan görevin id'sini ve yeni metnini tutan yerler
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");

  // 2. FONKSİYONLAR (CRUD İŞLEMLERİ)

  // [CREATE] - Yeni Görev Ekleme
  const handleAddTask = (e) => {
    e.preventDefault(); // Sayfanın kendi kendine yenilenmesini engeller
    if (!newTitle.trim()) return; // Eğer içi boşsa hiçbir şey yapma

    const newTask = {
      id: Date.now(), // Benzersiz bir ID oluşturur
      title: newTitle,
      completed: false
    };

    setTasks([...tasks, newTask]); // Mevcut listeye yeni görevi ekler
    setNewTitle(""); // Giriş kutusunu temizler
  };

  // [DELETE] - Görev Silme
  const handleDeleteTask = (id) => {
    // Tıklanan ID dışındaki tüm görevleri filtreleyip listeyi günceller
    const filteredTasks = tasks.filter(task => task.id !== id);
    setTasks(filteredTasks);
  };

  // [UPDATE] - Tamamlandı / Yapılmadı Durumunu Değiştirme
  const toggleComplete = (id) => {
    const updatedTasks = tasks.map(task => {
      if (task.id === id) {
        return { ...task, completed: !task.completed };
      }
      return task;
    });
    setTasks(updatedTasks);
  };

  // [UPDATE] - Düzenleme Modunu Açma (Yazıyı değiştirmek için)
  const startEdit = (task) => {
    setEditingId(task.id);
    setEditingTitle(task.title);
  };

  // [UPDATE] - Düzenlenen Yeni Yazıyı Kaydetme
  const handleUpdateTask = (e) => {
    e.preventDefault();
    if (!editingTitle.trim()) return;

    const updatedTasks = tasks.map(task => {
      if (task.id === editingId) {
        return { ...task, title: editingTitle };
      }
      return task;
    });

    setTasks(updatedTasks);
    setEditingId(null); // Düzenleme modundan çık
    setEditingTitle("");
  };

  // 3. ARAYÜZ (HTML / CSS KISMI)
  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif', maxWidth: '600px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center', color: '#333' }}>Task Manager (JS Project)</h2>
      
      {/* GÖREV EKLEME FORMU [CREATE] */}
      <form onSubmit={handleAddTask} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input 
          type="text" 
          placeholder="New task..." 
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          style={{ flex: 1, padding: '10px', fontSize: '16px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#28a745', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Add
        </button>
      </form>

      {/* DÜZENLEME FORMU (Sadece bir göreve "Edit" denildiğinde görünür) [UPDATE] */}
      {editingId && (
        <form onSubmit={handleUpdateTask} style={{ display: 'flex', gap: '10px', marginBottom: '20px', backgroundColor: '#f0f0f0', padding: '15px', borderRadius: '4px' }}>
          <input 
            type="text" 
            value={editingTitle}
            onChange={(e) => setEditingTitle(e.target.value)}
            style={{ flex: 1, padding: '10px', fontSize: '16px', borderRadius: '4px', border: '1px solid #ccc' }}
          />
          <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Save
          </button>
          <button type="button" onClick={() => setEditingId(null)} style={{ padding: '10px 20px', backgroundColor: '#6c757d', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Cancel
          </button>
        </form>
      )}

      {/* GÖREV LİSTESİ [READ] */}
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {tasks.map(task => (
          <li key={task.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'between', padding: '12px', borderBottom: '1px solid #eee', gap: '10px' }}>
            
            {/* Tamamlandı Butonu */}
            <input 
              type="checkbox" 
              checked={task.completed} 
              onChange={() => toggleComplete(task.id)}
              style={{ width: '20px', height: '20px', cursor: 'pointer' }}
            />
            
            {/* Görev Metni */}
            <span style={{ flex: 1, fontSize: '16px', textDecoration: task.completed ? 'line-through' : 'none', color: task.completed ? '#888' : '#000' }}>
              {task.title}
            </span>
            
            {/* Düzenleme Butonu [UPDATE] */}
            <button onClick={() => startEdit(task)} style={{ padding: '5px 10px', backgroundColor: '#ffc107', color: '#000', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
              Edit
            </button>

            {/* Silme Butonu [DELETE] */}
            <button onClick={() => handleDeleteTask(task.id)} style={{ padding: '5px 10px', backgroundColor: '#dc3545', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
              Delete
            </button>

          </li>
        ))}
      </ul>
    </div>
  )
}

export default App