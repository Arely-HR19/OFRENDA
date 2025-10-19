import * as THREE from "./three.module.js";
export default function tapete({x,y,z} ){

// camino flores y velas izquierdo

// de enmedio flor 1 
var geometry18 = new THREE.SphereGeometry (1,60,60);
    var material18 = new THREE.MeshLambertMaterial({
        color:0xE9FF00, side: THREE.DoubleSide,
    });

     var mesh20 = new THREE.Mesh(geometry18,material18);
    //scene.add(mesh20);
    mesh20.position.set(-6.5,0.5,-3.5); 
    mesh20.scale.y = 0.8; 

    // petalo 
    var geometry19 = new THREE.SphereGeometry (-1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xFF7700, side: THREE.DoubleSide,
    });

     var mesh21 = new THREE.Mesh(geometry19,material19);
    //scene.add(mesh21);
    mesh21.position.set(-5,0.5,-3.5); 
    mesh21.scale.y = 0.8; 

    var geometry19 = new THREE.SphereGeometry (1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xFF7700, side: THREE.DoubleSide,
    });

     var mesh22 = new THREE.Mesh(geometry19,material19);
    //scene.add(mesh22);
    mesh22.position.set(-8,0.5,-3.5); 
    mesh22.scale.y = 0.8; 

    var geometry19 = new THREE.SphereGeometry (1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xFF7700, side: THREE.DoubleSide,
    });

     var mesh22 = new THREE.Mesh(geometry19,material19);
    //scene.add(mesh22);
    mesh22.position.set(-6.5,0.5,-5); 
    mesh22.scale.y = 0.8; 

     var geometry19 = new THREE.SphereGeometry (1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xFF7700, side: THREE.DoubleSide,
    });

     var mesh22 = new THREE.Mesh(geometry19,material19);
    //scene.add(mesh22);
    mesh22.position.set(-6.5,0.5,-2); 
    mesh22.scale.y = 0.8; 

    //vela 1 
    ///Vela cilindro transparente

var geometry03 = new THREE.CylinderGeometry (2, 2, 4.5, 96);
    var material03 = new THREE.MeshLambertMaterial({
        color:0xABABAB, side: THREE.DoubleSide,
        transparent:true,
        opacity:0.5,
    });

     var mesh23 = new THREE.Mesh(geometry03,material03);
    //scene.add(mesh23);
    mesh23.position.set(-6,2,2);

    ///Veladentro

var geometry13= new THREE.CylinderGeometry (1.5, 1.5, 3, 96);
    var material13 = new THREE.MeshLambertMaterial({
        color:0xFFFFFF, side: THREE.DoubleSide,
    });

     var mesh24 = new THREE.Mesh(geometry13,material13);
    //scene.add(mesh24);
    mesh24.position.set(-6,2,2); 

///Vela llama-cono

 var geometry04 = new THREE.ConeGeometry (1, 2, 16);
    var material04 = new THREE.MeshLambertMaterial({
        color:0xF8DE7A, side: THREE.DoubleSide,
    });

     var mesh25 = new THREE.Mesh(geometry04,material04);
    //scene.add(mesh25);
    mesh25.position.set(-6,3.5,2); 

  // de enmedio flor 2 
var geometry18 = new THREE.SphereGeometry (1,60,60);
    var material18 = new THREE.MeshLambertMaterial({
        color:0xE9FF00, side: THREE.DoubleSide,
    });

     var mesh26 = new THREE.Mesh(geometry18,material18);
    //scene.add(mesh26);
    mesh26.position.set(-6.5,0.5,7.5); 
    mesh26.scale.y = 0.8; 

    //petalo 

     var geometry19 = new THREE.SphereGeometry (-1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xFF7700, side: THREE.DoubleSide,
    });

    
     var mesh27 = new THREE.Mesh(geometry19,material19);
    //scene.add(mesh27);
    mesh27.position.set(-5,0.5,7.5); 
    mesh27.scale.y = 0.8; 

     var geometry19 = new THREE.SphereGeometry (1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xFF7700, side: THREE.DoubleSide,
    });

     var mesh28 = new THREE.Mesh(geometry19,material19);
    //scene.add(mesh28);
    mesh28.position.set(-8,0.5,7.5); 
    mesh28.scale.y = 0.8; 

      var geometry19 = new THREE.SphereGeometry (1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xFF7700, side: THREE.DoubleSide,
    });

     var mesh29 = new THREE.Mesh(geometry19,material19);
    //scene.add(mesh29);
    mesh29.position.set(-6.5,0.5,6); 
    mesh29.scale.y = 0.8; 

     var geometry19 = new THREE.SphereGeometry (1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xFF7700, side: THREE.DoubleSide,
    });

     var mesh30 = new THREE.Mesh(geometry19,material19);
    //scene.add(mesh30);
    mesh30.position.set(-6.5,0.5,9); 
    mesh30.scale.y = 0.8;

      //vela 2
    ///Vela cilindro transparente

var geometry03 = new THREE.CylinderGeometry (2, 2, 4.5, 96);
    var material03 = new THREE.MeshLambertMaterial({
        color:0xABABAB, side: THREE.DoubleSide,
        transparent:true,
        opacity:0.5,
    });

     var mesh31 = new THREE.Mesh(geometry03,material03);
    //scene.add(mesh31);
    mesh31.position.set(-6,2,14);

    ///Veladentro

var geometry13= new THREE.CylinderGeometry (1.5, 1.5, 3, 96);
    var material13 = new THREE.MeshLambertMaterial({
        color:0xFFFFFF, side: THREE.DoubleSide,
    });

     var mesh32 = new THREE.Mesh(geometry13,material13);
    //scene.add(mesh32);
    mesh32.position.set(-6,2,14); 

///Vela llama-cono

 var geometry04 = new THREE.ConeGeometry (1, 2, 16);
    var material04 = new THREE.MeshLambertMaterial({
        color:0xF8DE7A, side: THREE.DoubleSide,
    });

     var mesh34 = new THREE.Mesh(geometry04,material04);
    //scene.add(mesh34);
    mesh34.position.set(-6,3.5,14);

    // de enmedio flor 3
var geometry18 = new THREE.SphereGeometry (1,60,60);
    var material18 = new THREE.MeshLambertMaterial({
        color:0xE9FF00, side: THREE.DoubleSide,
    });

     var mesh35 = new THREE.Mesh(geometry18,material18);
    //scene.add(mesh35);
    mesh35.position.set(-6.5,0.5,19); 
    mesh35.scale.y = 0.8; 

     //petalo 

     var geometry19 = new THREE.SphereGeometry (-1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xFF7700, side: THREE.DoubleSide,
    });

    
     var mesh36 = new THREE.Mesh(geometry19,material19);
    //scene.add(mesh36);
    mesh36.position.set(-5,0.5,19); 
    mesh36.scale.y = 0.8; 

     var geometry19 = new THREE.SphereGeometry (1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xFF7700, side: THREE.DoubleSide,
    });

     var mesh37 = new THREE.Mesh(geometry19,material19);
    //scene.add(mesh37);
    mesh37.position.set(-8,0.5,19); 
    mesh37.scale.y = 0.8; 

    var geometry19 = new THREE.SphereGeometry (1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xFF7700, side: THREE.DoubleSide,
    });

     var mesh38 = new THREE.Mesh(geometry19,material19);
    //scene.add(mesh38);
    mesh38.position.set(-6.5,0.5,17.5); 
    mesh38.scale.y = 0.8; 

     var geometry19 = new THREE.SphereGeometry (1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xFF7700, side: THREE.DoubleSide,
    });

     var mesh39 = new THREE.Mesh(geometry19,material19);
    //scene.add(mesh39);
    mesh39.position.set(-6.5,0.5,20); 
    mesh39.scale.y = 0.8;

    //vela derecha 1 
    // de enmedio flor 1 
var geometry18 = new THREE.SphereGeometry (1,60,60);
    var material18 = new THREE.MeshLambertMaterial({
        color:0xE9FF00, side: THREE.DoubleSide,
    });

     var mesh40 = new THREE.Mesh(geometry18,material18);
   //scene.add(mesh40);
    mesh40.position.set(6.5,0.5,-3.5); 
    mesh40.scale.y = 0.8; 

     // petalo 
    var geometry19 = new THREE.SphereGeometry (-1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xFF7700, side: THREE.DoubleSide,
    });

     var mesh41 = new THREE.Mesh(geometry19,material19);
    //scene.add(mesh41);
    mesh41.position.set(5,0.5,-3.5); 
    mesh41.scale.y = 0.8; 

    var geometry19 = new THREE.SphereGeometry (1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xFF7700, side: THREE.DoubleSide,
    });

     var mesh42 = new THREE.Mesh(geometry19,material19);
    //scene.add(mesh42);
    mesh42.position.set(8,0.5,-3.5); 
    mesh42.scale.y = 0.8; 

    var geometry19 = new THREE.SphereGeometry (1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xFF7700, side: THREE.DoubleSide,
    });

     var mesh43 = new THREE.Mesh(geometry19,material19);
    //scene.add(mesh43);
    mesh43.position.set(6.5,0.5,-5); 
    mesh43.scale.y = 0.8; 

     var geometry19 = new THREE.SphereGeometry (1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xFF7700, side: THREE.DoubleSide,
    });

     var mesh44 = new THREE.Mesh(geometry19,material19);
    //scene.add(mesh44);
    mesh44.position.set(6.5,0.5,-2); 
    mesh44.scale.y = 0.8; 

     //vela 1 
    ///Vela cilindro transparente

var geometry03 = new THREE.CylinderGeometry (2, 2, 4.5, 96);
    var material03 = new THREE.MeshLambertMaterial({
        color:0xABABAB, side: THREE.DoubleSide,
        transparent:true,
        opacity:0.5,
    });

     var mesh45 = new THREE.Mesh(geometry03,material03);
    //scene.add(mesh45);
    mesh45.position.set(6,2,2);

    ///Veladentro

var geometry13= new THREE.CylinderGeometry (1.5, 1.5, 3, 96);
    var material13 = new THREE.MeshLambertMaterial({
        color:0xFFFFFF, side: THREE.DoubleSide,
    });

     var mesh46 = new THREE.Mesh(geometry13,material13);
    //scene.add(mesh46);
    mesh46.position.set(6,2,2); 

///Vela llama-cono

 var geometry04 = new THREE.ConeGeometry (1, 2, 16);
    var material04 = new THREE.MeshLambertMaterial({
        color:0xF8DE7A, side: THREE.DoubleSide,
    });

     var mesh47 = new THREE.Mesh(geometry04,material04);
    //scene.add(mesh47);
    mesh47.position.set(6,3.5,2); 

     // de enmedio flor 2 
var geometry18 = new THREE.SphereGeometry (1,60,60);
    var material18 = new THREE.MeshLambertMaterial({
        color:0xE9FF00, side: THREE.DoubleSide,
    });

     var mesh48 = new THREE.Mesh(geometry18,material18);
    //scene.add(mesh48);
    mesh48.position.set(6.5,0.5,7.5); 
    mesh48.scale.y = 0.8; 

    //petalo 

     var geometry19 = new THREE.SphereGeometry (-1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xFF7700, side: THREE.DoubleSide,
    });

    
     var mesh49 = new THREE.Mesh(geometry19,material19);
    //scene.add(mesh49);
    mesh49.position.set(5,0.5,7.5); 
    mesh49.scale.y = 0.8; 

     var geometry19 = new THREE.SphereGeometry (1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xFF7700, side: THREE.DoubleSide,
    });

     var mesh50 = new THREE.Mesh(geometry19,material19);
    //scene.add(mesh50);
    mesh50.position.set(8,0.5,7.5); 
    mesh50.scale.y = 0.8; 

      var geometry19 = new THREE.SphereGeometry (1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xFF7700, side: THREE.DoubleSide,
    });

     var mesh51= new THREE.Mesh(geometry19,material19);
    //scene.add(mesh51);
    mesh51.position.set(6.5,0.5,6); 
    mesh51.scale.y = 0.8; 

     var geometry19 = new THREE.SphereGeometry (1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xFF7700, side: THREE.DoubleSide,
    });

     var mesh52 = new THREE.Mesh(geometry19,material19);
    //scene.add(mesh52);
    mesh52.position.set(6.5,0.5,9); 
    mesh52.scale.y = 0.8;

     //vela 2
    ///Vela cilindro transparente

var geometry03 = new THREE.CylinderGeometry (2, 2, 4.5, 96);
    var material03 = new THREE.MeshLambertMaterial({
        color:0xABABAB, side: THREE.DoubleSide,
        transparent:true,
        opacity:0.5,
    });

     var mesh53 = new THREE.Mesh(geometry03,material03);
    //scene.add(mesh53);
    mesh53.position.set(6,2,14);

    ///Veladentro

var geometry13= new THREE.CylinderGeometry (1.5, 1.5, 3, 96);
    var material13 = new THREE.MeshLambertMaterial({
        color:0xFFFFFF, side: THREE.DoubleSide,
    });

     var mesh54 = new THREE.Mesh(geometry13,material13);
    //scene.add(mesh54);
    mesh54.position.set(6,2,14); 

///Vela llama-cono

 var geometry04 = new THREE.ConeGeometry (1, 2, 16);
    var material04 = new THREE.MeshLambertMaterial({
        color:0xF8DE7A, side: THREE.DoubleSide,
    });

     var mesh55 = new THREE.Mesh(geometry04,material04);
    //scene.add(mesh55);
    mesh55.position.set(6,3.5,14);

    // de enmedio flor 3
var geometry18 = new THREE.SphereGeometry (1,60,60);
    var material18 = new THREE.MeshLambertMaterial({
        color:0xE9FF00, side: THREE.DoubleSide,
    });

     var mesh56 = new THREE.Mesh(geometry18,material18);
    //scene.add(mesh56);
    mesh56.position.set(6.5,0.5,19); 
    mesh56.scale.y = 0.8; 

     //petalo 

     var geometry19 = new THREE.SphereGeometry (-1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xFF7700, side: THREE.DoubleSide,
    });

    
     var mesh57 = new THREE.Mesh(geometry19,material19);
    //scene.add(mesh57);
    mesh57.position.set(5,0.5,19); 
    mesh57.scale.y = 0.8; 

     var geometry19 = new THREE.SphereGeometry (1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xFF7700, side: THREE.DoubleSide,
    });

     var mesh58 = new THREE.Mesh(geometry19,material19);
    //scene.add(mesh58);
    mesh58.position.set(8,0.5,19); 
    mesh58.scale.y = 0.8; 

    var geometry19 = new THREE.SphereGeometry (1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xFF7700, side: THREE.DoubleSide,
    });

     var mesh59 = new THREE.Mesh(geometry19,material19);
    //scene.add(mesh59);
    mesh59.position.set(6.5,0.5,17.5); 
    mesh59.scale.y = 0.8; 

     var geometry19 = new THREE.SphereGeometry (1,60,60);
    var material19 = new THREE.MeshLambertMaterial({
        color:0xFF7700, side: THREE.DoubleSide,
    });

     var mesh60 = new THREE.Mesh(geometry19,material19);
    //scene.add(mesh60);
    mesh60.position.set(6.5,0.5,20); 
    mesh60.scale.y = 0.8;

const TAB = new THREE. Group();
    TAB.add(mesh20,mesh21,mesh22,mesh23,mesh24,mesh25,mesh26,mesh27,mesh28,mesh29,mesh30,mesh31,mesh32,mesh34,
        mesh35,mesh36,mesh37,mesh38,mesh39,mesh40,mesh41,mesh42,mesh43,mesh44,mesh45,mesh46,mesh47,mesh48,mesh49,
        mesh50,mesh51,mesh52,mesh53,mesh54,mesh55,mesh56,mesh57,mesh58,mesh59,mesh60);
    TAB.position.set(x,y,z);
    
    return TAB;
    
    }