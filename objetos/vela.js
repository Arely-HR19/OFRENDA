
import * as THREE from "./three.module.js";
export default function vela({x,y,z} ){
   ///Vela cilindro transparente

var geometry03 = new THREE.CylinderGeometry (1, 0.7, 2, 96);
    var material03 = new THREE.MeshLambertMaterial({
        color:0xABABAB, side: THREE.DoubleSide,
        transparent:true,
        opacity:0.5,
    });

     var mesh03 = new THREE.Mesh(geometry03,material03);
    //scene.add(mesh03);
    mesh03.position.set(-3,2,0);

    ///Veladentro

var geometry13= new THREE.CylinderGeometry (0.8, 0.4, 1.5, 96);
    var material13 = new THREE.MeshLambertMaterial({
        color:0xFFFFFF, side: THREE.DoubleSide,
    });

     var mesh13 = new THREE.Mesh(geometry13,material13);
    //.add(mesh13);
    mesh13.position.set(-3,2,0); 

    

///Vela llama-cono

 var geometry04 = new THREE.ConeGeometry (0.3, 0.5, 16);
    var material04 = new THREE.MeshLambertMaterial({
        color:0xFFF200, side: THREE.DoubleSide,
    });

     var mesh04 = new THREE.Mesh(geometry04,material04);
    //scene.add(mesh04);
    mesh04.position.set(-3,3,0); 

    const VL = new THREE. Group();
    VL.add(mesh03,mesh13,mesh04);
    VL.position.set(x,y,z);
    
    return VL;
    }
