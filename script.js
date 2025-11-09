function Task(id, title) {
  this.id = id;
  this.title = title;
  this.completed = false;
}

const toDoList = {
  events: new Array(),
  completedEvents: new Array(),
  pendingEvents: new Array(),
  ids: new Array(),
};

const taskNum = +prompt("How many tasks do you want to add?");
for (let i = 1; i <= taskNum; i++) {
  function newEvent(title) {
    let id;
    do {
      id = Math.floor(Math.random() * 9999) + 1000;
    } while (toDoList.ids.includes(id));
    toDoList.ids.push(id);
    const task = new Task(id, title);
    toDoList.events.push(task);
  }
  newEvent(prompt("Add new event:"));
}

const searchEvent = {
  getCompleted: function (prop) {
    const task = toDoList.events.find((t) =>
      t.title.toLowerCase().includes(prop.toLowerCase())
    );
    if (task) {
      const status = confirm(`Do you done "${task.title}" event?`);
      if (status) {
        task.completed = true;
        toDoList.completedEvents.push(task);
      }
    } else alert("No matching event found.");
  },

  completedEvent: function () {
    toDoList.CompletedEvents = toDoList.events.filter((t) => t.completed);
  },

  pendingEvent: function () {
    toDoList.pendingEvents = toDoList.events.filter((t) => !t.completed);
  },
};

searchEvent.getCompleted(prompt("Search events:"));
searchEvent.completedEvent();
searchEvent.pendingEvent();

console.log("Completed events", toDoList.completedEvents);
console.log("Pending events", toDoList.pendingEvents);
