// src/pages/NewQuestionPage.jsx
import { useState } from 'react';
import api from '../api';
import { useAuth } from '../components/AuthContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const NewQuestionPage = () => {
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: 'DSA',
    difficulty: 'Easy',
    tags: '',
  });
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title || !form.description) {
      toast.error('Title and description are required');
      return;
    }

    try {
      const token = user?.token;
      const payload = {
        ...form,
        tags: form.tags ? form.tags.split(',').map((t) => t.trim()) : [],
      };

      await api.post('/questions', payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success('Question created');
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create question');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 500 }}>
      <h2>Add New Question</h2>
      <input
        type="text"
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
      /><br />
      <textarea
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        rows={5}
      /><br />
      <select
        name="category"
        value={form.category}
        onChange={handleChange}
      >
        <option value="DSA">DSA</option>
        <option value="System Design">System Design</option>
        <option value="Behavioral">Behavioral</option>
        <option value="CS Fundamentals">CS Fundamentals</option>
        <option value="Other">Other</option>
      </select><br />
      <select
        name="difficulty"
        value={form.difficulty}
        onChange={handleChange}
      >
        <option value="Easy">Easy</option>
        <option value="Medium">Medium</option>
        <option value="Hard">Hard</option>
      </select><br />
      <input
        type="text"
        name="tags"
        placeholder="Tags (comma separated)"
        value={form.tags}
        onChange={handleChange}
      /><br />
      <button type="submit">Create</button>
    </form>
  );
};

export default NewQuestionPage;
