// button status 
const buttonStatus = document.querySelectorAll("[button-status]");
// console.log(buttonStatus);
if (buttonStatus.length > 0) {
    let url = new URL(window.location.href);
    // console.log(url);
    buttonStatus.forEach(button => {
        button.addEventListener("click", (e) => {
            e.preventDefault();
            const status = button.getAttribute("button-status");
            // console.log(status);

            if (status) {
                url.searchParams.set("status", status);
            } else {
                url.searchParams.delete("status");
            }
            // console.log(url.href);
            window.location.href = url.href; // chuyển hướng sang trang khác
        });
    });
}
// end button status

// form search
const formSearch = document.querySelector("#form-search");
if (formSearch) {
    formSearch.addEventListener("submit", (e) => {
        e.preventDefault();
        let url = new URL(window.location.href);
        const keyword = e.target.elements.keyword.value;
        console.log(keyword);
        if (keyword) {
            url.searchParams.set("keyword", keyword);
        } else {
            url.searchParams.delete("keyword");
        };
        window.location.href = url.href;
    })
}
// end formSearch

// phân trang
const buttonsPagination = document.querySelectorAll("[button-pagination]");

if (buttonsPagination) {
    let url = new URL(window.location.href);
    buttonsPagination.forEach(button => {
        button.addEventListener("click", () => {
            const page = button.getAttribute("button-pagination");
            // console.log(page);

            url.searchParams.set("page", page);

            window.location.href = url.href;
        });
    });
}

// end phân trang


// check box multi
const checkboxMulti = document.querySelector("[checkbox-multi]")
if (checkboxMulti) {
    const inputCheckAll = checkboxMulti.querySelector("input[name='checkall']");
    const inputsId = checkboxMulti.querySelectorAll("input[name='id']");

    inputCheckAll.addEventListener("click", () => { // bắt sự kiện cho nút checkAll
        // console.log(inputCheckAll.checked); // kiểm tra xem nút checkAll có bật không 
        // trả về true nếu đang bật , và false nếu tắt
        if (inputCheckAll.checked) { // lặp qua từng ô input nhỏ
            inputsId.forEach(input => {
                input.checked = true; // chuyển tất cả các ô check nhỏ thành true
            });
        } else {
            inputsId.forEach(input => { // lặp qua từng ô input nhỏ
                input.checked = false;// chuyển tất cả các ô check nhỏ thành false
            });
        };
    });
    // nếu số lượng ô input bằng số lượng đã tích thì cho các inputCheckAll.cheked = true , else ... 
    inputsId.forEach(input => {
        input.addEventListener("click", () => {
            const countChecked = checkboxMulti.querySelectorAll("input[name='id']:checked").length;
            // đếm số các ô input đã check 
            // console.log(countChecked);
            if (countChecked == inputsId.length) {
                inputCheckAll.checked = true;
            } else {
                inputCheckAll.checked = false;
            }
        })
    })
}
// end check box multi


// Form Change Multi
const formChangeMulti = document.querySelector("[form-change-multi");
if (formChangeMulti) {
    formChangeMulti.addEventListener("submit", (e) => {
        e.preventDefault(); // code này khiến khi bấm áp dụng không load lại trang web
        const checkboxMulti = document.querySelector("[checkbox-multi]");
        const inputsChecked = checkboxMulti.querySelectorAll("input[name='id']:checked");

        const typeChange = e.target.elements.type.value;
        if (typeChange == "delete-all") {
            const isConfirm = confirm("Bạn có chắc chắn muốn xóa không ?");

            if (!isConfirm) {
                return;
            }
        }
        if (inputsChecked.length > 0) {
            let ids = [];
            const inputIds = formChangeMulti.querySelector("input[name='ids']");

            inputsChecked.forEach(input => {
                const id = input.value;

                if (typeChange == "change-position") {
                    const position = input.closest("tr").querySelector("input[name='position']").value;
                    ids.push(`${id}-${position}`);
                } else {
                    ids.push(id);
                }
            });
            inputIds.value = ids.join(", ");

            formChangeMulti.submit();
        } else {
            alert("Vui lòng chọn ít nhất 1 bản ghi")
        }
    })
}
// End Form Change Multi

// Thanh thông báo 
const showAlert = document.querySelector("[show-alert]");
if(showAlert){
    const time = parseInt(showAlert.getAttribute("data-time"));
    const closeAlert = showAlert.querySelector("[close-alert]")
    setTimeout(() =>{
        showAlert.classList.add("alert-hidden");
    }, time);
    closeAlert.addEventListener("click" , () =>{
        showAlert.classList.add("alert-hidden");
    })
}
// end thanh thông báo

//upload image
const uploadImage = document.querySelector("[upload-image]")
if(uploadImage){
    const uploadImageInput = document.querySelector("[upload-image-input]");
    const uploadImagePreview = document.querySelector("[upload-image-preview]");
    uploadImageInput.addEventListener("change" , (e)=>{
        const file = e.target.files[0];
        if(file){
            uploadImagePreview.src = URL.createObjectURL(file); // cái này không hiểu
            // làm thêm chắc năng bỏ chọn ảnh 
        }
    })



}
// end upload image