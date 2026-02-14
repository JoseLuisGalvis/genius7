// src/pages/Robot3D.jsx
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { gsap } from "gsap";

const Robot3D = () => {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const robotRef = useRef(null);
  const headRef = useRef(null);
  const leftEyeRef = useRef(null);
  const rightEyeRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // ===== SETUP SCENE =====
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xe8f4f0);
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000,
    );
    camera.position.set(0, 3, 10);
    camera.lookAt(0, 2, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(
      containerRef.current.clientWidth,
      containerRef.current.clientHeight,
    );
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    containerRef.current.appendChild(renderer.domElement);

    // ===== LIGHTING =====
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.6);
    directionalLight.position.set(5, 10, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    scene.add(directionalLight);

    const pointLight = new THREE.PointLight(0x4dd4d9, 0.5, 100);
    pointLight.position.set(0, 5, 0);
    scene.add(pointLight);

    // ===== FLOOR =====
    const floorGeometry = new THREE.PlaneGeometry(25, 20);
    const floorMaterial = new THREE.MeshStandardMaterial({
      color: 0xd4e8e0,
      roughness: 0.8,
    });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // ===== ROBOT CONSTRUCTION (Genius7 Style) =====
    const robot = new THREE.Group();
    robot.scale.set(1.15, 1.15, 1.15); // 15% más grande
    robotRef.current = robot;
    scene.add(robot);

    // Body (más redondeado y blanco/gris claro)
    const bodyGeometry = new THREE.CylinderGeometry(0.8, 1, 1.8, 32);
    const bodyMaterial = new THREE.MeshStandardMaterial({
      color: 0xe0e6f0,
      metalness: 0.3,
      roughness: 0.4,
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.position.y = 1.5;
    body.castShadow = true;
    robot.add(body);

    // Franja azul en el cuerpo
    const stripeGeometry = new THREE.CylinderGeometry(0.85, 1.05, 0.3, 32);
    const stripeMaterial = new THREE.MeshStandardMaterial({
      color: 0x2c3e50,
      metalness: 0.5,
      roughness: 0.3,
    });
    const stripe = new THREE.Mesh(stripeGeometry, stripeMaterial);
    stripe.position.y = 1.3;
    robot.add(stripe);

    // "Genius7" Text en el pecho usando canvas texture
    const canvas = document.createElement("canvas");
    canvas.width = 520;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");

    // Fondo del texto
    ctx.fillStyle = "#e0e6f0";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Texto "Genius7"
    ctx.fillStyle = "#2c3e50";
    ctx.font = "bold 120px Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("Genius7", canvas.width / 2, canvas.height / 2);

    const textTexture = new THREE.CanvasTexture(canvas);
    textTexture.needsUpdate = false;

    const textGeometry = new THREE.PlaneGeometry(1.5, 0.3);
    const textMaterial = new THREE.MeshStandardMaterial({
      map: textTexture,
      metalness: 0,
      roughness: 0,
    });
    const textPlate = new THREE.Mesh(textGeometry, textMaterial);
    textPlate.position.set(0, 1.2, 1.01);
    robot.add(textPlate);

    // Head Group (para rotación independiente)
    const headGroup = new THREE.Group();
    headGroup.position.y = 2.8;
    headRef.current = headGroup;
    robot.add(headGroup);

    // Head (forma más redondeada como Genius7)
    const headGeometry = new THREE.SphereGeometry(0.6, 32, 32);
    const headMaterial = new THREE.MeshStandardMaterial({
      color: 0xdce4ee,
      metalness: 0.3,
      roughness: 0.4,
    });
    const head = new THREE.Mesh(headGeometry, headMaterial);
    head.castShadow = true;
    headGroup.add(head);

    // Visor/Screen (pantalla azul clara)
    const visorGeometry = new THREE.BoxGeometry(0.9, 0.5, 0.1);
    const visorMaterial = new THREE.MeshStandardMaterial({
      color: 0x4dd4d9,
      metalness: 0.6,
      roughness: 0.2,
      emissive: 0x4dd4d9,
      emissiveIntensity: 0.3,
    });
    const visor = new THREE.Mesh(visorGeometry, visorMaterial);
    visor.position.set(0, 0.05, 0.55);
    headGroup.add(visor);

    // Marco del visor (borde azul oscuro)
    const visorFrameGeometry = new THREE.BoxGeometry(1, 0.6, 0.08);
    const visorFrameMaterial = new THREE.MeshStandardMaterial({
      color: 0x2c3e50,
      metalness: 0.7,
      roughness: 0.3,
    });
    const visorFrame = new THREE.Mesh(visorFrameGeometry, visorFrameMaterial);
    visorFrame.position.set(0, 0.05, 0.52);
    headGroup.add(visorFrame);

    // Eyes (verde lima como en la imagen)
    const eyeGeometry = new THREE.CapsuleGeometry(0.12, 0.25, 8, 16);
    const eyeMaterial = new THREE.MeshStandardMaterial({
      color: 0xc4e86c,
      emissive: 0xc4e86c,
      emissiveIntensity: 1.5,
      metalness: 0.1,
      roughness: 0.2,
    });

    const leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    leftEye.position.set(-0.2, 0.05, 0.5);
    leftEye.rotation.z = Math.PI / 2;
    leftEyeRef.current = leftEye;
    headGroup.add(leftEye);

    const rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    rightEye.position.set(0.2, 0.05, 0.5);
    rightEye.rotation.z = Math.PI / 2;
    rightEyeRef.current = rightEye;
    headGroup.add(rightEye);

    // Antenas/Ears (estilo Genius7 - redondeadas)
    const earGeometry = new THREE.SphereGeometry(0.25, 16, 16);
    const earMaterial = new THREE.MeshStandardMaterial({
      color: 0xdce4ee,
      metalness: 0.3,
      roughness: 0.4,
    });

    const leftEar = new THREE.Mesh(earGeometry, earMaterial);
    leftEar.position.set(-0.6, 0.3, 0);
    leftEar.scale.set(0.8, 1.2, 0.6);
    headGroup.add(leftEar);

    const rightEar = new THREE.Mesh(earGeometry, earMaterial);
    rightEar.position.set(0.6, 0.3, 0);
    rightEar.scale.set(0.8, 1.2, 0.6);
    headGroup.add(rightEar);

    // Detalles azules en las orejas
    const earDetailGeometry = new THREE.SphereGeometry(0.15, 16, 16);
    const earDetailMaterial = new THREE.MeshStandardMaterial({
      color: 0x2c3e50,
      metalness: 0.6,
    });

    const leftEarDetail = new THREE.Mesh(earDetailGeometry, earDetailMaterial);
    leftEarDetail.position.set(-0.6, 0.3, 0.1);
    leftEarDetail.scale.set(1, 1.2, 0.5);
    headGroup.add(leftEarDetail);

    const rightEarDetail = new THREE.Mesh(earDetailGeometry, earDetailMaterial);
    rightEarDetail.position.set(0.6, 0.3, 0.1);
    rightEarDetail.scale.set(1, 1.2, 0.5);
    headGroup.add(rightEarDetail);

    // Arms (brazos redondeados)
    const armGeometry = new THREE.CapsuleGeometry(0.18, 1, 8, 16);
    const armMaterial = new THREE.MeshStandardMaterial({
      color: 0xdce4ee,
      metalness: 0.3,
      roughness: 0.4,
    });

    const leftArm = new THREE.Mesh(armGeometry, armMaterial);
    leftArm.position.set(-0.9, 1.5, 0);
    leftArm.castShadow = true;
    robot.add(leftArm);

    const rightArm = new THREE.Mesh(armGeometry, armMaterial);
    rightArm.position.set(0.9, 1.5, 0);
    rightArm.castShadow = true;
    robot.add(rightArm);

    // Hands (manos azules oscuras con "dedos")
    const handGeometry = new THREE.SphereGeometry(0.22, 16, 16);
    const handMaterial = new THREE.MeshStandardMaterial({
      color: 0x2c3e50,
      metalness: 0.6,
      roughness: 0.3,
    });

    const leftHand = new THREE.Mesh(handGeometry, handMaterial);
    leftHand.position.set(-0.9, 0.9, 0);
    leftHand.scale.set(1, 0.7, 0.8);
    robot.add(leftHand);

    // Dedos izquierdos
    for (let i = 0; i < 3; i++) {
      const fingerGeometry = new THREE.CapsuleGeometry(0.05, 0.15, 4, 8);
      const finger = new THREE.Mesh(fingerGeometry, handMaterial);
      finger.position.set(-0.9 - 0.15 + i * 0.08, 0.75, 0);
      robot.add(finger);
    }

    const rightHand = new THREE.Mesh(handGeometry, handMaterial);
    rightHand.position.set(0.9, 0.9, 0);
    rightHand.scale.set(1, 0.7, 0.8);
    robot.add(rightHand);

    // Dedos derechos
    for (let i = 0; i < 3; i++) {
      const fingerGeometry = new THREE.CapsuleGeometry(0.05, 0.15, 4, 8);
      const finger = new THREE.Mesh(fingerGeometry, handMaterial);
      finger.position.set(0.9 - 0.15 + i * 0.08, 0.75, 0);
      robot.add(finger);
    }

    // Base/Bottom (parte inferior redondeada)
    const baseGeometry = new THREE.SphereGeometry(
      0.9,
      32,
      32,
      0,
      Math.PI * 2,
      0,
      Math.PI / 2,
    );
    const baseMaterial = new THREE.MeshStandardMaterial({
      color: 0x2c3e50,
      metalness: 0.6,
      roughness: 0.3,
    });
    const base = new THREE.Mesh(baseGeometry, baseMaterial);
    base.position.y = 0.5;
    base.castShadow = true;
    robot.add(base);

    // ===== ANIMATION SEQUENCE (4 direcciones - SIEMPRE viendo al usuario) =====
    const animateRobot = () => {
      const timeline = gsap.timeline({
        repeat: -1,
        repeatDelay: 2,
      });

      // ===== MOVIMIENTO 1: DERECHA (moviéndose lateralmente, viendo al usuario) =====
      timeline
        // Parpadeo de ojos
        .to([leftEye.material, rightEye.material], {
          emissiveIntensity: 3,
          duration: 0.2,
          yoyo: true,
          repeat: 2,
        })
        // Moverse hacia la derecha SIN ROTAR (mantiene vista al frente)
        .to(robot.position, {
          x: 5,
          duration: 2,
          ease: "power2.inOut",
        })
        // Girar cabeza hacia la derecha mientras se mueve lateralmente
        .to(
          headGroup.rotation,
          {
            y: Math.PI / 6,
            duration: 0.4,
            ease: "back.out(1.7)",
          },
          "-=1.5",
        )
        // Regresar cabeza al frente
        .to(headGroup.rotation, {
          y: 0,
          duration: 0.4,
          ease: "back.out(1.7)",
        })
        // Pausa breve
        .to({}, { duration: 0.5 })
        // Regresar al centro (deslizándose lateralmente, siempre viendo al frente)
        .to(robot.position, {
          x: 0,
          duration: 2,
          ease: "power2.inOut",
        })

        // ===== MOVIMIENTO 2: FRENTE (avanzando hacia el usuario) =====
        .to({}, { duration: 1 }) // Pausa
        // Parpadeo de ojos
        .to([leftEye.material, rightEye.material], {
          emissiveIntensity: 3,
          duration: 0.2,
          yoyo: true,
          repeat: 2,
        })
        // Moverse hacia adelante (hacia el usuario)
        .to(robot.position, {
          z: 3,
          duration: 2,
          ease: "power2.inOut",
        })
        // Girar cabeza sutilmente
        .to(
          headGroup.rotation,
          {
            y: -Math.PI / 8,
            duration: 0.4,
            ease: "back.out(1.7)",
          },
          "-=1.5",
        )
        .to(headGroup.rotation, {
          y: 0,
          duration: 0.4,
          ease: "back.out(1.7)",
        })
        // Pausa
        .to({}, { duration: 0.5 })
        // Regresar al centro
        .to(robot.position, {
          z: 0,
          duration: 2,
          ease: "power2.inOut",
        })

        // ===== MOVIMIENTO 3: IZQUIERDA (moviéndose lateralmente, viendo al usuario) =====
        .to({}, { duration: 1 }) // Pausa
        // Parpadeo de ojos
        .to([leftEye.material, rightEye.material], {
          emissiveIntensity: 3,
          duration: 0.2,
          yoyo: true,
          repeat: 2,
        })
        // Moverse hacia la izquierda SIN ROTAR
        .to(robot.position, {
          x: -5,
          duration: 2,
          ease: "power2.inOut",
        })
        // Girar cabeza hacia la izquierda
        .to(
          headGroup.rotation,
          {
            y: -Math.PI / 6,
            duration: 0.4,
            ease: "back.out(1.7)",
          },
          "-=1.5",
        )
        .to(headGroup.rotation, {
          y: 0,
          duration: 0.4,
          ease: "back.out(1.7)",
        })
        // Pausa
        .to({}, { duration: 0.5 })
        // Regresar al centro
        .to(robot.position, {
          x: 0,
          duration: 2,
          ease: "power2.inOut",
        })

        // ===== MOVIMIENTO 4: ATRÁS (alejándose del usuario, viendo al frente) =====
        .to({}, { duration: 1 }) // Pausa
        // Parpadeo de ojos
        .to([leftEye.material, rightEye.material], {
          emissiveIntensity: 3,
          duration: 0.2,
          yoyo: true,
          repeat: 2,
        })
        // Moverse hacia atrás (alejándose) SIN ROTAR
        .to(robot.position, {
          z: -5,
          duration: 2,
          ease: "power2.inOut",
        })
        // Girar cabeza sutilmente
        .to(
          headGroup.rotation,
          {
            y: Math.PI / 8,
            duration: 0.4,
            ease: "back.out(1.7)",
          },
          "-=1.5",
        )
        .to(headGroup.rotation, {
          y: 0,
          duration: 0.4,
          ease: "back.out(1.7)",
        })
        // Pausa
        .to({}, { duration: 0.5 })
        // Regresar al centro
        .to(robot.position, {
          z: 0,
          duration: 2,
          ease: "power2.inOut",
        });
    };

    animateRobot();

    // Idle animation (respiración suave del cuerpo)
    gsap.to(body.scale, {
      y: 1.03,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    // Parpadeo sutil de ojos
    gsap.to([leftEye.material, rightEye.material], {
      emissiveIntensity: 1.8,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    // ===== RENDER LOOP =====
    const animate = () => {
      requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };
    animate();

    // ===== RESIZE HANDLER =====
    const handleResize = () => {
      if (!containerRef.current) return;
      camera.aspect =
        containerRef.current.clientWidth / containerRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(
        containerRef.current.clientWidth,
        containerRef.current.clientHeight,
      );
    };
    window.addEventListener("resize", handleResize);

    // ===== CLEANUP (Versión Pro para evitar fugas de memoria) =====
    return () => {
      window.removeEventListener("resize", handleResize);

      // 1. Detener todas las animaciones de GSAP para este componente
      gsap.killTweensOf([
        robot.position,
        headGroup.rotation,
        body.scale,
        leftEye.material,
      ]);

      // 2. Recorrer la escena y liberar CADA objeto
      scene.traverse((object) => {
        if (!object.isMesh) return;

        // Liberar Geometría
        object.geometry.dispose();

        // Liberar Materiales (pueden ser arrays)
        if (Array.isArray(object.material)) {
          object.material.forEach((material) => {
            material.map?.dispose();
            material.dispose();
          });
        } else {
          object.material.map?.dispose();
          object.material.dispose();
        }
      });

      // 3. Específicamente la textura del Canvas
      textTexture.dispose();

      // 4. Limpiar el renderer
      renderer.dispose();

      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }

      console.log("Escena de Robótica liberada correctamente 🚀");
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: "500px",
        borderRadius: "16px",
        overflow: "hidden",
        boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
      }}
    />
  );
};

export default Robot3D;
