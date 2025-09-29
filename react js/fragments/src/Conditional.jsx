function Conditional() {
  let students = [
    { id: 1, name: "Hamza", marks: 98 },
    { id: 2, name: "Shoaib", marks: 75 },
    { id: 3, name: "Zaid", marks: 40 },
  ];
  return (
    <>
      <h1>Conditional Rendering</h1>
      <ul className="list-group">
        {students.map((std)=>{
            return  <li key={std.id} className="list-group-item"> <span style={{color: std.marks < 50 ? 'red':'green'}}>{std.name}</span> - {std.marks}</li>
        })}
      </ul>
    </>
  );
}
export default Conditional;
