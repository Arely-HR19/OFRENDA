 import * as THREE from "./three.module.js"; 

export default function mandarinas({x,y,z}){
 
 
 //mandarina 1
   var manda1 = new THREE.TetrahedronGeometry(0.500, 20);
   var mat02 = new THREE.MeshLambertMaterial({
       color:0xFF6600, side:THREE.DoubleSide, 
       
   });

   var mesh40 = new THREE.Mesh(manda1,mat02);
   //scene.add(mesh40);
   mesh40.position.set(0.000,0.847,0.000);


   //tallo 1
   var tallo1 = new THREE.BoxGeometry(0.080,0.294,0.057);
   var mat02 = new THREE.MeshLambertMaterial({
       color:0x008000, side:THREE.DoubleSide, 
       
   });

   var mesh41 = new THREE.Mesh(tallo1,mat02);
   //scene.add(mesh41);
   mesh41.position.set(0.662,1.218,0.087);
   mesh41.rotation.x= 25.14

  
   //mandarina 2
   var manda2 = new THREE.TetrahedronGeometry(0.500, 20);
   var mat02 = new THREE.MeshLambertMaterial({
       color:0xFF6600, side:THREE.DoubleSide, 
       
   });

   var mesh42 = new THREE.Mesh(manda2,mat02);
   //scene.add(mesh42);
   mesh42.position.set(0.642,0.847,0.000);

   //tallo 2
   var tallo2 = new THREE.BoxGeometry(0.062,0.294,0.057);
   var mat02 = new THREE.MeshLambertMaterial({
       color:0x008000, side:THREE.DoubleSide, 
       
   });

   var mesh43 = new THREE.Mesh(tallo2,mat02);
   //scene.add(mesh43);
   mesh43.position.set(-0.013,1.218,0.087);
   mesh43.rotation.x= 25.14
   

   //mandarina 3
   var manda3 = new THREE.TetrahedronGeometry(0.500, 20);
   var mat02 = new THREE.MeshLambertMaterial({
       color:0xFF6600, side:THREE.DoubleSide, 
       
   });

   var mesh44 = new THREE.Mesh(manda3,mat02);
   //scene.add(mesh44);
   mesh44.position.set(0.312,0.847,-0.610);



   //tallo 3
   var tallo3 = new THREE.BoxGeometry(0.062,0.294,0.057);
   var mat02 = new THREE.MeshLambertMaterial({
       color:0x008000, side:THREE.DoubleSide, 
       
   });

   var mesh45 = new THREE.Mesh(tallo3,mat02);
   //scene.add(mesh45);
   mesh45.position.set(0.315,1.218,-0.729);
   mesh45.rotation.x= -28.53


   //mandarina 4
   var manda4 = new THREE.TetrahedronGeometry(0.500, 20);
   var mat02 = new THREE.MeshLambertMaterial({
       color:0xFF6600, side:THREE.DoubleSide, 
       
   });

   var mesh46 = new THREE.Mesh(manda4,mat02);
   //scene.add(mesh46);
   mesh46.position.set(0.312,0.847,-0.610); 


    //mandarina 5
   var manda5 = new THREE.TetrahedronGeometry(0.500, 20);
   var mat02 = new THREE.MeshLambertMaterial({
       color:0xFF6600, side:THREE.DoubleSide, 
       
   });

   var mesh47 = new THREE.Mesh(manda5,mat02);
   //scene.add(mesh47);
   mesh47.position.set(0.298,1.380,-0.285); 


   //tallo 4
   var tallo4 = new THREE.BoxGeometry(0.062,0.294,0.057);
   var mat02 = new THREE.MeshLambertMaterial({
       color:0x008000, side:THREE.DoubleSide, 
       
   });

   var mesh48 = new THREE.Mesh(tallo4,mat02);
   //scene.add(mesh48);
   mesh48.position.set(0.285,1.766,-0.244);
   mesh48.rotation.x= 25.14


   const MAN = new THREE. Group();
      MAN.add(mesh40,mesh41,mesh42,mesh43,mesh44,mesh45,mesh46,mesh47,mesh48);
      MAN.position.set(x,y,z);
      
      return MAN;
      
      }