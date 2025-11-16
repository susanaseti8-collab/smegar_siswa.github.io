var form = document.getElementById("myForm"),
    imgInput = document.querySelector(".img"),
    file = document.getElementById("imgInput"),
    userName = document.getElementById("nama"),
    nis = document.getElementById("nis"),
    kelas = document.getElementById("kelas"),
    umur = document.getElementById("umur"),
    hp = document.getElementById("hp"),
    email = document.getElementById("email"),
    wKelas = document.getElementById("wKelas"),
    submitBtn = document.querySelector(".submit"),
    userInfo = document.getElementById("data"),
    modal = document.getElementById("userForm"),
    modalTitle = document.querySelector("#userForm .modal-title"),
    newUserBtn = document.querySelector(".newUser")


let getData = localStorage.getItem('userProfile') ? JSON.parse(localStorage.getItem('userProfile')) : []

let isEdit = false, editId
showInfo()

newUserBtn.addEventListener('click', ()=> {
    submitBtn.innerText = 'Submit',
    modalTitle.innerText = "Input Data Siswa"
    isEdit = false
    imgInput.src = "./image/Profile Icon.webp"
    form.reset()
})


file.onchange = function(){
    if(file.files[0].size < 1000000){  // 1MB = 1000000
        var fileReader = new FileReader();

        fileReader.onload = function(e){
            imgUrl = e.target.result
            imgInput.src = imgUrl
        }

        fileReader.readAsDataURL(file.files[0])
    }
    else{
        alert("Maaf File Anda Terlalu Besar (Max 1MB!")
    }
}


function showInfo(){
    document.querySelectorAll('.employeeDetails').forEach(info => info.remove())
    getData.forEach((element, index) => {
        let createElement = `<tr class="employeeDetails">
            <td>${index+1}</td>
            <td><img src="${element.picture}" alt="" width="50" height="50"></td>
            <td>${element.employeeNama}</td>
            <td>${element.employeeNis}</td>
            <td>${element.employeeKelas}</td>
            <td>${element.employeeUmur}</td>
            <td>${element.employeeHp}</td>
            <td>${element.employeeEmail}</td>
            <td>${element.startWkelas}</td>


            <td>
                <button class="btn btn-success" onclick="readInfo('${element.picture}', '${element.employeeNama}', '${element.employeeNis}', '${element.employeeKelas}', '${element.employeeUmur}', '${element.employeeHp}', '${element.employeeEmail}', '${element.startWkelas}')" data-bs-toggle="modal" data-bs-target="#readData"><i class="bi bi-eye"></i></button>

                <button class="btn btn-primary" onclick="editInfo(${index}, '${element.picture}', '${element.employeeNama}', '${element.employeeNis}', '${element.employeeKelas}', '${element.employeeUmur}', '${element.employeeHp}', '${element.employeeEmail}', '${element.startWkelas}')" data-bs-toggle="modal" data-bs-target="#userForm"><i class="bi bi-pencil-square"></i></button>

                <button class="btn btn-danger" onclick="deleteInfo(${index})"><i class="bi bi-trash"></i></button>
                            
            </td>
        </tr>`

        userInfo.innerHTML += createElement
    })
}
showInfo()


function readInfo(pic, nama, nis, kelas, umur, hp, email, wKelas){
    document.querySelector('.showImg').src = pic,
    document.querySelector('#showNama').value = nama,
    document.querySelector("#showNis").value = nis,
    document.querySelector("#showKelas").value = kelas,
    document.querySelector("#showUmur").value = umur,
    document.querySelector("#showHp").value = hp,
    document.querySelector("#showEmail").value = email,
    document.querySelector("#showsWkelas").value = wKelas
}


function editInfo(index, pic, nama, Nis, Kelas, Umur, Hp, Email, Wkelas){
    isEdit = true
    editId = index
    imgInput.src = pic
    userName.value = nama
    nis.value = Nis
    kelas.value =Kelas
    umur.value = Umur,
    hp.value = Hp,
    email.value = Email,
    wKelas.value = Wkelas

    submitBtn.innerText = "Update"
    modalTitle.innerText = "Edit Data Siswa"
}


function deleteInfo(index){
    if(confirm("Apakah Anda Yakin Ingin Menghapus Data Ini?")){
        getData.splice(index, 1)
        localStorage.setItem("userProfile", JSON.stringify(getData))
        showInfo()
    }
}


form.addEventListener('submit', (e)=> {
    e.preventDefault()

    const information = {
        picture: imgInput.src == undefined ? "./image/Profile Icon.webp" : imgInput.src,
        employeeNama: userName.value,
        employeeNis: nis.value,
        employeeKelas: kelas.value,
        employeeUmur: umur.value,
        employeeHp: hp.value,
        employeeEmail: email.value,
        startWkelas: wKelas.value
    }

    if(!isEdit){
        getData.push(information)
    }
    else{
        isEdit = false
        getData[editId] = information
    }

    localStorage.setItem('userProfile', JSON.stringify(getData))

    submitBtn.innerText = "Submit"
    modalTitle.innerHTML = "Input Data Siswa"

    showInfo()

    form.reset()

    imgInput.src = "./image/Profile Icon.webp"  


    // modal.style.display = "none"
    // document.querySelector(".modal-backdrop").remove()

})