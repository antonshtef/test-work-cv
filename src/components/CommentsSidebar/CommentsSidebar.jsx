import React from 'react';
import './CommentsSidebar.scss';

const CommentsSidebar = ({ comments }) => {
  return (
    <aside className="comments-sidebar">
      <h3>Comments</h3>
      <ul>
        {comments.map((comment, index) => <li key={index}>{comment}</li>)}
      </ul>
    </aside>
  );
};

export default CommentsSidebar;
