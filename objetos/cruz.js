import * as THREE from "./three.module.js"; 

export default function cruz({x,y,z}){


//cruz horizontal
var cruzh = new THREE.BoxGeometry(0.864, 6.623, 0.855); 
var mat01 = new THREE.MeshLambertMaterial({
    color:0xA0522D, side:THREE.DoubleSide, 
});

var mesh24 = new THREE.Mesh(cruzh,mat01);
//scene.add(mesh24);
mesh24.position.set(0.029, 2.607, 0.000); 
mesh24.rotation.z = 89.53

//cruz vertical
var cruzv = new THREE.BoxGeometry(1.134, 6.623, 0.855); 
var mat01 = new THREE.MeshLambertMaterial({
    color:0xA0522D, side:THREE.DoubleSide, 
});

var mesh25 = new THREE.Mesh(cruzv,mat01);
//scene.add(mesh25);
mesh25.position.set(0.000, 2.106, 0.000); 

//circulo izquierdo
var circuloi = new THREE.TetrahedronGeometry(0.300, 20); 
var mat02 = new THREE.MeshLambertMaterial({
    color:0xFFFFFF, side:THREE.DoubleSide, 
});

var mesh26 = new THREE.Mesh(circuloi,mat02);
//scene.add(mesh26);
mesh26.position.set(-2.475, 2.637, 0.360); 

//circulo derecho
var circulod = new THREE.TetrahedronGeometry(0.300, 20);
var mat02 = new THREE.MeshLambertMaterial({
    color:0xFFFFFF, side:THREE.DoubleSide, 
});

var mesh27 = new THREE.Mesh(circulod,mat02);
//scene.add(mesh27);
mesh27.position.set(2.475, 2.637, 0.360); 

//circulo superior
var circulosup = new THREE.TetrahedronGeometry(0.300, 20); 
var mat02 = new THREE.MeshLambertMaterial({
    color:0xFFFFFF, side:THREE.DoubleSide, 
});

var mesh28 = new THREE.Mesh(circulosup,mat02);
//scene.add(mesh28);
mesh28.position.set(0.009, 4.425, 0.360); 

//circulo inferior
var circuloin = new THREE.TetrahedronGeometry(0.300, 20); 
var mat02 = new THREE.MeshLambertMaterial({
    color:0xFFFFFF, side:THREE.DoubleSide, 
});

var mesh29 = new THREE.Mesh(circuloin,mat02);
//scene.add(mesh29);
mesh29.position.set(0.009, 0.225, 0.360); 

//circulo de en medio
var circulome = new THREE.TetrahedronGeometry(0.345, 20); 
var mat02 = new THREE.MeshLambertMaterial({
    color:0xFFFFFF, side:THREE.DoubleSide, 
});

var mesh30 = new THREE.Mesh(circulome,mat02);
//scene.add(mesh30);
mesh30.position.set(0.009, 2.577, 0.360); 

const CR = new THREE.Group();
CR.add(mesh24,mesh25,mesh26,mesh27,mesh28,mesh29,mesh30);
CR.position.set(x,y,z);
    
    
     return CR;
}
