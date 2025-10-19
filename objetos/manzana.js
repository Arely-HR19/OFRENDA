import * as THREE from "./three.module.js"; 

export default function manzana({x,y,z}){


//manzanas

  var geometry22 = new THREE.SphereGeometry (1.1,16,16);
    var material31 = new THREE.MeshLambertMaterial({
        color:0xAD0C0C, side: THREE.DoubleSide,
    });

     var mesh69 = new THREE.Mesh(geometry22,material31);
    //scene.add(mesh69);
    mesh69.position.set(-10,10,0); 


    //tallo

    var geometry23 = new THREE.CylinderGeometry (0.1, 0.1, 0.5, 20);
    var material32 = new THREE.MeshLambertMaterial({
        color:0x782C2C, side: THREE.DoubleSide,
    });

     var mesh70 = new THREE.Mesh(geometry23,material32);
    //scene.add(mesh70);
    mesh70.position.set(-10,11.3,0); 
    mesh70.rotation.x = 0.25;



   const MN = new THREE. Group();
   MN.add(mesh69,mesh70);
   MN.position.set(x,y,z);
   
   return MN;
}