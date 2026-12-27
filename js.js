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

//new. adding grades for each subject
function grades(x){
    if(x > 100){return 'cheating'; alert('u fail u cheater')}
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

//docuument write
document.write('<b>' + namee + ' - ' + rollnum + ' - ' + cClass + '</b><br><br>')
document.write("<b><i>Subject vise: </i></b><br>" + "english = " + engM + grades(engM) +'<br> maths = ' + mathsM + grades(mathsM) + '<br> urdu = ' + urduM + grades(urduM) + '<br> computer = ' + csM + grades(csM) + '<br> physics = ' + phyM + grades(phyM) + '<br> chemistry = ' + chemM + grades(chemM) + '<br> islamiat = ' + islM + grades(islM) )
document.write("<br> <br> total marks = " + totalmarks + '<br> obtained marks = ' + obmarks + '<br> total percentage = ' + totalpercent + '%')