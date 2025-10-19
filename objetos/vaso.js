import * as THREE from "./three.module.js";
export default function vaso({x,y,z} ){

 //vaso
  var vaso = new THREE.CylinderGeometry(1.5, 0.5, 2, 25);
  var mat01 = new THREE.MeshLambertMaterial({
       color:0xABABAB, side:THREE.DoubleSide, 
       transparent:true, 
       opacity:0.5
       
   });

   var mesh19 = new THREE.Mesh(vaso,mat01);
   //scene.add(mesh19);
   mesh19.position.set(0,1.8,0);

//agua
  const agua = new THREE.CylinderGeometry(1.2, 0.5, 1.5, 25);
  var mat01 = new THREE.MeshLambertMaterial({
       color:0x87CEEB, side:THREE.DoubleSide, 
       
       
   });

   var mesh20 = new THREE.Mesh(agua,mat01);
   //scene.add(mesh20);
   mesh20.position.set(0,1.8,0);


    const VS = new THREE. Group();
       VS.add(mesh19,mesh20);
       VS.position.set(x,y,z);
       
       return VS;
       }
   