import * as THREE from "./three.module.js";
export default function Pan({x,y,z} ){

// Pan 

var geometry18 = new THREE.SphereGeometry (1.1,60,60);
    var material18 = new THREE.MeshLambertMaterial({
        color:0xDEBFB6, side: THREE.DoubleSide,
    });

     var mesh61 = new THREE.Mesh(geometry18,material18);
    //scene.add(mesh61);
    mesh61.position.set(-5,10.2,-14); 
    mesh61.scale.y = 0.3; 

    // bolitas 

    var geometry18 = new THREE.SphereGeometry (0.3,30,30);
    var material18 = new THREE.MeshLambertMaterial({
        color:0x512F24, side: THREE.DoubleSide,
    });

     var mesh62 = new THREE.Mesh(geometry18,material18);
    //scene.add(mesh62);
    mesh62.position.set(-5,10.5,-14); 
    mesh62.scale.y = 0.3; 

        var geometry18 = new THREE.SphereGeometry (0.2,30,30);
    var material18 = new THREE.MeshLambertMaterial({
        color:0x512F24, side: THREE.DoubleSide,
    });

     var mesh63 = new THREE.Mesh(geometry18,material18);
    //scene.add(mesh63);
    mesh63.position.set(-5.5,10.5,-14); 
    mesh63.scale.y = 0.3; 

      var geometry18 = new THREE.SphereGeometry (0.2,30,30);
    var material18 = new THREE.MeshLambertMaterial({
        color:0x512F24, side: THREE.DoubleSide,
    });

     var mesh64 = new THREE.Mesh(geometry18,material18);
    //scene.add(mesh64);
    mesh64.position.set(-4.5,10.5,-14); 
    mesh64.scale.y = 0.3; 

     var geometry18 = new THREE.SphereGeometry (0.2,30,30);
    var material18 = new THREE.MeshLambertMaterial({
        color:0x512F24, side: THREE.DoubleSide,
    });

     var mesh65 = new THREE.Mesh(geometry18,material18);
    //scene.add(mesh65);
    mesh65.position.set(-5,10.5,-14.5); 
    mesh65.scale.y = 0.3; 

    var geometry18 = new THREE.SphereGeometry (0.2,30,30);
    var material18 = new THREE.MeshLambertMaterial({
        color:0x512F24, side: THREE.DoubleSide,
    });

     var mesh66 = new THREE.Mesh(geometry18,material18);
    //scene.add(mesh66);
    mesh66.position.set(-5,10.5,-13.5); 
    mesh66.scale.y = 0.3; 

    const PANN = new THREE. Group();
        PANN.add(mesh61,mesh62,mesh63,mesh64,mesh65,mesh66);
        PANN.position.set(x,y,z);
        
        return PANN;
    }