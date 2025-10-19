import * as THREE from "./three.module.js"; 

export default function calavera({x,y,z}){
   
   
 //calaverita
 var calaverita = new THREE.TetrahedronGeometry(1.400, 20);
   var mat02 = new THREE.MeshLambertMaterial({
       color:0xFFFFFF, side:THREE.DoubleSide, 
       
   });

   var mesh10 = new THREE.Mesh(calaverita,mat02);
   //scene.add(mesh10);
   mesh10.position.set(5.577,1.494,0.000);

//boca 
//circulo1
 var boca1 = new THREE.TetrahedronGeometry(0.300, 20);
   var mat02 = new THREE.MeshLambertMaterial({
       color:0xFFFFFF, side:THREE.DoubleSide, 
       
   });

   var mesh11 = new THREE.Mesh(boca1,mat02);
   //scene.add(mesh11);
   mesh11.position.set(5.085,0.454,1.111);

//circulo2
var boca2 = new THREE.TetrahedronGeometry(0.319, 20);
   var mat02 = new THREE.MeshLambertMaterial({
       color:0xFFFFFF, side:THREE.DoubleSide, 
       
   });

   var mesh12 = new THREE.Mesh(boca2,mat02);
   //scene.add(mesh12);
   mesh12.position.set(5.529,0.454,1.111);

//circulo3
 var boca3 = new THREE.TetrahedronGeometry(0.319, 20);
   var mat02 = new THREE.MeshLambertMaterial({
       color:0xFFFFFF, side:THREE.DoubleSide, 
       
   });

   var mesh13 = new THREE.Mesh(boca3,mat02);
   //scene.add(mesh13);
   mesh13.position.set(5.968,0.454,1.111);

   //ojo izquierdo 
 var ojoizq = new THREE.TetrahedronGeometry(0.319, 20);
   var mat02 = new THREE.MeshLambertMaterial({
       color:0x000000, side:THREE.DoubleSide, 
       
   });

   var mesh14 = new THREE.Mesh(ojoizq,mat02);
   //scene.add(mesh14);
   mesh14.position.set(5.148,1.742,1.111);

   //ojo derecho 
 var ojoder = new THREE.TetrahedronGeometry(0.319, 20);
   var mat02 = new THREE.MeshLambertMaterial({
       color:0x000000, side:THREE.DoubleSide, 
       
   });

   var mesh15 = new THREE.Mesh(ojoder,mat02);
   //scene.add(mesh15);
   mesh15.position.set(5.884,1.742,1.150);

   //frente
 var frente = new THREE.BoxGeometry(1.263,0.502,0.097);
   var mat01 = new THREE.MeshLambertMaterial({
       color:0x0000FF, side:THREE.DoubleSide, 
       
   });

   var mesh16 = new THREE.Mesh(frente,mat01);
   //scene.add(mesh16);
   mesh16.position.set(5.539,2.336,1.167);
   mesh16.rotation.x = 31.18 
   

   //nariz derecha
   var narizd = new THREE.TetrahedronGeometry(0.100, 20);
   var mat02 = new THREE.MeshLambertMaterial({
       color:0x000000, side:THREE.DoubleSide, 
       
   });

   var mesh17 = new THREE.Mesh(narizd,mat02);
   //scene.add(mesh17);
   mesh17.position.set(5.454,1.367,1.396);

//nariz izquierda
   var narizi = new THREE.TetrahedronGeometry(0.100, 20);
   var mat02 = new THREE.MeshLambertMaterial({
       color:0x000000, side:THREE.DoubleSide, 
       
   });

   var mesh18 = new THREE.Mesh(narizi,mat02);
   //scene.add(mesh18);
   mesh18.position.set(5.627,1.367,1.396);
    
    
    const CV = new THREE.Group();
    CV.add(mesh10,mesh11,mesh12,mesh13,mesh14,mesh15,mesh16,mesh17,mesh18);
    CV.position.set(x,y,z);


    return CV;
}

