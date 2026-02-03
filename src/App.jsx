import React, { useState, useEffect } from "react";
import CVLayout from "./components/CVLayout/CVLayout";
import ReviewModal from "./components/ReviewModal/ReviewModal";
import CommentsSidebar from "./components/CommentsSidebar/CommentsSidebar";
import "./App.scss";

const App = () => {
  const [showModal, setShowModal] = useState(false);
  const [comments, setComments] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("cv-comments");
    if (stored) setComments(JSON.parse(stored));
  }, []);



  const handleSave = (newComment) => {
    const updated = [...comments, newComment];
    setComments(updated);
    localStorage.setItem("cv-comments", JSON.stringify(updated));
  };

  return (
    <div className='app'>
      <div className='app__content'>

        <CVLayout setShowModal={setShowModal} />
        
        <CommentsSidebar comments={comments} />
      </div>

      
      {showModal && (
        <ReviewModal onClose={() => setShowModal(false)} onSave={handleSave} />
      )}
    </div>
  );
};

export default App;
