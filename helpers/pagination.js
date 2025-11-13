module.exports = (objectPagination, query,countProduct) =>{
    if(query.page){
        objectPagination.currentPage = parseInt(query.page); 
    }

    objectPagination.skip = (objectPagination.currentPage-1)*objectPagination.limitItems;

    const totalPage = Math.ceil(countProduct/objectPagination.limitItems); // tính ra tổng số trang
    // console.log(totalPage);
    // console.log(countProduct);
    objectPagination.totalPage = totalPage; // add thêm số trang vào object
    return objectPagination
}