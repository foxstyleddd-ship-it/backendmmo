import { useState, useEffect } from 'react';
import { itemsAPI } from '../services/api';
import { Item } from '../types';

export default function Items() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      const response = await itemsAPI.getAll();
      setItems(response.data);
    } catch (error) {
      console.error('Failed to load items:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return;

    try {
      await itemsAPI.delete(id);
      loadItems();
    } catch (error) {
      console.error('Failed to delete item:', error);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1>Items Management</h1>

      <table>
        <thead>
          <tr>
            <th>Item ID</th>
            <th>Name</th>
            <th>Type</th>
            <th>Rarity</th>
            <th>Level</th>
            <th>Value</th>
            <th>Max Stack</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>{item.itemId}</td>
              <td>{item.name}</td>
              <td>{item.type}</td>
              <td>{item.rarity}</td>
              <td>{item.level}</td>
              <td>{item.value} gold</td>
              <td>{item.maxStack}</td>
              <td>
                <button className="btn btn-danger" onClick={() => handleDelete(item.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
