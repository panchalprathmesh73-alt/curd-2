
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
        stdid: 101,
        name: "Mina Kumar",
        email: "mk@gmail.com",
        phone: "2456789430",
        year: "2025-26",
        department: "Computer Science",
        feesStatus: "Paid"
    },
    {
        stdid: 102,
        name: "Nita Singh",
        email: "ns@gmail.com",
        phone: "8739882260",
        year: "2025-26",
        department: "IT",
        feesStatus: "Pending"
    },
    {
        stdid: 103,
        name: "Rahul Sharma",
        email: "rahul@gmail.com",
        phone: "9876543210",
        year: "2026-27",
        department: "Mechanical",
        feesStatus: "Partial"
    },
    {
        stdid: 104,
        name: "Priya Patil",
        email: "priya@gmail.com",
        phone: "8765432109",
        year: "2026-27",
        department: "Civil",
        feesStatus: "Paid"
    },
    {
        stdid: 105,
        name: "Amit Verma",
        email: "amit@gmail.com",
        phone: "7654321098",
        year: "2024-25",
        department: "Electrical",
        feesStatus: "Pending"
    }
];


const STORAGE_KEY = "StudentArr";

let studentArr = JSON.parse(localStorage.getItem(STORAGE_KEY)) || defaultStudentArr;

saveToLocalStorage();

function saveToLocalStorage() {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(studentArr)
    );
}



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

function onEdit(st){
    let edit_ID=st.getAttribute('data-id')
    let edit_OBJ=studentArr.find(ud=> ud.stdid == edit_ID)
    if (! edit_OBJ) return
    namecontrol.value = edit_OBJ.name;
    emailcontrol.value = edit_OBJ.email;
    phonecontrol.value = edit_OBJ.phone;
    yearcontrol.value = edit_OBJ.year;
    departmentcontrol.value=edit_OBJ.department;
    feesStatuscontrol.value=edit_OBJ.feesStatus;


    studentForm.setAttribute('edit-id', edit_ID);
    submitBtn.classList.add('d-none');
    updateBtn.classList.remove('d-none');
}


function onhanupdate(){
    let update_ID=studentForm.getAttribute('edit-id')
    let update_OBJ={
        stdid : update_ID,
         name : namecontrol.value,
         email : emailcontrol.value,
         phone : phonecontrol.value,
         year : yearcontrol.value,
         department : departmentcontrol.value,
         feesStatus : feesStatuscontrol.value,

    }

    let getindex = studentArr.findIndex(utd=> utd.stdid == update_ID);
    studentArr[getindex]=update_OBJ;

    saveToLocalStorage()
    
    createtable(studentArr);

    studentForm.reset();

    studentForm.removeAttribute('edit-id');

    submitBtn.classList.remove('d-none');

    updateBtn.classList.add('d-none');

}


function onRemove(ele) {

    let getconfirm = confirm(`Are you sure ?`);

    if (getconfirm) {

        let remove_ID = ele.getAttribute('data-id');

        let removeindex = studentArr.findIndex(
            trans => trans.stdid == remove_ID
        );

        studentArr.splice(removeindex, 1);
        saveToLocalStorage()
        createtable(transportArr);

    }

}


studentForm.addEventListener('submit', onhandlesub)
updateBtn.addEventListener('click',onhanupdate)


