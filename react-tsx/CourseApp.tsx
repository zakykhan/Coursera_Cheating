import React, { useState, useEffect } from 'react';

function CourseApp(props) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');

  useEffect(() => {
    fetch('www.coursera.xyz/backend/getCourse/' + props.params.id)
      .then(response => response.json())
      .then(data => {
        setName(data.name);
        setDescription(data.description);
      });

    fetch('www.coursera.xyz/backend/getCoursePrice/' + props.params.id)
      .then(response => response.json())
      .then(data => {
        setPrice(data.price);
      });
  }, []);

  function purchase() {
    fetch('www.coursera.xyz/backend/purchaseCourse', {
      method: "POST",
      body: {
        courseId: props.params.id
      }
    });
  }

  return (
    <div>
      <h1>{name}</h1>
      <p>{description}</p>
      Price: {price}
    </div>
  );
}

export default CourseApp;
