function tinhNamNhuan() {
  let nam = document.getElementById("so").value;
  let namNhuan = parseInt(nam);
  if ((namNhuan % 4 == 0 && namNhuan % 100 != 0) || namNhuan % 400 == 0) {
    alert(namNhuan + " là năm nhuận");
  } else {
    alert(namNhuan + " không phải là năm nhuận");
  }
}
