import { Router, Route } from "react-router";
import ReactDOM from "react-dom";
import CourseApp from ".";

const App = () => (
  <Router>
    <Route path="/course/:id" component={CourseApp} />
  </Router>
);

ReactDOM.render(<App />, document.getElementById("container"));
