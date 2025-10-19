import * as THREE from "./three.module.js"; 

export default function botella({x,y,z}){


//botella
   var bot = new THREE.BoxGeometry(0.940,2.163,0.688);
   var mat02 = new THREE.MeshLambertMaterial({
       color:0x0A21F5, side:THREE.DoubleSide, 
       
   });

   var mesh21 = new THREE.Mesh(bot,mat02);
   //scene.add(mesh21);
   mesh21.position.set(0.000,1.170,0.000);

   //cubo
   var cubo = new THREE.BoxGeometry(0.247,0.704,0.225);
   var mat02 = new THREE.MeshLambertMaterial({
       color:0x0A21F5, side:THREE.DoubleSide, 
       
   });

   var mesh22 = new THREE.Mesh(cubo,mat02);
   //scene.add(mesh22);
   mesh22.position.set(0.009,2.577,0.000);
  
   //tapa
   var tapa = new THREE.BoxGeometry(0.429,0.284,0.426);
   var mat02 = new THREE.MeshLambertMaterial({
       color:0xD2B48C, side:THREE.DoubleSide, 
       
   });

   var mesh23 = new THREE.Mesh(tapa,mat02);
   //scene.add(mesh23);
   mesh23.position.set(0.000,2.961,0.000);



   const BT = new THREE. Group();
   BT.add(mesh21,mesh22,mesh23);
   BT.position.set(x,y,z);
   
   return BT;
}