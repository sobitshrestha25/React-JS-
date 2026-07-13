import students from "./data";
function App(){
    return(
    <div>
      <h1> Student Table</h1>
      <table border="1">
        <thead>
          <tr>
            <th> SN</th>
            <th> Name</th>
            <th> Age</th>
            <th> Address</th>
          </tr>
        </thead>
        <tbody>
  {students.map((student) => (
    <tr key={student.id}>
      <td>{student.id}</td>
      <td>{student.name}</td>
      <td>{student.age}</td>
      <td>{student.address}</td>
    </tr>
  ))}
</tbody>
</table>
</div>
    );
  }
  export default App;