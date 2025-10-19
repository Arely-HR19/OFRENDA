import * as THREE from "./three.module.js";
export default function vell({x,y,z} ){

   //BACKGROUND
var loader = new THREE.TextureLoader();
var bgTexture = loader.load("./assets/fondo.jpg");
//scene.background = bgTexture;
   
   
   ///fondo
var geometry18 = new THREE.BoxGeometry(70,30,1,10);
var  material23 = new THREE.MeshLambertMaterial({
    color:0x201026, side: THREE.DoubleSide
});

var mesh41 = new THREE.Mesh(geometry18, material23);
mesh41.receiveShadow = true; 
//8scene.add(mesh41); 
 mesh41.position.set(-5,15,-35); 

 //BASEdecoracion chicos
var geometry19 = new THREE.BoxGeometry(1.5,28,0.5);
var material24 = new THREE.MeshLambertMaterial({
        color:0xCC18B8, side: THREE.DoubleSide,
    });
   var mesh42= new THREE.Mesh(geometry19,material24);
mesh42.position.set(-20,14,-34.5);
//scene.add(mesh42);
mesh42.castShadow =true; 

 var mesh80= new THREE.Mesh(geometry19,material24);
mesh80.position.set(-2,14,-34.5);
//scene.add(mesh80);
mesh80.castShadow =true; 

 var mesh81= new THREE.Mesh(geometry19,material24);
mesh81.position.set(15,14,-34.5);
//scene.add(mesh81);
mesh81.castShadow =true; 

//BASEdecoracion grandes
var geometry20 = new THREE.BoxGeometry(3,28,0.5);
var material24 = new THREE.MeshLambertMaterial({
        color:0xCC18B8, side: THREE.DoubleSide,
    });
   var mesh82= new THREE.Mesh(geometry20,material24);
mesh82.position.set(-11,14,-34.5);
//scene.add(mesh82);
mesh82.castShadow =true; 

var mesh44= new THREE.Mesh(geometry20,material24);
mesh44.position.set(8,14,-34.5);
//scene.add(mesh44);
mesh44.castShadow =true; 


//BASEdecoracioncirculosnarajanja

  var geometry21 = new THREE.SphereGeometry (1.2,16,16);
    var material25 = new THREE.MeshLambertMaterial({
        color:0xF5A627, side: THREE.DoubleSide,
    });

     var mesh45 = new THREE.Mesh(geometry21,material25);
    //scene.add(mesh45);
    mesh45.position.set(-30,29,-34.5); 

     var mesh46 = new THREE.Mesh(geometry21,material25);
    //scene.add(mesh46);
    mesh46.position.set(-28,28,-34.5); 

    var mesh47 = new THREE.Mesh(geometry21,material25);
    //scene.add(mesh47);
    mesh47.position.set(-26,28,-34.5); 

     var mesh48 = new THREE.Mesh(geometry21,material25);
    //scene.add(mesh48);
    mesh48.position.set(-24,29,-34.5); 


    //rositas
    var material26 = new THREE.MeshLambertMaterial({
        color:0xAA22C7, side: THREE.DoubleSide,
    });

     var mesh49 = new THREE.Mesh(geometry21,material26);
    //scene.add(mesh49);
    mesh49.position.set(-22,29,-34.5); 

     var mesh50 = new THREE.Mesh(geometry21,material26);
    //scene.add(mesh50);
    mesh50.position.set(-20,28,-34.5); 

    var mesh51 = new THREE.Mesh(geometry21,material26);
    //scene.add(mesh51);
    mesh51.position.set(-18,28,-34.5); 

     var mesh52 = new THREE.Mesh(geometry21,material26);
    //scene.add(mesh52);
    mesh52.position.set(-16,29,-34.5); 



     //azul
    var material27 = new THREE.MeshLambertMaterial({
        color:0x167EAB, side: THREE.DoubleSide,
    });

     var mesh53 = new THREE.Mesh(geometry21,material27);
    //scene.add(mesh53);
    mesh53.position.set(-14,29,-34.5); 

     var mesh54 = new THREE.Mesh(geometry21,material27);
    //scene.add(mesh54);
    mesh54.position.set(-12,28,-34.5); 

    var mesh55 = new THREE.Mesh(geometry21,material27);
    //scene.add(mesh55);
    mesh55.position.set(-10,28,-34.5); 

     var mesh56 = new THREE.Mesh(geometry21,material27);
    //scene.add(mesh56);
    mesh56.position.set(-8,29,-34.5); 



    //verde
    var material28 = new THREE.MeshLambertMaterial({
        color:0x16AB34, side: THREE.DoubleSide,
    });

     var mesh57 = new THREE.Mesh(geometry21,material28);
    //scene.add(mesh57);
    mesh57.position.set(-6,29,-34.5); 

     var mesh58 = new THREE.Mesh(geometry21,material28);
    //scene.add(mesh58);
    mesh58.position.set(-4,28,-34.5); 

    var mesh59 = new THREE.Mesh(geometry21,material28);
    //scene.add(mesh59);
    mesh59.position.set(-2,28,-34.5); 

     var mesh60 = new THREE.Mesh(geometry21,material28);
    //scene.add(mesh60);
    mesh60.position.set(0,29,-34.5); 


    
    //rojo
    var material29 = new THREE.MeshLambertMaterial({
        color:0xB20E1C, side: THREE.DoubleSide,
    });

     var mesh61 = new THREE.Mesh(geometry21,material29);
    //scene.add(mesh61);
    mesh61.position.set(2,29,-34.5); 

     var mesh62 = new THREE.Mesh(geometry21,material29);
    //scene.add(mesh62);
    mesh62.position.set(4,28,-34.5); 

    var mesh63 = new THREE.Mesh(geometry21,material29);
    //scene.add(mesh63);
    mesh63.position.set(6,28,-34.5); 

     var mesh64 = new THREE.Mesh(geometry21,material29);
    //scene.add(mesh64);
    mesh64.position.set(8,29,-34.5); 

    //amarillo
    var material30 = new THREE.MeshLambertMaterial({
        color:0xF5E547, side: THREE.DoubleSide,
    });

     var mesh65 = new THREE.Mesh(geometry21,material30);
    //scene.add(mesh65);
    mesh65.position.set(10,29,-34.5); 

     var mesh66 = new THREE.Mesh(geometry21,material30);
    //scene.add(mesh66);
    mesh66.position.set(12,28,-34.5); 

    var mesh67 = new THREE.Mesh(geometry21,material30);
    //scene.add(mesh67);
    mesh67.position.set(14,28,-34.5); 

     var mesh68 = new THREE.Mesh(geometry21,material30);
    //scene.add(mesh68);
    mesh68.position.set(16,29,-34.5);


const FN = new THREE. Group();
FN.add(mesh41,mesh42,mesh44,mesh45,mesh46,mesh47,mesh48,mesh49,mesh50,mesh51,mesh52,mesh53,mesh54,mesh55,mesh56,mesh57,mesh58,mesh59,mesh60,mesh61,mesh62,mesh63,mesh64,mesh65,mesh66,mesh67,mesh68,mesh80,mesh81,mesh82);
FN.position.set(x,y,z);

return FN;

}

