import Header from "./components/Header";
import Stats from "./components/Stats";
import CourseList from "./components/CourseList";
function App() {
return (
<div className="container">
<Header title="Student Dashboard" subtitle="Welcome back! Keep learning and growing."/>
<Stats totalCourses={3} progress={78} />
<CourseList />
</div>
);
}
export default App;
