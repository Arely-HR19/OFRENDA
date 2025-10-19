import * as THREE from "./three.module.js";
export default function camino({x,y,z} ){

///BASE
var geometry01 = new THREE.BoxGeometry(80,0.5,60);
var  material01 = new THREE.MeshLambertMaterial({
    color:0x000000, side: THREE.DoubleSide
});

var mesh01 = new THREE.Mesh(geometry01, material01);
mesh01.position.set(0,-13,8);
mesh01.receiveShadow = true; 
//scene.add(mesh01); 

 
//camino de sempasuchil
var geometry14 = new THREE.BoxGeometry (8,0.2,10);
var material14 = new THREE.MeshLambertMaterial({color:0XEDA109, side: THREE.DoubleSide});
var mesh14= new THREE.Mesh(geometry14,material14);
mesh14.position.set(0,-12.65,14.5);
//scene.add(mesh14);
mesh14.castShadow =true; 


var geometry14 = new THREE.BoxGeometry (8,0.2,10);
var material14 = new THREE.MeshLambertMaterial({color:0XEDA109, side: THREE.DoubleSide
 });
var mesh15= new THREE.Mesh(geometry14,material14);
mesh15.position.set(0,-12.65,24.5);
//scene.add(mesh15);
mesh15.castShadow =true; 

var geometry14 = new THREE.BoxGeometry (8,0.2,10);
var material14 = new THREE.MeshLambertMaterial({color:0XEDA109, side: THREE.DoubleSide
 });
var mesh16= new THREE.Mesh(geometry14,material14);
mesh16.position.set(0,-12.65,33);
//scene.add(mesh16);
mesh16.castShadow =true;


//base aladod
var geometry14 = new THREE.BoxGeometry (1,0.2,40);
var material14 = new THREE.MeshLambertMaterial({color:0X9E27A1, side: THREE.DoubleSide
 });
var mesh17= new THREE.Mesh(geometry14,material14);
mesh17.position.set(-5.5,-12.65,18);
//scene.add(mesh17);
mesh17.castShadow =true;

//base aladoi
var geometry14 = new THREE.BoxGeometry (1,0.2,36);
var material14 = new THREE.MeshLambertMaterial({color:0X9E27A1, side: THREE.DoubleSide
 });
var mesh18= new THREE.Mesh(geometry14,material14);
mesh18.position.set(5.5,-12.65,20);
//scene.add(mesh18);
mesh18.castShadow =true;

const CM = new THREE. Group();
    CM.add(mesh01,mesh14,mesh15,mesh16,mesh17,mesh18);
    CM.position.set(x,y,z);
    
    return CM;
    
    }