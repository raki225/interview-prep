// src/pages/QuestionsListPage.jsx
import { useEffect, useState } from 'react';
import api from '../api';
import { Link } from 'react-router-dom';

const QuestionsListPage = () => {
  const [questions, setQuestions] = useState([]);
  const [filters, setFilters] = useState({ search: '', category: '', difficulty: '' });

  const fetchQuestions = async () => {
    const params = {};
    if (filters.search) params.search = filters.search;
    if (filters.category) params.category = filters.category;
    if (filters.difficulty) params.difficulty = filters.difficulty;

    const { data } = await api.get('/questions', { params });
    setQuestions(data);
  };

  useEffect(() => {
    fetchQuestions();
  }, []); // load once

  const handleFilterChange = (e) =>
    setFilters({ ...filters, [e.target.name]: e.target.value });

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    fetchQuestions();
  };

  return (
    <div>
      <h2>Interview Questions</h2>

      <form onSubmit={handleFilterSubmit} style={{ marginBottom: 20 }}>
        <input
          type="text"
          name="search"
          placeholder="Search by title"
          value={filters.search}
          onChange={handleFilterChange}
        />
        <select
          name="category"
          value={filters.category}
          onChange={handleFilterChange}
        >
          <option value="">All Categories</option>
          <option value="DSA">DSA</option>
          <option value="System Design">System Design</option>
          <option value="Behavioral">Behavioral</option>
          <option value="CS Fundamentals">CS Fundamentals</option>
        </select>
        <select
          name="difficulty"
          value={filters.difficulty}
          onChange={handleFilterChange}
        >
          <option value="">All Difficulty</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
        <button type="submit">Apply Filters</button>
      </form>

      {questions.map((q) => (
        <div key={q._id} style={{ border: '1px solid #ddd', padding: 10, marginBottom: 10 }}>
          <Link to={`/questions/${q._id}`}>
            <h3>{q.title}</h3>
          </Link>
          <p>{q.category} | {q.difficulty}</p>
          <small>By {q.createdBy?.name}</small>
        </div>
      ))}
    </div>
  );
};

export default QuestionsListPage;
