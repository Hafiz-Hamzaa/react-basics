import TodoItems from "./TodoItems";
function Todos({ todoItems }) {
  return (
    <>
      <div className="items-container">
        {todoItems.map((item)=>{
             return <TodoItems key={item.name} todoName={item.name} todoDate={item.dueDate} />
        })}
      </div>
    </>
  );
}
export default Todos;
