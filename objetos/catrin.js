import * as THREE from "./three.module.js"; 

export default function catrin({x,y,z}){

//pie izquierdo
var pieiz = new THREE.BoxGeometry(0.879,1.068,2.328);
var mat01 = new THREE.MeshLambertMaterial({
    color:0x572525, side:THREE.DoubleSide, 
});
var mesh1 = new THREE.Mesh(pieiz,mat01);
mesh1.position.set(0.000,0.660,-1.515);

//pie derecho
var piernaiz = new THREE.BoxGeometry(0.879,1.068,2.328);
var mat01 = new THREE.MeshLambertMaterial({
    color:0x572525, side:THREE.DoubleSide, 
});
var mesh2 = new THREE.Mesh(piernaiz,mat01);
mesh2.position.set(0.000,0.660,1.647);

//pierna izquierda
var piernaiz = new THREE.BoxGeometry(0.940,3.927,1.318);
var mat01 = new THREE.MeshLambertMaterial({
    color:0x000080, side:THREE.DoubleSide, 
});
var mesh3 = new THREE.Mesh(piernaiz,mat01);
mesh3.position.set(0.000,3.233,-0.909);

//pierna derecha
var piernader = new THREE.BoxGeometry(0.940,3.927,1.318);
var mat01 = new THREE.MeshLambertMaterial({
    color:0x000080, side:THREE.DoubleSide, 
});
var mesh4 = new THREE.Mesh(piernader,mat01);
mesh4.position.set(0.000,3.233,0.909);

//camisa
var camisa = new THREE.BoxGeometry(0.980,4.470,1.110);
var mat01 = new THREE.MeshLambertMaterial({
    color:0xFFFFFF, side:THREE.DoubleSide, 
});
var mesh5 = new THREE.Mesh(camisa,mat01);
mesh5.position.set(-0.003,7.518,0.000);

//saco izquierdo
var sacoiz = new THREE.BoxGeometry(0.980,4.470,2.159);
var mat01 = new THREE.MeshLambertMaterial({
    color:0x000080, side:THREE.DoubleSide, 
});
var mesh6 = new THREE.Mesh(sacoiz,mat01);
mesh6.position.set(0.000,7.185,-0.756);

//saco derecho
var sacoder = new THREE.BoxGeometry(0.980,4.470,1.593);
var mat01 = new THREE.MeshLambertMaterial({
    color:0x000080, side:THREE.DoubleSide, 
});
var mesh7 = new THREE.Mesh(sacoder,mat01);
mesh7.position.set(0.000,7.185,1.059);

//brazo izquierdo
var brazoiz = new THREE.BoxGeometry(0.849,3.945,0.852);
var mat01 = new THREE.MeshLambertMaterial({
    color:0x000080, side:THREE.DoubleSide, 
});
var mesh8 = new THREE.Mesh(brazoiz,mat01);
mesh8.position.set(0.000,7.929,-2.178);
mesh8.rotation.x=-21.30

//brazo derecho
var brazoder = new THREE.BoxGeometry(0.849,3.945,0.852);
var mat01 = new THREE.MeshLambertMaterial({
    color:0x000080, side:THREE.DoubleSide, 
});
var mesh9 = new THREE.Mesh(brazoder,mat01);
mesh9.position.set(0.000,7.892,2.412);
mesh9.rotation.x=21.30

//cuello
var cuello = new THREE.BoxGeometry(0.648,4.674,1.212);
var mat01 = new THREE.MeshLambertMaterial({
    color:0xFFFFFF, side:THREE.DoubleSide, 
});
var mesh10 = new THREE.Mesh(cuello,mat01);
mesh10.position.set(-0.003,8.948,0.000);

//cabeza
var cabeza = new THREE.TetrahedronGeometry(2.378, 20);
var mat02 = new THREE.MeshLambertMaterial({
    color:0xFFFFFF, side:THREE.DoubleSide, 
});
var mesh11 = new THREE.Mesh(cabeza,mat02);
mesh11.position.set(0.000,12.341,0.000);

//mano izquierdda
var manoiz = new THREE.TetrahedronGeometry(0.648, 20);
var mat02 = new THREE.MeshLambertMaterial({
    color:0xFFFFFF, side:THREE.DoubleSide, 
});
var mesh12 = new THREE.Mesh(manoiz,mat02);
mesh12.position.set(0.000,6.159,-3.567);

//mano derecha
var manoder = new THREE.TetrahedronGeometry(0.648, 20);
var mat02 = new THREE.MeshLambertMaterial({
    color:0xFFFFFF, side:THREE.DoubleSide, 
});
var mesh13 = new THREE.Mesh(manoder,mat02);
mesh13.position.set(0.000,6.159,3.729);

//sombrero 
var sombrero = new THREE.CylinderGeometry(2.592,1.620,2.621,250);
var mat02 = new THREE.MeshLambertMaterial({
    color:0x572525, side:THREE.DoubleSide, 
});
var mesh14 = new THREE.Mesh(sombrero,mat02);
mesh14.position.set(0.000,13.649,0.000);

//ojo izquierdo
var ojoiz = new THREE.TetrahedronGeometry(0.600, 20);
var mat02 = new THREE.MeshLambertMaterial({
    color:0x000000, side:THREE.DoubleSide, 
});
var mesh15 = new THREE.Mesh(ojoiz,mat02);
mesh15.position.set(-1.728,12.312,-0.666);

//ojo derecho
var ojoder = new THREE.TetrahedronGeometry(0.600, 20);
var mat02 = new THREE.MeshLambertMaterial({
    color:0x000000, side:THREE.DoubleSide, 
});
var mesh16 = new THREE.Mesh(ojoder,mat02);
mesh16.position.set(-1.728,12.312,0.666);

// boca
var boca = new THREE.BoxGeometry(0.089,1.901,0.117);
var mat02 = new THREE.MeshLambertMaterial({
    color:0x000000, side:THREE.DoubleSide, 
});
var mesh17 = new THREE.Mesh(boca,mat02);
mesh17.position.set(-2.145,10.800,-0.054);
mesh17.rotation.x=89.50

//linea 1
var linea1 = new THREE.BoxGeometry(0.089,0.504,0.117);
var mat02 = new THREE.MeshLambertMaterial({
    color:0x000000, side:THREE.DoubleSide, 
});
var mesh18 = new THREE.Mesh(linea1,mat02);
mesh18.position.set(-2.231,10.800,-0.762);

//linea 2
var linea2 = new THREE.BoxGeometry(0.089,0.504,0.117);
var mat02 = new THREE.MeshLambertMaterial({
    color:0x000000, side:THREE.DoubleSide, 
});
var mesh19 = new THREE.Mesh(linea2,mat02);
mesh19.position.set(-2.231,10.800,-0.278);

//linea 3
var linea3 = new THREE.BoxGeometry(0.089,0.504,0.117);
var mat02 = new THREE.MeshLambertMaterial({
    color:0x000000, side:THREE.DoubleSide, 
});
var mesh20 = new THREE.Mesh(linea3,mat02);
mesh20.position.set(-2.231,10.800,0.158);

//linea 4
var linea4 = new THREE.BoxGeometry(0.089,0.504,0.117);
var mat02 = new THREE.MeshLambertMaterial({
    color:0x000000, side:THREE.DoubleSide, 
});
var mesh21 = new THREE.Mesh(linea4,mat02);
mesh21.position.set(-2.231,10.800,0.648);

//sobmbreo superior
var sombreo = new THREE.BoxGeometry(2.400,2.534,3.117);
var mat02 = new THREE.MeshLambertMaterial({
    color:0x572525, side:THREE.DoubleSide, 
});
var mesh22 = new THREE.Mesh(sombreo,mat02);
mesh22.position.set(0.000,15.648,0.000);

//circulo corbata
var circulo = new THREE.TetrahedronGeometry(0.324, 20);
var mat02 = new THREE.MeshLambertMaterial({
    color:0xFF0000, side:THREE.DoubleSide, 
});
var mesh23 = new THREE.Mesh(circulo,mat02);
mesh23.position.set(-0.593,9.345,0.000);

//corbata
var corbata = new THREE.BoxGeometry(0.089,1.386,0.363);
var mat02 = new THREE.MeshLambertMaterial({
    color:0xFF0000, side:THREE.DoubleSide, 
});
var mesh24 = new THREE.Mesh(corbata,mat02);
mesh24.position.set(-0.597,8.595,-0.008);



   const CT = new THREE.Group();
       CT.add(mesh1, mesh2, mesh3, mesh4, mesh5, mesh6, mesh7, mesh8, mesh9, mesh10, mesh11, mesh12, mesh13, mesh14, mesh15, mesh16, mesh17, mesh18, mesh19, mesh20, mesh21, mesh22, mesh23, mesh24);
       CT.position.set(x,y,z);
   
   
       return CT;
   }
