import * as THREE from "./three.module.js";
export default function florero({x,y,z} ){
    
    ///jarron
 var geometry09 = new THREE.CylinderGeometry (1, 1, 3, 20);
    var material09 = new THREE.MeshLambertMaterial({
        color:0x8A4F3B, side: THREE.DoubleSide,
    });

     var mesh10 = new THREE.Mesh(geometry09,material09);
    //scene.add(mesh10);
    mesh10.position.set(-15,2,2); 


    //base jarron
 var geometry10 = new THREE.CylinderGeometry (1, 1, 0.2, 20);
    var material10 = new THREE.MeshLambertMaterial({
        color:0x903514, side: THREE.DoubleSide,
    });

     var mesh11 = new THREE.Mesh(geometry10,material10);
    //scene.add(mesh11);
    mesh11.position.set(-15,3.6,2);
    

//florestallo1

    var geometry11 = new THREE.CylinderGeometry (0.1, 0.1, 3, 20);
    var material11 = new THREE.MeshLambertMaterial({
        color:0x6C8A38, side: THREE.DoubleSide,
    });

     var mesh12 = new THREE.Mesh(geometry11,material11);
    //scene.add(mesh12);
    mesh12.position.set(-15.2,4,2.5); 
    mesh12.rotation.x = 0.25; 

//florestallo2
     var geometry11 = new THREE.CylinderGeometry (0.1, 0.1, 3, 20);
    var material11 = new THREE.MeshLambertMaterial({
        color:0x6C8A38, side: THREE.DoubleSide,
    });

     var mesh13 = new THREE.Mesh(geometry11,material11);
    //scene.add(mesh13);
    mesh13.position.set(-14.8,4,2); 
    mesh13.rotation.x = -0.10; 

    //florestallo3
     var geometry11 = new THREE.CylinderGeometry (0.1, 0.1, 3, 20);
    var material11 = new THREE.MeshLambertMaterial({
        color:0x6C8A38, side: THREE.DoubleSide,
    });

     var mesh14 = new THREE.Mesh(geometry11,material11);
    //scene.add(mesh14);
    mesh14.position.set(-14.5,4,2); 
    mesh14.rotation.x = -0.50;

    //florcentro
    var geometry06 = new THREE.SphereGeometry (0.3, 16, 16);
    var material12 = new THREE.MeshLambertMaterial({
        color:0xFF8C00, side: THREE.DoubleSide,
    });

     var mesh15 = new THREE.Mesh(geometry06,material12);
    //scene.add(mesh15);
    mesh15.position.set(-15.2,6,2.8);
    
     //florpetalo1
    var geometry07 = new THREE.SphereGeometry (0.2, 16, 16);
    var material13 = new THREE.MeshLambertMaterial({
        color:0xFFA500, side: THREE.DoubleSide,
    });

     var mesh16 = new THREE.Mesh(geometry07,material13);
    //scene.add(mesh16);
    mesh16.position.set(-15.5,6.2,2.8); 

    //florpetalo2
     var mesh17 = new THREE.Mesh(geometry07,material13);
    //scene.add(mesh17);
    mesh17.position.set(-15.2,6.4,2.8); 

    //florpetalo3
     var mesh18 = new THREE.Mesh(geometry07,material13);
    //scene.add(mesh18);
    mesh18.position.set(-15.6,5.8,2.8);

     //florpetalo4
     var mesh18 = new THREE.Mesh(geometry07,material13);
    //scene.add(mesh18);
    mesh18.position.set(-15.2,5.6,2.8);


     //florpetalo5
     var mesh18 = new THREE.Mesh(geometry07,material13);
    //scene.add(mesh18);
    mesh18.position.set(-15.2,6,2.5);

     //florpetalo6
     var mesh18 = new THREE.Mesh(geometry07,material13);
    //scene.add(mesh18);
    mesh18.position.set(-15,6.1,2.8);



 //florcentro2

     var mesh19 = new THREE.Mesh(geometry06,material12);
    //scene.add(mesh19);
    mesh19.position.set(-14.7,6,2);

      //flor2petalo1
     var mesh20 = new THREE.Mesh(geometry07,material13);
    //scene.add(mesh20);
    mesh20.position.set(-14.9,5.7,2);

      //flor2petalo2
     var mesh21 = new THREE.Mesh(geometry07,material13);
    //scene.add(mesh21);
    mesh21.position.set(-15,6,2);

      //flor2petalo3
     var mesh22 = new THREE.Mesh(geometry07,material13);
    //scene.add(mesh22);
    mesh22.position.set(-14.8,6.3,2);

       //flor2petalo4
     var mesh23 = new THREE.Mesh(geometry07,material13);
    //scene.add(mesh23);
    mesh23.position.set(-14.5,5.7,2);

        //flor2petalo5
     var mesh23 = new THREE.Mesh(geometry07,material13);
    //scene.add(mesh23);
    mesh23.position.set(-14.5,6.2,2);

    //florcentro3

     var mesh24 = new THREE.Mesh(geometry06,material12);
    //scene.add(mesh24);
    mesh24.position.set(-14.5,5.7,1.4);

      //flor2petalo1
     var mesh25 = new THREE.Mesh(geometry07,material13);
      //scene.add(mesh25);
    mesh25.position.set(-14.5,6,1.4);

      //flor2petalo2
     var mesh25 = new THREE.Mesh(geometry07,material13);
      //scene.add(mesh25);
    mesh25.position.set(-14.8,5.7,1.4);

      //flor2petalo3
     var mesh26 = new THREE.Mesh(geometry07,material13);
      //scene.add(mesh26);
    mesh26.position.set(-14.6,5.4,1.4);

       //flor2petalo4
     var mesh27 = new THREE.Mesh(geometry07,material13);
      //scene.add(mesh27);
    mesh27.position.set(-14.3,5.5,1.4);

        //flor2petalo5
     var mesh28 = new THREE.Mesh(geometry07,material13);
      //scene.add(mesh28);
    mesh28.position.set(-14.2,5.8,1.4);


        const FL = new THREE.Group();
        FL.add(mesh10,mesh11,mesh12,mesh13,mesh14,mesh15,mesh16,mesh17,mesh18,mesh19,mesh20,mesh21,mesh22,mesh23,mesh24,mesh25,mesh26,mesh27,mesh28);
        FL.position.set(x,y,z);
    
    
        return FL;
    }