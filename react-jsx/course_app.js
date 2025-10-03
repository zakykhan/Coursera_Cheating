import React from "react";

class CourseApp extends React.Component {
  constructor(props) {
    super(props);

    this.init = this.init.bind(this);
    this.purchase = this.purchase.bind(this);
  }

  init() {
    fetch("www.coursera.xyz/backend/getCourse/" + this.props.params.id)
      .then(response => response.json())
      .then(data => {
        this.setState({
          name: data.name,
          description: data.description
        });
      });

    fetch("www.coursera.xyz/backend/getCoursePrice/" + this.props.params.id)
      .then(response => response.json())
      .then(data => {
        this.setState({
          price: data.price
        });
      });
  }

  purchase() {
    fetch("www.coursera.xyz/backend/purchaseCourse", {
      method: "POST",
      body: {
        courseId: this.props.params.id
      }
    });
  }

  render() {
    return (
      <div>
        <h1>{this.state.name}</h1>
        <p>{this.state.description}</p>
        Price: {this.state.price}
        <button onClick={this.purchase}>Purchase</button>
      </div>
    );
  }
}

export default CourseApp;
