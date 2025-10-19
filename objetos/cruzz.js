 import * as THREE from "./three.module.js";
export default function cruz({x,y,z} ){
 
 
 //cruz 

     var geometry19 = new THREE.SphereGeometry (1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xFF7700, side: THREE.DoubleSide,
    });

     var mesh67 = new THREE.Mesh(geometry19,material19);
    //scene.add(mesh67);
    mesh67.position.set(0,1,3); 
    mesh67.scale.y = 0.5; 

     var geometry19 = new THREE.SphereGeometry (1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xFF7700, side: THREE.DoubleSide,
    });

     var mesh68 = new THREE.Mesh(geometry19,material19);
    //scene.add(mesh68);
    mesh68.position.set(0,1,6); 
    mesh68.scale.y = 0.5; 

    
     var geometry19 = new THREE.SphereGeometry (1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xFF7700, side: THREE.DoubleSide,
    });

     var mesh69 = new THREE.Mesh(geometry19,material19);
    //scene.add(mesh69);
    mesh69.position.set(0,1,9); 
    mesh69.scale.y = 0.5; 

  var geometry19 = new THREE.SphereGeometry (1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xFF7700, side: THREE.DoubleSide,
    });

     var mesh70 = new THREE.Mesh(geometry19,material19);
    //scene.add(mesh70);
    mesh70.position.set(0,1,12); 
    mesh70.scale.y = 0.5; 

    
  var geometry19 = new THREE.SphereGeometry (1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xFF7700, side: THREE.DoubleSide,
    });

     var mesh71 = new THREE.Mesh(geometry19,material19);
    //scene.add(mesh71);
    mesh71.position.set(0,1,15); 
    mesh71.scale.y = 0.5; 

    
  var geometry19 = new THREE.SphereGeometry (1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xFF7700, side: THREE.DoubleSide,
    });

     var mesh72 = new THREE.Mesh(geometry19,material19);
    //scene.add(mesh72);
    mesh72.position.set(0,1,18); 
    mesh72.scale.y = 0.5; 

    // izquierda 

      var geometry19 = new THREE.SphereGeometry (1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xFF7700, side: THREE.DoubleSide,
    });

     var mesh73 = new THREE.Mesh(geometry19,material19);
    //scene.add(mesh73);
    mesh73.position.set(-2.5,1,9); 
    mesh73.scale.y = 0.3;
    
    // derecha

      var geometry19 = new THREE.SphereGeometry (1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xFF7700, side: THREE.DoubleSide,
        
    });

     var mesh74 = new THREE.Mesh(geometry19,material19);
   // scene.add(mesh74);
    mesh74.position.set(2.5,1,9); 
    mesh74.scale.y = 0.3; 

    const CZ = new THREE. Group();
        CZ.add(mesh67,mesh68,mesh68,mesh69,mesh70,mesh71,mesh72,mesh73,mesh74);
        CZ.position.set(x,y,z);
        
        return CZ;
    }