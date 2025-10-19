import * as THREE from "./three.module.js";
export default function guitarra({x,y,z} ){

    ///guitarragrande

 var geometry24 = new THREE.CylinderGeometry (3, 4, 0.5, 32);
    var material33 = new THREE.MeshLambertMaterial({
        color:0xD9D0A5, side: THREE.DoubleSide,
    });

     var mesh71 = new THREE.Mesh(geometry24,material33);
    //scene.add(mesh71);
    mesh71.position.set(15,2.5,3); 


     ///chico

 var geometry25 = new THREE.CylinderGeometry (2, 3, 0.3, 32);
    var material33 = new THREE.MeshLambertMaterial({
        color:0xD9D0A5, side: THREE.DoubleSide,
    });

     var mesh72 = new THREE.Mesh(geometry25,material33);
    //scene.add(mesh72);
    mesh72.position.set(15,2.5,-3); 

      ///circulo2

 var geometry26 = new THREE.CylinderGeometry (0.8, 1.8, 0.5, 32);
    var material34 = new THREE.MeshLambertMaterial({
        color:0x69461D, side: THREE.DoubleSide,
    });

     var mesh73 = new THREE.Mesh(geometry26,material34);
    //scene.add(mesh73);
    mesh73.position.set(15,2.8,-3); 

    var geometry27 = new THREE.CylinderGeometry (0.4, 1.5, 0.3, 32);
    var material35 = new THREE.MeshLambertMaterial({
        color:0x302519, side: THREE.DoubleSide,
    });

     var mesh74 = new THREE.Mesh(geometry27,material35);
    //scene.add(mesh74);
    mesh74.position.set(15,3,-3); 


    ///cuadrito1
var geometry28 = new THREE.BoxGeometry(3,0.3,1,10);
var mesh75 = new THREE.Mesh(geometry28, material35);
mesh75.receiveShadow = true; 
//scene.add(mesh75); 
 mesh75.position.set(15,2.7,3); 


 ///agarradera
var geometry29 = new THREE.BoxGeometry(1.6,0.2,6,10);
var mesh76 = new THREE.Mesh(geometry29, material35);
mesh76.receiveShadow = true; 
//scene.add(mesh76); 
 mesh76.position.set(15,2.8,-7); 

     ///cuadrito2
var geometry30 = new THREE.BoxGeometry(2.5,0.3,1.8,10);
var mesh77 = new THREE.Mesh(geometry30, material35);
mesh77.receiveShadow = true; 
//scene.add(mesh77); 
 mesh77.position.set(15,2.8,-10.8); 


//cuerda1

 var geometry31 = new THREE.BoxGeometry(0.1,0.1,14,10);
    var material36 = new THREE.MeshLambertMaterial({
        color:0xEBE1DD, side: THREE.DoubleSide,
    });

     var mesh78 = new THREE.Mesh(geometry31,material36);
    //scene.add(mesh78);
    mesh78.position.set(14.3,3.3,-4); 

      var mesh79 = new THREE.Mesh(geometry31,material36);
    //scene.add(mesh79);
    mesh79.position.set(14.7,3.3,-4); 

      var mesh80 = new THREE.Mesh(geometry31,material36);
    //scene.add(mesh80);
    mesh80.position.set(15,3.3,-4); 

     var mesh81 = new THREE.Mesh(geometry31,material36);
    //scene.add(mesh81);
    mesh81.position.set(15.4,3.3,-4);

const GT = new THREE. Group();
GT.add(mesh71,mesh72,mesh73,mesh74,mesh75,mesh76,mesh77,mesh78,mesh79,mesh80,mesh81,);
GT.position.set(x,y,z);

return GT;

}

