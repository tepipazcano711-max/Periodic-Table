const elements = [
  {number:1,symbol:"H",name:"Hydrogen",type:"reactive-nonmetal",group:1,period:1,image:"images/H.png",atomicMass:1.008,density:0.00009,meltingPoint:-259.16},
  {number:2,symbol:"He",name:"Helium",type:"noble-gas",group:18,period:1,image:"images/He.png",atomicMass:4.0026,density:0.00018,meltingPoint:-272.2},
  {number:3,symbol:"Li",name:"Lithium",type:"alkali-metal",group:1,period:2,image:"images/Li.png",atomicMass:6.94,density:0.534,meltingPoint:180.5},
  {number:4,symbol:"Be",name:"Beryllium",type:"alkaline-earth-metal",group:2,period:2,image:"images/Be.png",atomicMass:9.0122,density:1.848,meltingPoint:1287},
  {number:5,symbol:"B",name:"Boron",type:"metalloid",group:13,period:2,image:"images/B.png",atomicMass:10.81,density:2.34,meltingPoint:2075},
  {number:6,symbol:"C",name:"Carbon",type:"reactive-nonmetal",group:14,period:2,image:"images/C.png",atomicMass:12.011,density:2.26,meltingPoint:3550},
  {number:7,symbol:"N",name:"Nitrogen",type:"reactive-nonmetal",group:15,period:2,image:"images/N.png",atomicMass:14.007,density:0.00114,meltingPoint:-210},
  {number:8,symbol:"O",name:"Oxygen",type:"reactive-nonmetal",group:16,period:2,image:"images/O.png",atomicMass:15.999,density:0.00143,meltingPoint:-218.8},
  {number:9,symbol:"F",name:"Fluorine",type:"reactive-nonmetal",group:17,period:2,image:"images/F.png",atomicMass:18.998,density:0.0017,meltingPoint:-220},
  {number:10,symbol:"Ne",name:"Neon",type:"noble-gas",group:18,period:2,image:"images/Ne.png",atomicMass:20.180,density:0.0009,meltingPoint:-248.6},
  {number:11,symbol:"Na",name:"Sodium",type:"alkali-metal",group:1,period:3,image:"images/Na.png",atomicMass:22.990,density:0.971,meltingPoint:97.8},
  {number:12,symbol:"Mg",name:"Magnesium",type:"alkaline-earth-metal",group:2,period:3,image:"images/Mg.png",atomicMass:24.305,density:1.738,meltingPoint:650},
  {number:13,symbol:"Al",name:"Aluminum",type:"post-transition-metal",group:13,period:3,image:"images/Al.png",atomicMass:26.982,density:2.70,meltingPoint:660.3},
  {number:14,symbol:"Si",name:"Silicon",type:"metalloid",group:14,period:3,image:"images/Si.png",atomicMass:28.085,density:2.33,meltingPoint:1414},
  {number:15,symbol:"P",name:"Phosphorus",type:"reactive-nonmetal",group:15,period:3,image:"images/P.png",atomicMass:30.974,density:1.82,meltingPoint:44.2},
  {number:16,symbol:"S",name:"Sulfur",type:"reactive-nonmetal",group:16,period:3,image:"images/S.png",atomicMass:32.06,density:2.07,meltingPoint:115.2},
  {number:17,symbol:"Cl",name:"Chlorine",type:"reactive-nonmetal",group:17,period:3,image:"images/Cl.png",atomicMass:35.45,density:0.0032,meltingPoint:-101.5},
  {number:18,symbol:"Ar",name:"Argon",type:"noble-gas",group:18,period:3,image:"images/Ar.png",atomicMass:39.948,density:0.00178,meltingPoint:-189.3},
  {number:19,symbol:"K",name:"Potassium",type:"alkali-metal",group:1,period:4,image:"images/K.png",atomicMass:39.098,density:0.862,meltingPoint:63.5},
  {number:20,symbol:"Ca",name:"Calcium",type:"alkaline-earth-metal",group:2,period:4,image:"images/Ca.png",atomicMass:40.078,density:1.55,meltingPoint:842},
  {number:21,symbol:"Sc",name:"Scandium",type:"transition-metal",group:3,period:4,image:"images/Sc.png",atomicMass:44.956,density:2.99,meltingPoint:1541},
  {number:22,symbol:"Ti",name:"Titanium",type:"transition-metal",group:4,period:4,image:"images/Ti.png",atomicMass:47.867,density:4.54,meltingPoint:1668},
  {number:23,symbol:"V",name:"Vanadium",type:"transition-metal",group:5,period:4,image:"images/V.png",atomicMass:50.942,density:6.11,meltingPoint:1910},
  {number:24,symbol:"Cr",name:"Chromium",type:"transition-metal",group:6,period:4,image:"images/Cr.png",atomicMass:51.996,density:7.19,meltingPoint:1907},
  {number:25,symbol:"Mn",name:"Manganese",type:"transition-metal",group:7,period:4,image:"images/Mn.png",atomicMass:54.938,density:7.47,meltingPoint:1246},
  {number:26,symbol:"Fe",name:"Iron",type:"transition-metal",group:8,period:4,image:"images/Fe.png",atomicMass:55.845,density:7.87,meltingPoint:1538},
  {number:27,symbol:"Co",name:"Cobalt",type:"transition-metal",group:9,period:4,image:"images/Co.png",atomicMass:58.933,density:8.86,meltingPoint:1495},
  {number:28,symbol:"Ni",name:"Nickel",type:"transition-metal",group:10,period:4,image:"images/Ni.png",atomicMass:58.693,density:8.90,meltingPoint:1455},
  {number:29,symbol:"Cu",name:"Copper",type:"transition-metal",group:11,period:4,image:"images/Cu.png",atomicMass:63.546,density:8.96,meltingPoint:1085},
  {number:30,symbol:"Zn",name:"Zinc",type:"transition-metal",group:12,period:4,image:"images/Zn.png",atomicMass:65.38,density:7.14,meltingPoint:419.5},
];

const table = document.getElementById('periodic-table');
const frame = document.getElementById('element-frame');
const nameEl = document.getElementById('element-name');
const numberEl = document.getElementById('element-number');
const symbolEl = document.getElementById('element-symbol');
const typeEl = document.getElementById('element-type');
const imgEl = document.getElementById('element-image');
const atomicMassEl = document.getElementById('element-atomic-mass');
const densityEl = document.getElementById('element-density');
const meltingPointEl = document.getElementById('element-melting-point');

let currentIndex = null;

function showElement(index) {
  const el = elements[index];
  if (!el) return;

  nameEl.textContent = el.name;
  imgEl.src = el.image;
  numberEl.textContent = `Atomic Number: ${el.number}`;
  symbolEl.textContent = `Symbol: ${el.symbol}`;
  typeEl.textContent = `Type: ${el.type.replace(/-/g," ")}`;
  atomicMassEl.textContent = `Atomic Mass: ${el.atomicMass} u`;
  densityEl.textContent = `Density: ${el.density} g/cm³`;
  meltingPointEl.textContent = `Melting Point: ${el.meltingPoint} °C`;

  frame.classList.add('active');
  document.body.classList.add('blur-background');
  currentIndex = index;
}

elements.forEach((el, idx) => {
  const elemDiv = document.createElement('div');
  elemDiv.className = `element ${el.type}`;
  elemDiv.style.gridColumn = el.group;
  elemDiv.style.gridRow = el.period;
  elemDiv.innerHTML = `
    <div class="atomic-number">${el.number}</div>
    <div class="symbol">${el.symbol}</div>
    <div class="name">${el.name}</div>
  `;
  elemDiv.addEventListener('click', () => showElement(idx));
  table.appendChild(elemDiv);
});

document.getElementById('next-btn').addEventListener('click', () => {
  if (currentIndex === null) return;
  showElement((currentIndex + 1) % elements.length);
});

document.getElementById('prev-btn').addEventListener('click', () => {
  if (currentIndex === null) return;
  showElement((currentIndex - 1 + elements.length) % elements.length);
});

document.getElementById('back-btn').addEventListener('click', () => {
  frame.classList.remove('active');
  document.body.classList.remove('blur-background');
  currentIndex = null;
});
