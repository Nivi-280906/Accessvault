/* ---------------- SIGNUP ---------------- */
function signup() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const error = document.getElementById("error");

  if (!name || !email || !password) {
    error.innerText = "All fields required";
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  if (users.find(u => u.email === email)) {
    error.innerText = "User already exists";
    return;
  }

  users.push({ name, email, password });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Account created");
  location.href = "index.html";
}

/* ---------------- LOGIN ---------------- */
function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const error = document.getElementById("error");

  let users = JSON.parse(localStorage.getItem("users")) || [];

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (!user) {
    error.innerText = "Invalid credentials";
    return;
  }

  localStorage.setItem("currentUser", JSON.stringify(user));
  location.href = "dashboard.html";
}

/* ---------------- LOGOUT ---------------- */
function logout() {
  localStorage.removeItem("currentUser");
  location.href = "index.html";
}

/* ---------------- UPLOAD FILE ---------------- */
function uploadFile() {
  const filename = document.getElementById("filename").value;
  const purpose = document.getElementById("purpose").value;
  const msg = document.getElementById("msg");

  const user = JSON.parse(localStorage.getItem("currentUser"));
  let files = JSON.parse(localStorage.getItem("files")) || [];

  files.push({
    file: filename,
    purpose: purpose,
    owner: user.email
  });

  localStorage.setItem("files", JSON.stringify(files));
  msg.innerText = "File uploaded successfully. You are the owner.";
}

/* ---------------- DASHBOARD DATA ---------------- */
if (document.getElementById("userName")) {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const files = JSON.parse(localStorage.getItem("files")) || [];

  document.getElementById("userName").innerText = user.name;
  document.getElementById("userEmail").innerText = user.email;

  const myFiles = files.filter(f => f.owner === user.email);
  const list = document.getElementById("myFiles");

  if (myFiles.length === 0) {
    list.innerHTML = "<li>No files uploaded</li>";
  } else {
    myFiles.forEach(f => {
      const li = document.createElement("li");
      li.innerText = f.file + " (" + f.purpose + ")";
      list.appendChild(li);
    });
  }
}

/* ---------------- VIEW SHARED FILES ---------------- */
if (document.getElementById("sharedFiles")) {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const files = JSON.parse(localStorage.getItem("files")) || [];
  const list = document.getElementById("sharedFiles");

  const sharedFiles = files.filter(f => f.owner !== user.email);

  if (sharedFiles.length === 0) {
    list.innerHTML = "<li>No shared files</li>";
  } else {
    sharedFiles.forEach(f => {
      const li = document.createElement("li");
      li.innerText = f.file + " (Owner: " + f.owner + ")";
      list.appendChild(li);
    });
  }
}
// DASHBOARD TABLE VIEW
if (document.getElementById("fileTable")) {

  const user = JSON.parse(localStorage.getItem("currentUser"));
  document.getElementById("userName").innerText = user.name;

  const files = JSON.parse(localStorage.getItem("files")) || [];
  const table = document.getElementById("fileTable");

  files.forEach(f => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${f.file}</td>
      <td>${f.purpose}</td>
      <td>${f.owner}</td>
      <td>
        <button class="action-btn view">View</button>
        <button class="action-btn download">Download</button>
      </td>
    `;

    table.appendChild(tr);
  });
}
// UPLOAD FILE
function uploadFile() {
  const fileInput = document.getElementById("fileInput");
  const purpose = document.getElementById("purpose").value;
  const msg = document.getElementById("msg");

  if (fileInput.files.length === 0 || purpose === "") {
    msg.innerText = "Please select a file and purpose";
    return;
  }

  const fileName = fileInput.files[0].name;
  const user = JSON.parse(localStorage.getItem("currentUser"));

  let files = JSON.parse(localStorage.getItem("files")) || [];

  files.push({
    name: fileName,
    purpose: purpose,
    owner: user.email
  });

  localStorage.setItem("files", JSON.stringify(files));

  msg.innerText = "File uploaded successfully!";
}
