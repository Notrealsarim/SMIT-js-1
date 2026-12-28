var namee = prompt('enter name')
var rollnum = prompt('enter rollnumber')
var cClass = prompt('enter class')

var engM = Number(prompt('enter marks for english'))
var mathsM = Number(prompt('enter marks for maths'))
var urduM = Number(prompt('enter marks for urdu'))
var phyM = Number(prompt('enter marks for physics'))
var chemM = Number(prompt('enter marks for chemistry'))
var csM = Number(prompt('enter marks for compsci'))
var islM = Number(prompt('enter marks for islamiat'));

//new. adding grades for each subject
function grades(x){
    if(x > 100){alert('u fail u cheater');return 'cheating';}
   else if (x >= 90){return 'A'} 
   else if (x >= 80){return 'B'} 
   else if (x >= 65){return 'C'} 
   else if (x >= 50){return 'D'} 
   
   else {return 'Ungraded'}

}




//calculating
var totalmarks = 700;
var obmarks = engM + mathsM + urduM + csM + phyM + chemM + islM;
var totalpercent = (obmarks / totalmarks) * 100;
var totalgrades = grades(totalpercent)

// //docuument write
// document.write('<b>' + namee + ' - ' + rollnum + ' - ' + cClass + '</b><br><br>')
// document.write("<b><i>Subject vise: </i></b><br>" + "english = " + engM + grades(engM) +'<br> maths = ' + mathsM + grades(mathsM) + '<br> urdu = ' + urduM + grades(urduM) + '<br> computer = ' + csM + grades(csM) + '<br> physics = ' + phyM + grades(phyM) + '<br> chemistry = ' + chemM + grades(chemM) + '<br> islamiat = ' + islM + grades(islM) )
// document.write("<br> <br> total marks = " + totalmarks + '<br> obtained marks = ' + obmarks + '<br> total percentage = ' + totalpercent + '%')

document.getElementById("studentname").textContent = namee
document.getElementById("roll").textContent = rollnum
document.getElementById("class").textContent = cClass


document.getElementById('eng').textContent = engM
document.getElementById('urdu').textContent = urduM
document.getElementById('maths').textContent = mathsM
document.getElementById('chem').textContent = chemM
document.getElementById('phy').textContent = phyM
document.getElementById('cs').textContent = csM
document.getElementById('isl').textContent = islM

document.getElementById('engG').textContent = grades(engM)
document.getElementById('urduG').textContent = grades(urduM)
document.getElementById('mathsG').textContent = grades(mathsM)
document.getElementById('chemG').textContent = grades(chemM)
document.getElementById('phyG').textContent = grades(phyM)
document.getElementById('csG').textContent = grades(csM)
document.getElementById('islG').textContent = grades(islM)

document.getElementById('total').textContent = totalmarks
document.getElementById('percent').textContent = totalpercent.toFixed(2) + '%'
document.getElementById('ob').textContent = obmarks
document.getElementById('totalG').textContent = grades(totalpercent)