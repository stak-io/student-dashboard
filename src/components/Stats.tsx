interface StatsProps {
totalCourses: number;
progress: number;
}
function Stats({ totalCourses, progress }: StatsProps) {
return (
<section className="stats">
<div className="stat-card">
<h2>{totalCourses}</h2>
<p>Total Courses</p>
</div>
<div className="stat-card">
<h2>{progress}%</h2>
<p>Average Progress</p>
</div>
</section>
);
}
export default Stats;
