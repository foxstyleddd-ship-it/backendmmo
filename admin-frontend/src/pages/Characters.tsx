import { useState, useEffect } from 'react';
import { charactersAPI } from '../services/api';
import { Character } from '../types';

export default function Characters() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCharacters();
  }, []);

  const loadCharacters = async () => {
    try {
      const response = await charactersAPI.getAll();
      setCharacters(response.data);
    } catch (error) {
      console.error('Failed to load characters:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this character?')) return;

    try {
      await charactersAPI.delete(id);
      loadCharacters();
    } catch (error) {
      console.error('Failed to delete character:', error);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1>Characters Management</h1>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Class</th>
            <th>Level</th>
            <th>Health</th>
            <th>Mana</th>
            <th>Gold</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {characters.map((character) => (
            <tr key={character.id}>
              <td>{character.name}</td>
              <td>{character.class}</td>
              <td>{character.level}</td>
              <td>{character.health}/{character.maxHealth}</td>
              <td>{character.mana}/{character.maxMana}</td>
              <td>{character.gold}</td>
              <td>{character.isActive ? 'Active' : 'Inactive'}</td>
              <td>
                <button className="btn btn-danger" onClick={() => handleDelete(character.id)}>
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
