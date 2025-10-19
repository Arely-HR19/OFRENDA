import * as THREE from "./three.module.js";
export default function vel({x,y,z} ){


    //velas cilindro transparente izquierda 

var geometry03 = new THREE.CylinderGeometry (0.5, 0.5, 4, 96);
    var material03 = new THREE.MeshLambertMaterial({
        color:0xABABAB, side: THREE.DoubleSide,
        transparent:true,
        opacity:0.5,
    });

     var mesh75 = new THREE.Mesh(geometry03,material03);
    //scene.add(mesh75);
    mesh75.position.set(3,6,-10);

    ///Veladentro

var geometry13= new THREE.CylinderGeometry (0.3, 0.3, 4, 96);
    var material13 = new THREE.MeshLambertMaterial({
        color:0xFFFFFF, side: THREE.DoubleSide,
    });

     var mesh76 = new THREE.Mesh(geometry13,material13);
   // scene.add(mesh76);
    mesh76.position.set(3,6,-10); 

///Vela llama-cono

 var geometry04 = new THREE.ConeGeometry (0.2, 1, 16);
    var material04 = new THREE.MeshLambertMaterial({
        color:0xF8DE7A, side: THREE.DoubleSide,
    });

     var mesh77 = new THREE.Mesh(geometry04,material04);
    //scene.add(mesh77);
    mesh77.position.set(3,8.5,-10);

    //esfera transparente 

    var geometry19 = new THREE.SphereGeometry (1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xABABAB, side: THREE.DoubleSide,
        transparent:true,
        opacity:0.5,
    });

     var mesh78 = new THREE.Mesh(geometry19,material19);
   // scene.add(mesh78);
    mesh78.position.set(3,8.7,-10); 
    mesh78.scale.y = 0.9;

//velas cilindro transparente derecha

var geometry03 = new THREE.CylinderGeometry (0.5, 0.5, 4, 96);
    var material03 = new THREE.MeshLambertMaterial({
        color:0xABABAB, side: THREE.DoubleSide,
        transparent:true,
        opacity:0.5,
    });

     var mesh79 = new THREE.Mesh(geometry03,material03);
    //scene.add(mesh79);
    mesh79.position.set(-3,6,-10);

    ///Veladentro

var geometry13= new THREE.CylinderGeometry (0.3, 0.3, 4, 96);
    var material13 = new THREE.MeshLambertMaterial({
        color:0xFFFFFF, side: THREE.DoubleSide,
    });

     var mesh80 = new THREE.Mesh(geometry13,material13);
   // scene.add(mesh80);
    mesh80.position.set(-3,6,-10); 

    
///Vela llama-cono

 var geometry04 = new THREE.ConeGeometry (0.2, 1, 16);
    var material04 = new THREE.MeshLambertMaterial({
        color:0xF8DE7A, side: THREE.DoubleSide,
    });

     var mesh81 = new THREE.Mesh(geometry04,material04);
   // scene.add(mesh81);
    mesh81.position.set(-3,8.5,-10);

       //esfera transparente 

    var geometry19 = new THREE.SphereGeometry (1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xABABAB, side: THREE.DoubleSide,
        transparent:true,
        opacity:0.5,
    });

     var mesh82 = new THREE.Mesh(geometry19,material19);
    //scene.add(mesh82);
    mesh82.position.set(-3,8.7,-10); 
    mesh82.scale.y = 0.9;

     const VELL = new THREE. Group();
        VELL.add(mesh75,mesh76,mesh77,mesh78,mesh79,mesh80,mesh81,mesh82);
        VELL.position.set(x,y,z);
        
        return VELL;
    }