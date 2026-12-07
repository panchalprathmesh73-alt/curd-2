
const cl = console.log;

const studentForm = document.getElementById('studentForm');
const namecontrol = document.getElementById('name');
const emailcontrol = document.getElementById('email');
const phonecontrol = document.getElementById('phone');
const yearcontrol = document.getElementById('year');
const departmentcontrol = document.getElementById('department');
const feesStatuscontrol = document.getElementById('feesStatus');

const submitBtn = document.getElementById('submitBtn');
const updateBtn = document.getElementById('updateBtn');
const studentContainer = document.getElementById('studentContainer');

const defaultStudentArr = [
    {
        stdid: 103,
        name: "Neha Verma",
        email: "neha@gmail.com",
        phone: "9876543212",
        year: "2024-25",
        department: "Electrical",
        feesStatus: "Paid"
    },
    {
        stdid: 104,
        name: "Priya Singh",
        email: "priya@gmail.com",
        phone: "9876543213",
        year: "2022-23",
        department: "Civil",
        feesStatus: "Pending"
    },
    {
        stdid: 105,
        name: "Amit Verma",
        email: "amit@gmail.com",
        phone: "7654321098",
        year: "2024-25",
        department: "Electrical",
        feesStatus: "Pending"
    },
    {
        stdid: 106,
        name: "Rahul Kumar",
        email: "rahul@gmail.com",
        phone: "9876543215",
        year: "2023-24",
        department: "Computer Science",
        feesStatus: "Paid"
    },
    {
        stdid: 107,
        name: "Sneha Joshi",
        email: "sneha@gmail.com",
        phone: "9876543216",
        year: "2024-25",
        department: "Information Technology",
        feesStatus: "Pending"
    },
    {
        stdid: 108,
        name: "Karan Mehta",
        email: "karan@gmail.com",
        phone: "9876543217",
        year: "2022-23",
        department: "Mechanical",
        feesStatus: "Paid"
    },
    {
        stdid: 109,
        name: "Pooja Deshmukh",
        email: "pooja@gmail.com",
        phone: "9876543218",
        year: "2023-24",
        department: "Civil",
        feesStatus: "Pending"
    },
    {
        stdid: 110,
        name: "Sahil More",
        email: "sahil@gmail.com",
        phone: "9876543219",
        year: "2024-25",
        department: "Electronics",
        feesStatus: "Paid"
    }
];

const STORAGE_KEY = "StudentArr";

let studentArr = JSON.parse(
    localStorage.getItem(STORAGE_KEY)
) || defaultStudentArr;

saveToLocalStorage();

// SAVE LOCAL STORAGE
function saveToLocalStorage() {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(studentArr)
    );

}

// CREATE TABLE
function createtable(Arr) {

    let result = "";

    Arr.forEach((std, i) => {

        result += `
            <tr>
                <td>${i + 1}</td>
                <td>${std.name}</td>
                <td>${std.email}</td>
                <td>${std.phone}</td>
                <td>${std.year}</td>
                <td>${std.department}</td>
                <td>${std.feesStatus}</td>

                <td>
                    <button class="btn btn-warning btn-sm"
                    data-id="${std.stdid}"
                    onclick="onEdit(this)">EDIT</button>
                </td>

                <td>
                    <button class="btn btn-danger btn-sm"
                    data-id="${std.stdid}"
                    onclick="onRemove(this)">REMOVE</button>
                </td>
            </tr>
        `;

    });

    studentContainer.innerHTML = result;

}

createtable(studentArr);


// CREATE FUNCTION
function onhandlesub(sud) {

    sud.preventDefault();

    let studentobj = {

        stdid: Date.now(),

        name: namecontrol.value.trim(),

        email: emailcontrol.value.trim(),

        phone: phonecontrol.value.trim(),

        year: yearcontrol.value,

        department: departmentcontrol.value,

        feesStatus: feesStatuscontrol.value

    };

    studentArr.push(studentobj);

    saveToLocalStorage();

    createtable(studentArr);

    studentForm.reset();

}


// EDIT FUNCTION
function onEdit(st) {

    let edit_ID = st.getAttribute('data-id');

    let edit_OBJ = studentArr.find(
        ud => ud.stdid == edit_ID
    );

    if (!edit_OBJ) return;

    namecontrol.value = edit_OBJ.name;
    emailcontrol.value = edit_OBJ.email;
    phonecontrol.value = edit_OBJ.phone;
    yearcontrol.value = edit_OBJ.year;
    departmentcontrol.value = edit_OBJ.department;
    feesStatuscontrol.value = edit_OBJ.feesStatus;

    studentForm.setAttribute('edit-id', edit_ID);

    submitBtn.classList.add('d-none');
    updateBtn.classList.remove('d-none');

}



function onhanupdate() {

    let update_ID = studentForm.getAttribute('edit-id');

    let getindex = studentArr.findIndex(
        utd => utd.stdid == update_ID
    );

    let update_OBJ = {

        stdid: update_ID,

        name: namecontrol.value.trim(),

        email: emailcontrol.value.trim(),

        phone: phonecontrol.value.trim(),

        year: yearcontrol.value,

        department: departmentcontrol.value,

        feesStatus: feesStatuscontrol.value

    };

    studentArr[getindex] = update_OBJ;

    saveToLocalStorage();

    createtable(studentArr);

    studentForm.reset();

    studentForm.removeAttribute('edit-id');

    submitBtn.classList.remove('d-none');
    updateBtn.classList.add('d-none');

}



function onRemove(ele) {

    let getconfirm = confirm('Are you sure?');

    if (getconfirm) {

        let remove_ID = ele.getAttribute('data-id');

        let removeindex = studentArr.findIndex(
            trans => trans.stdid == remove_ID
        );

        if (removeindex === -1) return;

        studentArr.splice(removeindex, 1);

        saveToLocalStorage();

        createtable(studentArr);

    }

}



studentForm.addEventListener('submit', onhandlesub);

updateBtn.addEventListener('click', onhanupdate);
