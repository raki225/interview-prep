// src/pages/QuestionDetailPage.jsx
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api';

const QuestionDetailPage = () => {
  const { id } = useParams();
  const [question, setQuestion] = useState(null);

  useEffect(() => {
    const fetchQuestion = async () => {
      const { data } = await api.get(`/questions/${id}`);
      setQuestion(data);
    };
    fetchQuestion();
  }, [id]);

  if (!question) return <p>Loading...</p>;

  return (
    <div>
      <h2>{question.title}</h2>
      <p><strong>Category:</strong> {question.category}</p>
      <p><strong>Difficulty:</strong> {question.difficulty}</p>
      <p>{question.description}</p>
      {question.tags && <p>Tags: {question.tags.join(', ')}</p>}
      <small>Created by {question.createdBy?.name}</small>
    </div>
  );
};

export default QuestionDetailPage;
