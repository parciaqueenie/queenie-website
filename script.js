/* ACCOUNT */
const OWNER_USERNAME = "queenie parcia";
const OWNER_PASSWORD = "09701274497";
const $ = id => document.getElementById(id);


/* LOGIN */
function login() {
    if ($("username").value.trim() === OWNER_USERNAME &&
        $("password").value.trim() === OWNER_PASSWORD) {
        sessionStorage.setItem("auth", "yes");
        location.href = "dashboard.html";
    } else {
        $("status").textContent = "Wrong login";
    }
}

/* PROTECT PAGE */
if (location.pathname.includes("dashboard.html")) {
    if (sessionStorage.getItem("auth") !== "yes")
        location.href = "index.html";
    else window.onload = loadProjects;
}

/* LOGOUT */
function logout() {
    sessionStorage.clear();
    location.href = "index.html";
}

/* SAVE PROJECT */
function saveProject() {

    let projects = JSON.parse(localStorage.getItem("vault")) || [];
    let index = $("editIndex").value;

    let data = {
        title: $("title").value,
        desc: $("desc").value,
        image: ""
    };

    const file = $("image").files[0];

    if (file) {
        let reader = new FileReader();
        reader.onload = e => {
            data.image = e.target.result;
            finalize(projects, index, data);
        };
        reader.readAsDataURL(file);
    } else {
        if (index !== "") data.image = projects[index].image;
        finalize(projects, index, data);
    }
}

function finalize(projects, index, data) {
    if (index === "") projects.push(data);
    else projects[index] = data;

    localStorage.setItem("vault", JSON.stringify(projects));
    clearForm();
    loadProjects();
}

/* LOAD */
function loadProjects() {

    let list = $("projectList");
    let projects = JSON.parse(localStorage.getItem("vault")) || [];

    if (projects.length === 0) {
        list.innerHTML = "<p>No projects yet</p>";
        return;
    }

    list.innerHTML = "";

    projects.forEach((p, i) => {

                let bullets = p.desc.split("\n").map(t => `<li>${t}</li>`).join("");

                list.innerHTML += `
        <div class="card">
            ${p.image?`<img src="${p.image}">`:""}
            <h3>${p.title}</h3>
            <ul>${bullets}</ul>

            <div class="actions">
                <button onclick="editProject(${i})">Edit</button>
                <button onclick="deleteProject(${i})">Delete</button>
            </div>
        </div>`;
    });
}

/* EDIT */
function editProject(i){
    let p=JSON.parse(localStorage.getItem("vault"))[i];

    $("title").value=p.title;
    $("desc").value=p.desc;
    $("editIndex").value=i;

    scrollTo({top:0,behavior:"smooth"});
}

/* DELETE */
function deleteProject(i){
    let projects=JSON.parse(localStorage.getItem("vault"));
    projects.splice(i,1);
    localStorage.setItem("vault",JSON.stringify(projects));
    loadProjects();
}

/* CLEAR */
function clearForm(){
    $("title").value="";
    $("desc").value="";
    $("image").value="";
    $("editIndex").value="";
}