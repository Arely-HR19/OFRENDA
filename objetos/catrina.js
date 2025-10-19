import * as THREE from "./three.module.js"; 

export default function catrina({x,y,z}){

    //catrinacabeza

    var geometry08 = new THREE.SphereGeometry (4,32,32);
    var material14 = new THREE.MeshLambertMaterial({
        color:0xffffff, side: THREE.DoubleSide,
    });

     var mesh29 = new THREE.Mesh(geometry08,material14);
    //scene.add(mesh29);
    mesh29.position.set(0,12,0); 

    //ojoizyder

    var geometry09 = new THREE.SphereGeometry (0.5,16,16);
    var material15 = new THREE.MeshLambertMaterial({
        color:0x000000, side: THREE.DoubleSide,
    });

     var mesh30 = new THREE.Mesh(geometry09,material15);
    //scene.add(mesh30);
    mesh30.position.set(-1,12.5,3.5); 

    var mesh31 = new THREE.Mesh(geometry09,material15);
    //scene.add(mesh31);
    mesh31.position.set(1,12.5,3.5); 

    ///cuerpocilindro

 var geometry10 = new THREE.CylinderGeometry (2.5,5,8,32);
    var material16 = new THREE.MeshLambertMaterial({
        color:0xD20103, side: THREE.DoubleSide,
    });

     var mesh32 = new THREE.Mesh(geometry10,material16);
    //scene.add(mesh32);
    mesh32.position.set(0,5,0); 

      ///sombrerobasealta

 var geometry11 = new THREE.CylinderGeometry (6,6,0.5,32);
    var material17 = new THREE.MeshLambertMaterial({
        color:0x000080, side: THREE.DoubleSide,
    });

     var mesh33 = new THREE.Mesh(geometry11,material17);
    //scene.add(mesh33);
    mesh33.position.set(0,15,0); 

    
      ///sombrerobasebaja

 var geometry12 = new THREE.CylinderGeometry (3,3,3,32);
    var material18 = new THREE.MeshLambertMaterial({
        color:0x000080, side: THREE.DoubleSide,
    });

     var mesh34 = new THREE.Mesh(geometry12,material18);
    //scene.add(mesh34);
    mesh34.position.set(0,16.5,0); 

    ///boca
var geometry13 = new THREE.BoxGeometry(0.5,0.5);
var  material19 = new THREE.MeshLambertMaterial({
    color:0x000000, side: THREE.DoubleSide
});

var mesh35 = new THREE.Mesh(geometry13, material19);
mesh35.receiveShadow = true; 
//scene.add(mesh35); 
 mesh35.position.set(0,11,3.5); 

  //manos1
   var geometry14 = new THREE.CylinderGeometry (0.5, 0.5, 6, 20);
    var material20 = new THREE.MeshLambertMaterial({
        color:0xD20103, side: THREE.DoubleSide,
    });

     var mesh36 = new THREE.Mesh(geometry14,material20);
    //scene.add(mesh36);
    mesh36.position.set(2.9,7.6,1.8); 
    mesh36.rotation.z = -2;

      var mesh37 = new THREE.Mesh(geometry14,material20);
    //scene.add(mesh37);
    mesh37.position.set(-2.9,7.6,1.8); 
    mesh37.rotation.z = -2;

    //catrinamanitas

    var geometry15 = new THREE.SphereGeometry (0.5,32,32);
    var material21 = new THREE.MeshLambertMaterial({
        color:0xffffff, side: THREE.DoubleSide,
    });

     var mesh38 = new THREE.Mesh(geometry15,material21);
    //scene.add(mesh38);
    mesh38.position.set(6,6.2,1.8); 

      var mesh39 = new THREE.Mesh(geometry15,material21);
    //scene.add(mesh39);
    mesh39.position.set(-6.1,9,1.8); 

    
    ///basevestido

 var geometry16 = new THREE.CylinderGeometry (4,5,0.5,32);
    var material22 = new THREE.MeshLambertMaterial({
        color:0xF5A627, side: THREE.DoubleSide,
    });

     var mesh40 = new THREE.Mesh(geometry16,material22);
    //scene.add(mesh40);
    mesh40.position.set(0,2.5,0); 

     var geometry17 = new THREE.CylinderGeometry (4,6,2,32);
    var material22 = new THREE.MeshLambertMaterial({
        color:0xF5A627, side: THREE.DoubleSide,
    });

     var mesh41 = new THREE.Mesh(geometry17,material22);
    //scene.add(mesh41);
    mesh41.position.set(0,1.5,0);


    const CAT = new THREE.Group();
        CAT.add(mesh29,mesh30,mesh31,mesh32,mesh33,mesh34,mesh35,mesh36,mesh37,mesh38,mesh39,mesh40,mesh41);
        CAT.position.set(x,y,z);
    
    
        return CAT;
    }