import React, { useState } from 'react';

function App() {
  const [title, setTitle] = useState('');
  const [list, setList] = useState([]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setList([...list, { id: Date.now(), title }]);
    setTitle('');
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Expense & Task Tracker</h2>
      <form onSubmit={handleAdd}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Enter item" />
        <button type="submit">Add</button>
      </form>
      <ul>
        {list.map((item) => <li key={item.id}>{item.title}</li>)}
      </ul>
    </div>
  );
}

export default App;
