import * as THREE from "./three.module.js";
export default function base({x,y,z} ){

    // Base Nivel 1
var geometry10 = new THREE.BoxGeometry(30,5,22);
var  material10 = new THREE.MeshLambertMaterial({
    color:0x7402DE, side: THREE.DoubleSide
});

var mesh10 = new THREE.Mesh(geometry10, material10);
mesh10.position.set(0,2.5,-21.5);
//scene.add(mesh10); 
mesh10.receiveShadow = true; 



 // Base Nivel 2

var geometry11 = new THREE.BoxGeometry(20,5,15);
var  material11 = new THREE.MeshLambertMaterial({
    color:0x7402DE, side: THREE.DoubleSide
});

var mesh11 = new THREE.Mesh(geometry11, material11);
mesh11.position.set(0,7.5,-25);
//scene.add(mesh11); 
mesh11.receiveShadow = true; 

// Base Nivel 3

var geometry12 = new THREE.BoxGeometry(10,3,10);
var  material12 = new THREE.MeshLambertMaterial({
    color:0x7402DE, side: THREE.DoubleSide
});

var mesh12 = new THREE.Mesh(geometry12, material12);
mesh12.position.set(0,11.5,-27.5);
//scene.add(mesh12); 
mesh12.receiveShadow = true; 


const BS = new THREE. Group();
BS.add(mesh10,mesh11,mesh12);
BS.position.set(x,y,z);

return BS;

}

