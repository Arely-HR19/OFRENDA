import * as THREE from "./three.module.js";
export default function pan({x,y,z} ){

//pan 
   var pan = new THREE.TetrahedronGeometry(-1.036, 20);
   var mat02 = new THREE.MeshLambertMaterial({
       color:0xD2691E, side:THREE.DoubleSide, 
       
   });

   var mesh04 = new THREE.Mesh(pan,mat02);
   //scene.add(mesh04);
   mesh04.position.set(-4.151,0.500,0.000);
   mesh04.scale.y = 0.6;


   //curculo de enmedio
 var circulom = new THREE.TetrahedronGeometry(0.492, 20);
   var mat02 = new THREE.MeshLambertMaterial({
       color:0xA0522D, side:THREE.DoubleSide, 
       
   });

   var mesh05 = new THREE.Mesh(circulom,mat02);
   //scene.add(mesh05);
   mesh05.position.set(-4.151,0.824,0.000);

//hueso 1
var hueso1 = new THREE.BoxGeometry(2.150,0.103,0.180);
   var mat01 = new THREE.MeshLambertMaterial({
       color:0xA0522D, side:THREE.DoubleSide, 
       
   });

   var mesh06 = new THREE.Mesh(hueso1,mat01);
   //scene.add(mesh06);
   mesh06.position.set(-4.108,1.010,-0.036);
   
//hueso 2
var hueso2 = new THREE.BoxGeometry(2.150,0.103,0.180);
   var mat01 = new THREE.MeshLambertMaterial({
       color:0xA0522D, side:THREE.DoubleSide, 
       
   });

   var mesh07 = new THREE.Mesh(hueso2,mat01);
   //scene.add(mesh07);
   mesh07.position.set(-4.108,1.010,-0.025);
   mesh07.rotation.y = -89.74

const PN = new THREE. Group();
   PN.add(mesh04,mesh05,mesh06,mesh07);
   PN.position.set(x,y,z);
   
   return PN;
   
   }
   