import CourseCard from "./CourseCard";
const courses = [
{
id: 1,
name: "React Basics",
instructor: "Tayyaba",
progress: 100
},
{
id: 2,
name: "UI/UX Design",
instructor: "Niah",
progress: 60
},
{
id: 3,
name: "JavaScript",
instructor: "Akshay",
progress: 75
}
];
function CourseList() {
return (
<section className="course-list">
<h2>Courses</h2>
{courses.map((course) => (
<CourseCard
key={course.id}
name={course.name}
instructor={course.instructor}
progress={course.progress} />
))}
</section>
);
}
export default CourseList
