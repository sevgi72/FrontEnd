function average(){
    let math=Number(document.getElementById("mark-math").value);
    let history=Number(document.getElementById("mark-history").value);
    let english=Number(document.getElementById("mark-english").value);
    let spanish=Number(document.getElementById("mark-spanish").value);
    let chemistry=Number(document.getElementById("mark-chemistry").value);
    let physics=Number(document.getElementById("mark-physics").value);
    let average=0;
    average=(math+physics+chemistry+spanish+english+history)/6;
    document.getElementById("result").value=average;
}