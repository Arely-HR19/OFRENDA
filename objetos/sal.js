import * as THREE from "./three.module.js";
export default function sal({x,y,z} ){


//plato
     var platito = new THREE.CylinderGeometry(1.2, 0.5,0.3, 24);
  var mat01 = new THREE.MeshLambertMaterial({
       color:0xFFFF00, side:THREE.DoubleSide, 
   });

   var mesh35 = new THREE.Mesh(platito,mat01);
   //scene.add(mesh35);
   mesh35.position.set(-0.2,0.1,0);


   //sal
 var sal = new THREE.ConeGeometry(0.8,0.6,32,5,false);
   var mat02 = new THREE.MeshLambertMaterial({
       color:0xF5F5F5, side:THREE.DoubleSide, 
       
   });

   var mesh36 = new THREE.Mesh(sal,mat02);
   //scene.add(mesh36);
   mesh36.position.set(-0.2, 0.55, 0);


   const S = new THREE. Group();
   S.add(mesh35,mesh36);
   S.position.set(x,y,z);
   
   return S;
   
   }
