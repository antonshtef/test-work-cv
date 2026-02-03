import React, { useState } from 'react';
import './ReviewModal.scss';

const ReviewModal = ({ onClose, onSave }) => {
  const [comment, setComment] = useState('');

  const handleSubmit = () => {
    if (comment.trim()) {
      onSave(comment);
      setComment('');
      onClose();
    }
  };

  return (
    <div className="modal">
      <div className="modal__content">
        <textarea
          className="modal__textarea"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Write your feedback..."
        />
        <button onClick={handleSubmit}>Save</button>
        <button onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
};

export default ReviewModal;
