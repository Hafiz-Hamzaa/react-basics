function TodoItems({todoName,todoDate}) {
  return (
    <div className="container">
      <div className="row items-row">
        <div className="col-sm-6">{todoName}</div>
        <div className="col-sm-4">{todoDate}</div>
        <div className="col-sm-2">
          <button type="button" className="btn btn-danger todo-btn del-btn">
            Danger
          </button>
        </div>
      </div>
    </div>
  );
}
export default TodoItems;
