var namee = prompt('enter name')
var rollnum = prompt('enter rollname')
var cClass = prompt('enter class')

var engM = Number(prompt('enter marks for english'))
var mathsM = Number(prompt('enter marks for maths'))
var urduM = Number(prompt('enter marks for urdu'))
var csM = Number(prompt('enter marks for compsci'))
var phyM = Number(prompt('enter marks for physics'))
var chemM = Number(prompt('enter marks for chemistry'))
var islM = Number(prompt('enter marks for islamiat'));



//text
var totalmarks = 700;
var obmarks = engM + mathsM + urduM + csM + phyM + chemM + islM;
var totalpercent = (obmarks / totalmarks) * 100;

document.write(namee + ' - ' + rollnum + ' - ' + cClass + '<br>')
document.write("subject vise: <br>" + "english = " + engM + '<br> maths = ' + mathsM + '<br> urdu = ' + urduM + '<br> computer = ' + csM + '<br> physics = ' + phyM + '<br> chemistry = ' + chemM + '<br> islamiat = ' + islM)
document.write("<br> <br> total marks = " + totalmarks + '<br> obtained marks = ' + obmarks + '<br> total percentage = ' + totalpercent + '%')