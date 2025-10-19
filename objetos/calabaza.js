 import * as THREE from "./three.module.js"; 

export default function calabaza({x,y,z}){
 
 
 // circulo 1
   var circulo1 = new THREE.TetrahedronGeometry(1.000, 20);
   var mat02 = new THREE.MeshLambertMaterial({
       color:0xFF7518, side:THREE.DoubleSide, 
       
   });

   var mesh31 = new THREE.Mesh(circulo1,mat02);
   //scene.add(mesh31);
   mesh31.position.set(0.000,1.081,0.000);


   // circulo 2
   var circulo2 = new THREE.TetrahedronGeometry(0.749, 20);
   var mat02 = new THREE.MeshLambertMaterial({
       color:0xFF7518, side:THREE.DoubleSide, 
       
   });

   var mesh32 = new THREE.Mesh(circulo2,mat02);
   //scene.add(mesh32);
   mesh32.position.set(-0.755,1.035,0.000);

   
   // circulo 3
   var circulo3 = new THREE.TetrahedronGeometry(0.749, 20);
   var mat02 = new THREE.MeshLambertMaterial({
       color:0xFF7518, side:THREE.DoubleSide, 
       
   });

   var mesh33 = new THREE.Mesh(circulo3,mat02);
   //scene.add(mesh33);
   mesh33.position.set(0.755,1.035,0.000);
   
   //tallo
   var tallo = new THREE.BoxGeometry(0.128,0.523,0.150);
   var mat01 = new THREE.MeshLambertMaterial({
       color:0x00FF00, side:THREE.DoubleSide, 
       
   });

   var mesh34 = new THREE.Mesh(tallo,mat01);
   //scene.add(mesh34);
   mesh34.position.set(0.000,2.308,0.000);


       const CA = new THREE.Group();
       CA.add(mesh31,mesh32,mesh33,mesh34);
       CA.position.set(x,y,z);
   
   
       return CA;
   }
   