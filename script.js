//Area of a triangle


const calculateTriangleArea = () => {
    const height = document.getElementById('triangleinput').value
    const base = document.getElementById('triangleinput').value
    const h = 0.5
    const answer = (h * (height * base)).toFixed(2)
    // console.log(areaOfATriangle);
    console.log(`${answer}cm²`);
    console.log(triangleDisplay.innerHTML);
    triangleDisplay.innerHTML = `<h3 class="text-primary text-center">${answer}cm²</h3>`
}

////area of a square
const calculateSquareArea = () => {
    const length = document.getElementById('squareinput').value
    const answer = ((length ** 2)).toFixed(2)
    console.log(`${answer}cm²`);
    console.log(squareDisplay.innerHTML);
    squareDisplay.innerHTML = `<h3 class="text-primary text-center">${answer}cm²</h3>`

}


//area of a circle

const calculateCircleArea = () => {
    const pi = 22 / 7
    const radius = document.getElementById('circleinput').value
    //console.log(circle);
    const answer = (pi * (radius ** 2)).toFixed(2)
    console.log(`${answer}cm²`);
    console.log(circleDisplay.innerHTML);
    circleDisplay.innerHTML = `<h3 class="text-primary text-center">${answer}cm²</h3>`
}


//area of a quadrilateral                                                                                                                                                                                          
const calculateQuadrilateralArea = () => {

    const l1 = document.getElementById('quadrilateralinput').value
    const l2 = document.getElementById('quadrilateralinput').value
    const l3 = document.getElementById('quadrilateralinput').value
    const l4 = document.getElementById('quadrilateralinput').value
    const answer = ((l1)*(l2)*(l3)*(l4)).toFixed(2)
    console.log(`${answer}cm²`);
    console.log(quadrilateralDisplay.innerHTML);
    quadrilateralDisplay.innerHTML = `<h3 class="text-primary text-center">${answer}cm²</h3>`
}




//area of a rhombus
const calculateRhombuseArea = () => {
 const  d1 = document.getElementById('rhombusinput').value
const d2 = document.getElementById('rhombusinput').value
const two = 2
const answer = ((d1 * d2) /2)
// console.log(areaOfARhomdus);
console.log(`${answer}cm²`);
console.log(rhombusDisplay.innerHTML);
rhombusDisplay.innerHTML = `<h3 class="text-primary text-center" >${answer}cm²</h3>`

}


//area of a trapezium
calculateTrapeziumArea = () => {
const b1 = document.getElementById('trapeziuminput').value
const b2 = document.getElementById('trapeziuminput').value
const h = document.getElementById('trapeziuminput').value
const answer = ((b1 + b2) * h /2).toFixed(2)
console.log(`${answer}cm²`);
console.log(trapeziumDisplay.innerHTML);
trapeziumDisplay.innerHTML = `<h3 class="text-primary text-center" >${answer}cm²</h3>` 


}



//area of a parellerogram
const calculateParellerogramArea = () => {
const b = document.getElementById('parellerograminput').value
const h = document.getElementById('parellerograminput').value
const answer = ((b * h)).toFixed(2) 
console.log(`${answer}cm²`);
console.log(parellerogramDisplay.innerHTML);
parellerogramDisplay.innerHTML = `<h3 class="text-primary text-center">${answer}cm²</h3>`
}

//MBI


const calculateMbiArea = () => {
    const W = document.getElementById('mbiinput').value
const h1 = 1.75
const answer = ((w)/1.75 ** 2).toFixed(2)
console.log(`${answer}cm²`);
console.log(mbiDisplay.innerHTML);
mbiDisplay.innerHTML = `<h3 class="text-primary text-center">${answer}cm²</h3>`

}

