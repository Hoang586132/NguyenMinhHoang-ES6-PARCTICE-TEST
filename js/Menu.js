import Sanpham from "./sanpham.js";
let danhsach = initData();
Menu();
function Menu() {
    let choose;
    do{
        choose = Number(
            prompt(
               " Thông tin sản phẩm\n" +
                 "1. Danh sách sản phẩm\n" +
                 "2. Thêm sản phẩm\n" +
                 "3. Chỉnh sửa sản phẩm\n" +
                 "4. Xóa sản phẩm\n" +
                 "5. Thoát\n" +
                 "Chọn chức Năng: "
            )
        );
        switch (choose) {
            case 1:
                displayList(danhsach);
                break;
            case 2:
                addSanpham();
                break;
            case 3:
                editSanpham();
                break;    
             case 4:
                deleteSanpham();
                break;
             case 5:
                searchSanphamByPrice();
                break; 
             case 6:
                sortSanphamByQuantily();
                break;
             case 0:
               alert("Cam on ban");
                break; 
            default :  
                alert("khong hop le")                                     
        }
    }while (choose !=0)
}
function initData() {
    return [
      New Sanpham("banh kep", 2000, 1);
      New Sanpham("keo", 1000, 1);
      New Sanpham(" kem", 5000, 1);
      
    ];
}
function Sanpham(sanphams) {
    if(sanphams.length === 0){
        alert("khong tim thay san pham");
        return;
    }
    let result = "danh sach san pham:\n";
    sanphams.forEach((sanpham, index) =>{
        result += `${index + 1} . Name: ${sanpham.name}, Price: ${sanpham.price}, Quantily: ${sanpham.quantily}\n`;

    });
    alert (result);
}
function addSanpham() {
    let name = prompt("nhap ten san pham");
    let price = Number(prompt("gia"));
    let quantily = Number(prompt("so luong"));
    danhsach.push(new Sanpham(name, price, quantily ));
    alert("them san pham thanh cong")
    displayList(danhsach);
}
function editSanpham() {
    displayList(Sanpham);
    let index = Number(prompt("nhap san pham sua")) - 1;
    if (index<0 || index>= Sanpham.length) {
        alert("ko tim thay");
        return
    }
    let sanpham=danhsach(index)
    sanpham name = prompt("nhap ten san pham moi");
    Sanpham price = Number(prompt("gia moi"));
    sanpham quantily = Number(prompt("so luong"));
    danhsach.push(new Sanpham(name, price, quantily ));
    alert("them san pham thanh cong")
    displayList(danhsach);
}
Menu();