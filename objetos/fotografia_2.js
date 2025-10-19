import * as THREE from "./three.module.js"; 

export default function foto2({x,y,z}){
    

    //cuadro
   var cuadro = new THREE.BoxGeometry(2.346,2.762,0.185); 
   var mat01 = new THREE.MeshLambertMaterial({
       color:0xA0522D, side:THREE.DoubleSide, 
   });

   var mesh37 = new THREE.Mesh(cuadro,mat01);
   //scene.add(mesh37);
   mesh37.position.set(0.000,1.244,0.015); 

    //foto
   var foto = new THREE.BoxGeometry(1.920,2.150,0.035); 
   var texture = new THREE.TextureLoader().load("./assets/valentin.jpg");
   var material = new THREE.MeshLambertMaterial({map: texture});
  

   var mesh38 = new THREE.Mesh(foto,material);
   //scene.add(mesh38);
   mesh38.position.set(0.000,1.245,0.108); 
   mesh38.castShadow = true; 

   //soporte
   var soporte = new THREE.BoxGeometry(0.438,1.155,0.230); 
   var mat01 = new THREE.MeshLambertMaterial({
       color:0xA0522D, side:THREE.DoubleSide, 
   });

   var mesh39 = new THREE.Mesh(soporte,mat01);
   //scene.add(mesh39);
   mesh39.position.set(-0.026,0.609,-0.419); 
   mesh39.rotation.x = 0.73

   const CD2 = new THREE.Group();
   CD2.add(mesh37,mesh38,mesh39);
   CD2.position.set(x,y,z);
   
   return CD2;
}

