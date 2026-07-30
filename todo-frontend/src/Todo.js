import { useEffect, useState } from "react";

export default function Todo() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [todos, setTodos] = useState([]);
  const [error, setaError] = useState("");
  const [message, setMessage] = useState("");
  const [editId, setEditID] = useState(-1);

//   Edit
  const [edittitle, seteditTitle] = useState("");
  const [editdescription, seteditDescription] = useState("");

  const handleSubmit = () => {
    if (title.trim() !== "" && description.trim() !== "") {
      fetch("http://localhost:5000/api/todo", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ title, description }),
      })
        .then((res) => {
          if (res.ok) {
            // Add item list
            setTodos([...todos, { title, description }]);
            setMessage("Item added succesfully");
            setTimeout(() => {
              setMessage("");
            }, 3000);
          } else {
            setaError("Unable to create Todo Item");
          }
        })
        .catch((err) => {
          console.log(err);
        });
    }
    setTitle("");
    setDescription("");
  };

  useEffect(() => {
    getItems();
  }, []);

  const getItems = () => {
    fetch("http://localhost:5000/api/todo")
      .then((res) => res.json())
      .then((res) => {
        setTodos(res);
      });
  };
  
  //   edit
  const handleEdit = (item)=> {
    setEditID(item._id); 
    seteditTitle(item.title) ; 
    seteditDescription(item.description)
  }

  //   Update
  const handleupdate = () => {
    if (edittitle.trim() !== "" && editdescription.trim() !== "") {
      fetch("http://localhost:5000/api/todo/"+editId, {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ title : edittitle, description : editdescription }),
      })
        .then((res) => {
          if (res.ok) {
            // Update item list
            const updatedTodo = todos.map((item)=>{
                if (item._id == editId) {
                    item.title = edittitle
                    item.description = editdescription
                }
                return item
            })

            setTodos(updatedTodo);
            setMessage("Item updated succesfully");
            setTimeout(() => {
              setMessage("");
            }, 3000);

            setEditID(-1)
          } else {
            setaError("Unable to create Todo Item");
          }
        })
        .catch((err) => {
          console.log(err);
        });
    }
    setTitle("");
    setDescription("");
  };

//   Cancel
  const handleEditCancel = () => {
    setEditID(-1)
  };

//   Delete
  const handleDelete = (id) => {
    if(window.confirm("Are you sure to delete the list")){
        fetch('http://localhost:5000/api/todo/'+id , {
            method : 'DELETE'
        }) .then(()=>{
            const deleteTodos = todos.filter((item)=> item._id !== id)
            setTodos(deleteTodos)
        })
    }
  }

  return (
    <>
      <div className="row p-3 bg-success text-light">
        <h1>Todo project with MERN Stack</h1>
      </div>

      <div>
        <h3 className="mt-2 mb-4">Add Items</h3>
        {message && <p className="text-success"> {message} </p>}

        <div className="form-group d-flex gap-3">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title"
            type="text"
            className="form-control"
          />
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description"
            type="text"
            className="form-control"
          />
          <button className="btn btn-dark" onClick={handleSubmit}>
            Submit
          </button>
        </div>

        {error && <p className="text-danger fw-bolder mt-3">{error}</p>}
      </div>

      <div>
        <h3 className="mt-3">Tasks</h3>
        <ul className="list-group">
          {todos.map((item) => {
            return (
              <li className="list-group-item bg-info d-flex justify-content-between align-items-center my-3">
                <div className="d-flex flex-column">
                  {editId == -1 || editId !== item._id ? 
                    <>
                      <span className="fw-bold">{item.title}</span>
                      <span className="fw-bold">{item.description}</span>
                    </>
                   : 
                    <>
                      <div className="form-group d-flex gap-3">
                        <input value={edittitle} onChange={(e) => seteditTitle(e.target.value)} placeholder="Title" type="text" className="form-control" />
                        <input value={editdescription} onChange={(e) => seteditDescription(e.target.value)} placeholder="Description" type="text" className="form-control" />
                      </div>
                    </>
                  }
                </div>

                <div className="d-flex gap-3">
                  {editId == -1 || editId !== item._id  ? 
                    <button className="btn btn-warning" onClick={() => handleEdit(item)}> Edit </button> : 
                    <button className="btn btn-warning" onClick={handleupdate}>Update</button>
                  }

                  {editId == -1 || editId !== item._id  ? 
                    <button className="btn btn-danger" onClick={()=> handleDelete(item._id)}>Delete</button> :
                    <button className="btn btn-danger" onClick={handleEditCancel}>Cancel</button>
                  }
                  
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
