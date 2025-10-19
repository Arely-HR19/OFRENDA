import * as THREE from "./three.module.js";
export default function tamales({x,y,z} ){

    // tamales 
    //plato 
    var geometry18 = new THREE.SphereGeometry (3.5,30,30);
    var material18 = new THREE.MeshLambertMaterial({
        color:0xB36F04, side: THREE.DoubleSide,
    });

     var mesh18 = new THREE.Mesh(geometry18,material18);
    //scene.add(mesh18);
    mesh18.position.set(6.5,5.2,-8); 
    mesh18.scale.y = 0.1; 

    //tamal 1 

    
var geometry10 = new THREE.BoxGeometry(4,1.5,1.5);
var  material10 = new THREE.MeshLambertMaterial({
    color:0xE8C9A2, side: THREE.DoubleSide
});

var mesh19 = new THREE.Mesh(geometry10, material10);
mesh19.position.set(6.5,5.5,-9);
//scene.add(mesh19); 
mesh19.receiveShadow = true; 
mesh19.scale.y = 0.2; 

//tamal 2 
var geometry10 = new THREE.BoxGeometry(4,1.5,1.5);
var  material10 = new THREE.MeshLambertMaterial({
    color:0xE8C9A2, side: THREE.DoubleSide
});

var mesh20 = new THREE.Mesh(geometry10, material10);
mesh20.position.set(6.5,5.5,-6.5);
//scene.add(mesh20); 
mesh20.receiveShadow = true; 
mesh20.scale.y = 0.2; 

//tamal 3 

var geometry10 = new THREE.BoxGeometry(1,3,5.5);
var  material10 = new THREE.MeshLambertMaterial({
    color:0xD1A366, side: THREE.DoubleSide
});

var mesh21 = new THREE.Mesh(geometry10, material10);
mesh21.position.set(7.2,5.7,-7.5);
//scene.add(mesh21); 
mesh21.receiveShadow = true; 
mesh21.scale.y = 0.2; 

//tamal 4

var geometry10 = new THREE.BoxGeometry(1,3,5.5);
var  material10 = new THREE.MeshLambertMaterial({
    color:0xD1A366, side: THREE.DoubleSide
});

var mesh22 = new THREE.Mesh(geometry10, material10);
mesh22.position.set(5.4,5.7,-7.5);
//scene.add(mesh22); 
mesh22.receiveShadow = true; 
mesh22.scale.y = 0.2; 

const TAM = new THREE. Group();
    TAM.add(mesh18,mesh19,mesh20,mesh21,mesh22,);
    TAM.position.set(x,y,z);
    
    return TAM;
}