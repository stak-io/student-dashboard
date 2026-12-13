interface CourseCardProps {
name: string;
instructor: string;
progress: number;
}
function CourseCard({
name,
instructor,
progress
}: CourseCardProps) {
return (
<div className="course-card">
<h3>{name}</h3>
<p>Instructor: {instructor}</p>
<div className="progress-bar">
<div className="progress-fill" style={{ width: `${progress}%` }}/>
</div>
<p>{progress}% completed</p>
</div>
);
}
export default CourseCard;
