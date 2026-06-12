
import { useState } from 'react'
import './App.css'
import Forms from './components/Forms'
import Tables from './components/Tables'

function App() {

  const [editIndex, setEditIndex] = useState(null)

  const [tasks, setTasks] = useState({
    'taskname': "",
    'group': ''
  })

  const [lists, setLists] = useState([])

  // console.log(tasks);
  let handleSubmit = (e) => {
    e.preventDefault();

    if (editIndex != null) {

      // console.log("update");
      // [{},{},{},{}]

      let updated = lists.map((ele, index) => {

        if (index === editIndex) {
          return tasks
        } else {
          return ele
        }
      })

      setLists(updated)

      alert("updated Successfully")

    } else {
      let taskObj = tasks

      setLists([...lists, taskObj])

      alert("Saved Successfully")
    }


  }



  let handleDelete = (idx) => {

    let c = confirm("do you want delete?")

    if (c) {
      let deleted = lists.filter((ele, index) => index != idx)

      // console.log(deleted);
      setLists(deleted)

    }


  }

  let handleUpdate = (e, idx) => {

    setTasks(e)
    console.log(tasks);

    setEditIndex(idx)

  }


  return (
    <>
      <div className="container">

        <div className="todocontainer">
          <form action="" onSubmit={handleSubmit}>
            <div className="inputgroup">
              <label htmlFor="">Enter Task</label>
              <input type="text"
                value={tasks.taskname}
                onChange={(e) => setTasks({ ...tasks, taskname: e.target.value })}

                placeholder='Task Name?' />
            </div>
            <div className="inputgroup">
              <label htmlFor="">Task Group</label>
              <input type="radio" name='group'
                onClick={(e) => setTasks({ ...tasks, group: e.target.value })}
                value="OFFICE"
                checked={(tasks.group ? tasks.group : "OFFICE") === "OFFICE"} /> Office Task
              <input type="radio" name='group'
                value="HOME"
                checked={(tasks.group ? tasks.group : "HOME") === "HOME"}
                onClick={(e) => setTasks({ ...tasks, group: e.target.value })}
              /> Home Task
            </div>
            <div className="inputgroup">
              <button type='submit'>Submit</button>
            </div>
          </form>
        </div>
        {/* <Tables list={{ lists, setLists, setTasks }} /> */}

        <table>
          <thead>
            <tr>
              <th>Sno</th>
              <th>Task</th>
              <th>Group</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {
              lists && lists.length > 0 ?
                lists.map((ele, index) => (
                  <tr>
                    <td>{index + 1}</td>
                    <td>{ele.taskname}</td>
                    <td>{ele.group}</td>
                    <td>
                      <button onClick={() => handleUpdate(ele, index)}>Update</button>
                      <button onClick={() => handleDelete(index)}>delete</button>
                    </td>
                  </tr>
                ))
                :
                (
                  <tr>
                    <td>No record</td>
                  </tr>
                )
            }
          </tbody>
        </table>
      </div>



    </>
  )
}

export default App
