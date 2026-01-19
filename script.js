let rooms = JSON.parse(localStorage.getItem("rooms")) || [];

function saveRooms() {
    localStorage.setItem("rooms", JSON.stringify(rooms));
}

function addRoom() {
    let room = {
        roomNo: document.getElementById("roomNo").value,
        capacity: Number(document.getElementById("capacity").value),
        hasAC: document.getElementById("hasAC").checked,
        hasWashroom: document.getElementById("hasWashroom").checked
    };

    rooms.push(room);
    saveRooms();
    alert("Room Added Successfully");
    displayRooms();
}

function displayRooms() {
    let list = document.getElementById("roomList");
    list.innerHTML = "";

    rooms.forEach(r => {
        list.innerHTML += `
            <div class="room">
                Room ${r.roomNo} | Capacity: ${r.capacity} |
                AC: ${r.hasAC ? "Yes" : "No"} |
                Washroom: ${r.hasWashroom ? "Yes" : "No"}
            </div>
        `;
    });
}

function allocateRoom() {
    let students = Number(document.getElementById("students").value);
    let needAC = document.getElementById("needAC").checked;
    let needWashroom = document.getElementById("needWashroom").checked;

    let suitableRooms = rooms.filter(r =>
        r.capacity >= students &&
        (!needAC || r.hasAC) &&
        (!needWashroom || r.hasWashroom)
    );

    suitableRooms.sort((a, b) => a.capacity - b.capacity);

    if (suitableRooms.length === 0) {
        document.getElementById("output").innerText = " No room available";
    } else {
        let allocated = suitableRooms[0];
        document.getElementById("output").innerText =
            `✅ Room Allocated: Room ${allocated.roomNo} (Capacity ${allocated.capacity})`;
    }
}

function refreshAndReset() {
  localStorage.removeItem("rooms");  // delete data
  renderRooms();                      // update UI
}


displayRooms();
