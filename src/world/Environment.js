import * as THREE from 'three';

export class Environment {
  constructor(scene) {
    this.scene = scene;
    this.ambientLight = null;
    this.directionalLight = null;
    this.floatingParticles = null;
    this.clockHands = null;
    this.flameLights = [];
    this.cakeFlames = [];
    this.candlesLit = false;
    this.animatedMeshes = [];
    
    this.buildWorld();
  }

  buildWorld() {
    this.setupLighting();
    this.createGlobalFloorAndSky();
    this.createWonderPortal();
    this.createCollegeZone();
    this.createMathsRecordZone();
    this.createDailyMomentsZone();
    this.createPhoneCallZone();
    this.createVideoCallZone();
    this.createTrustSanctum();
    this.createFriendshipPath();
    this.createBirthdayPavilion();
    this.createGlobalAtmosphereParticles();
  }

  setupLighting() {
    // Ambient soft twilight fill
    this.ambientLight = new THREE.AmbientLight(0x282040, 1.2);
    this.scene.add(this.ambientLight);

    // Main cinematic key directional light (warm sunrise/golden tone)
    this.directionalLight = new THREE.DirectionalLight(0xffecd0, 2.0);
    this.directionalLight.position.set(15, 25, 20);
    this.directionalLight.castShadow = true;
    this.directionalLight.shadow.mapSize.width = 2048;
    this.directionalLight.shadow.mapSize.height = 2048;
    this.directionalLight.shadow.camera.near = 0.5;
    this.directionalLight.shadow.camera.far = 120;
    this.directionalLight.shadow.bias = -0.0005;
    this.scene.add(this.directionalLight);

    // Soft celestial rim light (cool blue-purple)
    const rimLight = new THREE.DirectionalLight(0x6040a0, 1.0);
    rimLight.position.set(-20, 15, -20);
    this.scene.add(rimLight);
  }

  createGlobalFloorAndSky() {
    // Smooth reflective dark ground
    const groundGeo = new THREE.PlaneGeometry(240, 300);
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0x070a16,
      roughness: 0.25,
      metalness: 0.65
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.02;
    ground.receiveShadow = true;
    this.scene.add(ground);

    // Subtle reflective grid lines
    const gridHelper = new THREE.GridHelper(240, 60, 0x241d3d, 0x111628);
    gridHelper.position.y = 0.01;
    this.scene.add(gridHelper);
  }

  /* -------------------------------------------------------------
     ZONE 0: WONDER (PROLOGUE)
     A celestial ring gateway and guiding light trail
     ------------------------------------------------------------- */
  createWonderPortal() {
    const portalGroup = new THREE.Group();
    portalGroup.position.set(0, 2.5, 0);

    // Outer Ring
    const torusGeo1 = new THREE.TorusGeometry(3.2, 0.08, 24, 100);
    const torusMat1 = new THREE.MeshStandardMaterial({
      color: 0xe2ba6a,
      emissive: 0x6e4e1a,
      metalness: 0.9,
      roughness: 0.2
    });
    const ring1 = new THREE.Mesh(torusGeo1, torusMat1);
    portalGroup.add(ring1);

    // Inner Counter-rotating ring
    const torusGeo2 = new THREE.TorusGeometry(2.7, 0.05, 24, 100);
    const torusMat2 = new THREE.MeshStandardMaterial({
      color: 0xa47bf5,
      emissive: 0x36166e,
      metalness: 0.8,
      roughness: 0.3
    });
    const ring2 = new THREE.Mesh(torusGeo2, torusMat2);
    portalGroup.add(ring2);

    // Center Core Light
    const coreLight = new THREE.PointLight(0xffe2a4, 2.5, 18);
    coreLight.position.set(0, 0, 0);
    portalGroup.add(coreLight);

    // Floating crystal shard core
    const octGeo = new THREE.OctahedronGeometry(0.7, 0);
    const octMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xe2ba6a,
      emissiveIntensity: 0.6,
      roughness: 0.1,
      metalness: 0.9
    });
    const crystal = new THREE.Mesh(octGeo, octMat);
    portalGroup.add(crystal);

    // Light stepping stones leading forward
    for (let i = 0; i < 7; i++) {
      const stoneGeo = new THREE.CylinderGeometry(0.35, 0.45, 0.08, 16);
      const stoneMat = new THREE.MeshStandardMaterial({
        color: 0x1d2238,
        emissive: 0xd4af37,
        emissiveIntensity: 0.25,
        roughness: 0.4
      });
      const stone = new THREE.Mesh(stoneGeo, stoneMat);
      stone.position.set(Math.sin(i * 0.8) * 0.5, 0.04, 2.0 + i * 1.5);
      this.scene.add(stone);
    }

    this.scene.add(portalGroup);
    this.animatedMeshes.push({
      mesh: ring1,
      update: (delta) => { ring1.rotation.z += delta * 0.25; }
    });
    this.animatedMeshes.push({
      mesh: ring2,
      update: (delta) => { ring2.rotation.z -= delta * 0.35; ring2.rotation.x += delta * 0.15; }
    });
    this.animatedMeshes.push({
      mesh: crystal,
      update: (delta, elapsed) => {
        crystal.rotation.y += delta * 0.5;
        crystal.position.y = Math.sin(elapsed * 1.5) * 0.15;
      }
    });
  }

  /* -------------------------------------------------------------
     ZONE 1: AUGUST 4 (COLLEGE CORRIDOR & PRESENTATION CLASSROOM)
     Position: x: -8, z: 0
     ------------------------------------------------------------- */
  createCollegeZone() {
    const collegeGroup = new THREE.Group();
    collegeGroup.position.set(-8, 0, 0);

    // Architecture: Modern College Gateway Arches
    for (let i = 0; i < 4; i++) {
      const archPillarGeo = new THREE.BoxGeometry(0.4, 4.5, 0.4);
      const pillarMat = new THREE.MeshStandardMaterial({
        color: 0x22263b,
        roughness: 0.6,
        metalness: 0.2
      });
      
      const leftPillar = new THREE.Mesh(archPillarGeo, pillarMat);
      leftPillar.position.set(-2.2, 2.25, i * 2.8 - 4);
      leftPillar.castShadow = true;
      leftPillar.receiveShadow = true;
      collegeGroup.add(leftPillar);

      const rightPillar = leftPillar.clone();
      rightPillar.position.x = 2.2;
      collegeGroup.add(rightPillar);

      // Top lintel arch
      const lintelGeo = new THREE.BoxGeometry(4.8, 0.4, 0.4);
      const lintel = new THREE.Mesh(lintelGeo, pillarMat);
      lintel.position.set(0, 4.4, i * 2.8 - 4);
      lintel.castShadow = true;
      collegeGroup.add(lintel);
    }

    // Classroom presentation screen glowing softly
    const screenGeo = new THREE.PlaneGeometry(3.4, 2.0);
    const screenMat = new THREE.MeshStandardMaterial({
      color: 0x161c32,
      emissive: 0x485885,
      emissiveIntensity: 0.6,
      roughness: 0.3
    });
    const screen = new THREE.Mesh(screenGeo, screenMat);
    screen.position.set(0, 2.3, -4.8);
    screen.rotation.y = 0;
    collegeGroup.add(screen);

    // Presentation text beam
    const screenLight = new THREE.PointLight(0xa6c2ff, 1.8, 8);
    screenLight.position.set(0, 2.3, -4.0);
    collegeGroup.add(screenLight);

    // College entrance warm lantern
    const lantern = new THREE.PointLight(0xffb775, 2.0, 10);
    lantern.position.set(0, 3.5, 0);
    collegeGroup.add(lantern);

    this.scene.add(collegeGroup);
  }

  /* -------------------------------------------------------------
     ZONE 2: MATHS RECORD & BENCHES 2 & 3
     Position: x: 0, z: -11
     ------------------------------------------------------------- */
  createMathsRecordZone() {
    const recordGroup = new THREE.Group();
    recordGroup.position.set(0, 0, -11);

    // Second Bench (Narrator)
    const benchMat = new THREE.MeshStandardMaterial({
      color: 0x3d281a, // warm polished wood
      roughness: 0.4,
      metalness: 0.1
    });
    const legMat = new THREE.MeshStandardMaterial({
      color: 0x1c1e24, // dark iron legs
      metalness: 0.7,
      roughness: 0.4
    });

    const createDesk = (zOffset, labelText) => {
      const desk = new THREE.Group();
      desk.position.z = zOffset;

      // Tabletop
      const topGeo = new THREE.BoxGeometry(3.0, 0.08, 0.9);
      const top = new THREE.Mesh(topGeo, benchMat);
      top.position.y = 1.0;
      top.castShadow = true;
      top.receiveShadow = true;
      desk.add(top);

      // Legs
      const legGeo = new THREE.CylinderGeometry(0.04, 0.04, 1.0, 12);
      const legPositions = [
        [-1.3, 0.5, -0.35], [1.3, 0.5, -0.35],
        [-1.3, 0.5, 0.35], [1.3, 0.5, 0.35]
      ];
      legPositions.forEach(([lx, ly, lz]) => {
        const leg = new THREE.Mesh(legGeo, legMat);
        leg.position.set(lx, ly, lz);
        leg.castShadow = true;
        desk.add(leg);
      });

      // Bench seat
      const seatGeo = new THREE.BoxGeometry(3.0, 0.06, 0.45);
      const seat = new THREE.Mesh(seatGeo, benchMat);
      seat.position.set(0, 0.55, 0.7);
      seat.castShadow = true;
      desk.add(seat);

      return desk;
    };

    // Bench 2 at z = 1.2
    const bench2 = createDesk(1.2, 'Bench 2');
    recordGroup.add(bench2);

    // Bench 3 (Saniya) at z = -1.2
    const bench3 = createDesk(-1.2, 'Bench 3');
    recordGroup.add(bench3);

    // The Maths Record Notebook on Bench 2
    const notebookGroup = new THREE.Group();
    notebookGroup.position.set(-0.4, 1.05, 1.2);

    const coverGeo = new THREE.BoxGeometry(0.55, 0.04, 0.75);
    const coverMat = new THREE.MeshStandardMaterial({
      color: 0x1e3a5f, // deep blue record book
      roughness: 0.3,
      metalness: 0.1
    });
    const cover = new THREE.Mesh(coverGeo, coverMat);
    cover.castShadow = true;
    notebookGroup.add(cover);

    // White inner pages
    const pagesGeo = new THREE.BoxGeometry(0.52, 0.03, 0.72);
    const pagesMat = new THREE.MeshStandardMaterial({ color: 0xf6f3eb, roughness: 0.8 });
    const pages = new THREE.Mesh(pagesGeo, pagesMat);
    pages.position.y = 0.01;
    notebookGroup.add(pages);

    // Golden Pen
    const penGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.45, 12);
    const penMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.8, roughness: 0.2 });
    const pen = new THREE.Mesh(penGeo, penMat);
    pen.rotation.z = Math.PI / 2.5;
    pen.position.set(0.38, 0.03, 0);
    notebookGroup.add(pen);

    recordGroup.add(notebookGroup);

    // Warm study spotlight focusing gently on the record book
    const studyLight = new THREE.SpotLight(0xfff0d4, 3.2, 8, Math.PI / 5, 0.4);
    studyLight.position.set(-0.4, 3.8, 1.2);
    studyLight.target = notebookGroup;
    recordGroup.add(studyLight);

    // Floating subtle particle words "ha, okay"
    const textSprite = this.createTextSprite("“ha, okay”", 0xf9a882);
    textSprite.position.set(0.2, 1.7, 0);
    recordGroup.add(textSprite);

    this.scene.add(recordGroup);
  }

  /* -------------------------------------------------------------
     ZONE 3: DAILY LITTLE MOMENTS (RHYTHM OF TIME)
     Position: x: 7, z: -2
     ------------------------------------------------------------- */
  createDailyMomentsZone() {
    const dailyGroup = new THREE.Group();
    dailyGroup.position.set(7, 0, -2);

    // Wall of light arches with morning to night sunbeam gradient
    const sunRingGeo = new THREE.TorusGeometry(2.2, 0.04, 16, 64);
    const sunRingMat = new THREE.MeshStandardMaterial({
      color: 0xf9a882,
      emissive: 0x9e431f,
      roughness: 0.3
    });
    const sunRing = new THREE.Mesh(sunRingGeo, sunRingMat);
    sunRing.position.set(0, 2.5, 0);
    dailyGroup.add(sunRing);

    // Orbiting message orbs (Bus ekkava?, Good morning, etc.)
    const phrases = ["Good morning", "Bus ekkava?", "Tinnava?", "College ayyaka..."];
    const orbGroup = new THREE.Group();
    phrases.forEach((txt, idx) => {
      const angle = (idx / phrases.length) * Math.PI * 2;
      const dist = 2.4;
      
      const orbGeo = new THREE.SphereGeometry(0.12, 16, 16);
      const orbMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0xf9a882,
        emissiveIntensity: 0.8
      });
      const orb = new THREE.Mesh(orbGeo, orbMat);
      orb.position.set(Math.cos(angle) * dist, Math.sin(angle) * dist, 0);
      orbGroup.add(orb);

      const sprite = this.createTextSprite(txt, 0xffecd0, 0.7);
      sprite.position.set(Math.cos(angle) * dist, Math.sin(angle) * dist + 0.35, 0);
      orbGroup.add(sprite);
    });
    orbGroup.position.set(0, 2.5, 0);
    dailyGroup.add(orbGroup);

    this.scene.add(dailyGroup);
    this.animatedMeshes.push({
      mesh: orbGroup,
      update: (delta) => {
        orbGroup.rotation.z += delta * 0.12;
      }
    });
  }

  /* -------------------------------------------------------------
     ZONE 4: APRIL 1, 11:48 AM (THE FIRST PHONE CALL)
     Position: x: 10, z: 5
     ------------------------------------------------------------- */
  createPhoneCallZone() {
    const phoneGroup = new THREE.Group();
    phoneGroup.position.set(10, 0, 5);

    // Ethereal floating clock face showing 11:48 AM
    const clockDialGeo = new THREE.CylinderGeometry(1.4, 1.4, 0.06, 48);
    const clockMat = new THREE.MeshStandardMaterial({
      color: 0x141829,
      roughness: 0.3,
      metalness: 0.8
    });
    const clockDial = new THREE.Mesh(clockDialGeo, clockMat);
    clockDial.rotation.x = Math.PI / 2;
    clockDial.position.set(0, 2.2, 0);
    phoneGroup.add(clockDial);

    // Glowing rim
    const rimGeo = new THREE.TorusGeometry(1.42, 0.04, 16, 64);
    const rimMat = new THREE.MeshStandardMaterial({
      color: 0xe2ba6a,
      emissive: 0x8a6c22,
      roughness: 0.2
    });
    const rim = new THREE.Mesh(rimGeo, rimMat);
    rim.position.set(0, 2.2, 0.04);
    phoneGroup.add(rim);

    // Clock hour & minute hands set to 11:48 AM
    // 11 o'clock angle ~ 330 deg, 48 min angle ~ 288 deg
    const hourHandGeo = new THREE.BoxGeometry(0.05, 0.55, 0.02);
    const handMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xe2ba6a });
    const hourHand = new THREE.Mesh(hourHandGeo, handMat);
    hourHand.position.set(0, 2.4, 0.06);
    hourHand.rotation.z = -Math.PI / 6; // ~11:48 approx
    phoneGroup.add(hourHand);

    const minHandGeo = new THREE.BoxGeometry(0.04, 0.85, 0.02);
    const minHand = new THREE.Mesh(minHandGeo, handMat);
    minHand.position.set(0, 2.5, 0.06);
    minHand.rotation.z = Math.PI * 0.6;
    phoneGroup.add(minHand);

    // Clock date display badge
    const badgeSprite = this.createTextSprite("11:48 AM · April 1", 0xe2ba6a, 0.85);
    badgeSprite.position.set(0, 3.4, 0);
    phoneGroup.add(badgeSprite);

    // Sound wave pulse rings emanating from call
    const ringWaveGroup = new THREE.Group();
    for (let r = 1; r <= 3; r++) {
      const waveGeo = new THREE.RingGeometry(r * 0.9, r * 0.9 + 0.03, 48);
      const waveMat = new THREE.MeshBasicMaterial({
        color: 0xf9a882,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.45 / r
      });
      const wave = new THREE.Mesh(waveGeo, waveMat);
      wave.position.set(0, 2.2, -0.05 * r);
      ringWaveGroup.add(wave);
    }
    phoneGroup.add(ringWaveGroup);

    this.scene.add(phoneGroup);
    this.animatedMeshes.push({
      mesh: ringWaveGroup,
      update: (delta, elapsed) => {
        ringWaveGroup.children.forEach((w, idx) => {
          const s = 1 + ((elapsed * 0.8 + idx * 0.3) % 1) * 0.5;
          w.scale.set(s, s, s);
        });
      }
    });
  }

  /* -------------------------------------------------------------
     ZONE 5: JUNE 2 (FIRST VIDEO CALL - 15-20 SECONDS)
     Position: x: 0, z: -24
     ------------------------------------------------------------- */
  createVideoCallZone() {
    const videoGroup = new THREE.Group();
    videoGroup.position.set(0, 0, -24);

    // Abstract luminous video call frame (quiet, gentle holiday light)
    const frameGeo = new THREE.BoxGeometry(3.6, 2.4, 0.08);
    const frameEdgeMat = new THREE.MeshStandardMaterial({
      color: 0x3d3559,
      metalness: 0.8,
      roughness: 0.2
    });
    const frameEdge = new THREE.Mesh(frameGeo, frameEdgeMat);
    frameEdge.position.y = 2.0;
    videoGroup.add(frameEdge);

    // Glass panel with soft sky refraction
    const glassGeo = new THREE.PlaneGeometry(3.4, 2.2);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x8ab4f8,
      transmission: 0.7,
      opacity: 0.85,
      transparent: true,
      roughness: 0.2,
      ior: 1.5
    });
    const glass = new THREE.Mesh(glassGeo, glassMat);
    glass.position.set(0, 2.0, 0.05);
    videoGroup.add(glass);

    // Video call call duration badge "00:18"
    const timerBadge = this.createTextSprite("June 2 · 00:18", 0xffffff, 0.8);
    timerBadge.position.set(0, 3.4, 0);
    videoGroup.add(timerBadge);

    // Soft daylight lantern
    const callLight = new THREE.PointLight(0xa5c9ff, 1.8, 10);
    callLight.position.set(0, 2.2, 1.0);
    videoGroup.add(callLight);

    this.scene.add(videoGroup);
    this.animatedMeshes.push({
      mesh: videoGroup,
      update: (delta, elapsed) => {
        videoGroup.position.y = Math.sin(elapsed * 0.8) * 0.08;
      }
    });
  }

  /* -------------------------------------------------------------
     ZONE 6: TRUST (THE SACRED EMOTIONAL CENTER)
     Position: x: -17, z: 0
     ------------------------------------------------------------- */
  createTrustSanctum() {
    const trustGroup = new THREE.Group();
    trustGroup.position.set(-17, 0, 0);

    // Minimalist marble pedestal
    const pedestalGeo = new THREE.CylinderGeometry(0.7, 0.9, 1.1, 32);
    const pedestalMat = new THREE.MeshStandardMaterial({
      color: 0x161a29,
      roughness: 0.3,
      metalness: 0.5
    });
    const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestal.position.y = 0.55;
    pedestal.castShadow = true;
    pedestal.receiveShadow = true;
    trustGroup.add(pedestal);

    // Single warm candlelight / eternal flame
    const candleGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.45, 16);
    const candleMat = new THREE.MeshStandardMaterial({ color: 0xfcf6ee, roughness: 0.6 });
    const candle = new THREE.Mesh(candleGeo, candleMat);
    candle.position.set(0, 1.3, 0);
    trustGroup.add(candle);

    // Flame sphere
    const flameGeo = new THREE.SphereGeometry(0.07, 16, 16);
    const flameMat = new THREE.MeshBasicMaterial({ color: 0xffdd88 });
    const flame = new THREE.Mesh(flameGeo, flameMat);
    flame.position.set(0, 1.58, 0);
    trustGroup.add(flame);

    // Soft intimate pool of warm light
    const flameLight = new THREE.PointLight(0xffb040, 2.8, 8);
    flameLight.position.set(0, 1.6, 0);
    trustGroup.add(flameLight);

    // Floating delicate ring of reverence
    const ringGeo = new THREE.TorusGeometry(1.6, 0.02, 16, 64);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xe2ba6a, transparent: true, opacity: 0.4 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 1.3;
    trustGroup.add(ring);

    this.scene.add(trustGroup);
    this.animatedMeshes.push({
      mesh: flameLight,
      update: (delta, elapsed) => {
        // Natural candle flicker
        flameLight.intensity = 2.4 + Math.sin(elapsed * 12) * 0.3 + Math.cos(elapsed * 7) * 0.2;
        flame.scale.set(
          1 + Math.sin(elapsed * 15) * 0.1,
          1 + Math.cos(elapsed * 13) * 0.15,
          1 + Math.sin(elapsed * 15) * 0.1
        );
      }
    });
  }

  /* -------------------------------------------------------------
     ZONE 7: FRIENDSHIP PATH (TOWARDS DISTANT HORIZON)
     Position: z: -46
     ------------------------------------------------------------- */
  createFriendshipPath() {
    const pathGroup = new THREE.Group();
    pathGroup.position.set(0, 0, -46);

    // Golden trail markers extending forward
    for (let i = 0; i < 10; i++) {
      const zPos = i * 2.2 - 10;
      const lanternGeo = new THREE.CylinderGeometry(0.06, 0.08, 1.6, 12);
      const lanternMat = new THREE.MeshStandardMaterial({ color: 0x22263b, metalness: 0.7 });
      
      const leftLantern = new THREE.Mesh(lanternGeo, lanternMat);
      leftLantern.position.set(-2.0, 0.8, zPos);
      pathGroup.add(leftLantern);

      const rightLantern = leftLantern.clone();
      rightLantern.position.x = 2.0;
      pathGroup.add(rightLantern);

      // Light on top
      const bulbGeo = new THREE.SphereGeometry(0.1, 16, 16);
      const bulbMat = new THREE.MeshBasicMaterial({ color: 0xf9d282 });
      
      const bulbL = new THREE.Mesh(bulbGeo, bulbMat);
      bulbL.position.set(-2.0, 1.65, zPos);
      pathGroup.add(bulbL);

      const bulbR = bulbL.clone();
      bulbR.position.x = 2.0;
      pathGroup.add(bulbR);
    }

    // Distant horizon portal beacon
    const beaconLight = new THREE.PointLight(0xe899dc, 3.5, 30);
    beaconLight.position.set(0, 4.0, -18);
    pathGroup.add(beaconLight);

    this.scene.add(pathGroup);
  }

  /* -------------------------------------------------------------
     ZONE 8: BIRTHDAY PAVILION & 3D HANDCRAFTED CAKE
     Position: x: 0, z: -76
     ------------------------------------------------------------- */
  createBirthdayPavilion() {
    const bdayGroup = new THREE.Group();
    bdayGroup.position.set(0, 0, -76);

    // Elegant circular pavilion platform
    const platformGeo = new THREE.CylinderGeometry(4.8, 5.2, 0.35, 48);
    const platformMat = new THREE.MeshStandardMaterial({
      color: 0x18152e,
      roughness: 0.25,
      metalness: 0.6
    });
    const platform = new THREE.Mesh(platformGeo, platformMat);
    platform.position.y = 0.17;
    platform.receiveShadow = true;
    bdayGroup.add(platform);

    // Gold decorative border ring
    const borderRingGeo = new THREE.TorusGeometry(4.85, 0.06, 16, 64);
    const borderMat = new THREE.MeshStandardMaterial({
      color: 0xe2ba6a,
      emissive: 0x4a3812,
      metalness: 0.9,
      roughness: 0.2
    });
    const borderRing = new THREE.Mesh(borderRingGeo, borderMat);
    borderRing.rotation.x = Math.PI / 2;
    borderRing.position.y = 0.35;
    bdayGroup.add(borderRing);

    // Cake Pedestal (Champagne gold & marble)
    const cakeStandGeo = new THREE.CylinderGeometry(1.2, 0.9, 0.9, 32);
    const standMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.85,
      roughness: 0.25
    });
    const stand = new THREE.Mesh(cakeStandGeo, standMat);
    stand.position.y = 0.8;
    stand.castShadow = true;
    bdayGroup.add(stand);

    // Handcrafted 3-Tier Birthday Cake
    // Tier 1 (Base - Warm ivory vanilla)
    const tier1Geo = new THREE.CylinderGeometry(0.95, 0.95, 0.45, 36);
    const frostingMat = new THREE.MeshStandardMaterial({
      color: 0xfdf8ee,
      roughness: 0.35,
      metalness: 0.05
    });
    const tier1 = new THREE.Mesh(tier1Geo, frostingMat);
    tier1.position.y = 1.45;
    tier1.castShadow = true;
    bdayGroup.add(tier1);

    // Gold ribbon band around tier 1
    const ribbonGeo = new THREE.TorusGeometry(0.96, 0.025, 12, 36);
    const ribbonMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.9, roughness: 0.2 });
    const ribbon1 = new THREE.Mesh(ribbonGeo, ribbonMat);
    ribbon1.rotation.x = Math.PI / 2;
    ribbon1.position.y = 1.35;
    bdayGroup.add(ribbon1);

    // Tier 2 (Middle - Soft peach berry)
    const tier2Geo = new THREE.CylinderGeometry(0.68, 0.68, 0.38, 36);
    const peachFrostingMat = new THREE.MeshStandardMaterial({
      color: 0xf9cbbe,
      roughness: 0.35,
      metalness: 0.05
    });
    const tier2 = new THREE.Mesh(tier2Geo, peachFrostingMat);
    tier2.position.y = 1.85;
    tier2.castShadow = true;
    bdayGroup.add(tier2);

    // Tier 3 (Top tier - Ivory)
    const tier3Geo = new THREE.CylinderGeometry(0.42, 0.42, 0.32, 32);
    const tier3 = new THREE.Mesh(tier3Geo, frostingMat);
    tier3.position.y = 2.2;
    tier3.castShadow = true;
    bdayGroup.add(tier3);

    // Birthday Candles on Top Tier (Circle of candles)
    const numCandles = 5;
    this.cakeFlames = [];
    this.flameLights = [];

    for (let c = 0; c < numCandles; c++) {
      const angle = (c / numCandles) * Math.PI * 2;
      const radius = 0.24;
      const cx = Math.cos(angle) * radius;
      const cz = Math.sin(angle) * radius;

      // Candle body
      const cGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.22, 12);
      const cMat = new THREE.MeshStandardMaterial({ color: 0xfffaea });
      const candleMesh = new THREE.Mesh(cGeo, cMat);
      candleMesh.position.set(cx, 2.45, cz);
      bdayGroup.add(candleMesh);

      // Flame (initially subtle spark, brightens on lighting)
      const flameMeshGeo = new THREE.ConeGeometry(0.035, 0.08, 12);
      const flameMeshMat = new THREE.MeshBasicMaterial({ color: 0xffaa33, transparent: true, opacity: 0.8 });
      const flameMesh = new THREE.Mesh(flameMeshGeo, flameMeshMat);
      flameMesh.position.set(cx, 2.6, cz);
      bdayGroup.add(flameMesh);
      this.cakeFlames.push(flameMesh);

      // PointLight
      const cLight = new THREE.PointLight(0xffa834, 0.8, 5);
      cLight.position.set(cx, 2.62, cz);
      bdayGroup.add(cLight);
      this.flameLights.push(cLight);
    }

    // Fairy Light Strings Hanging Over Terrace
    const canopyRings = [3.2, 4.4];
    canopyRings.forEach((cr, rIdx) => {
      const numBulbs = 16;
      for (let b = 0; b < numBulbs; b++) {
        const theta = (b / numBulbs) * Math.PI * 2;
        const bx = Math.cos(theta) * cr;
        const bz = Math.sin(theta) * cr;
        const by = 3.6 - Math.sin(b) * 0.4;

        const bulbG = new THREE.SphereGeometry(0.05, 8, 8);
        const bulbM = new THREE.MeshBasicMaterial({
          color: rIdx === 0 ? 0xffdf88 : 0xff99bb
        });
        const bulb = new THREE.Mesh(bulbG, bulbM);
        bulb.position.set(bx, by, bz);
        bdayGroup.add(bulb);
      }
    });

    // 3D Letter Envelope floating softly next to cake
    const envGroup = new THREE.Group();
    envGroup.position.set(1.6, 1.45, 0.2);
    envGroup.rotation.y = -Math.PI / 6;

    const envGeo = new THREE.BoxGeometry(0.7, 0.04, 0.5);
    const envMat = new THREE.MeshStandardMaterial({
      color: 0xf5eedc,
      roughness: 0.5
    });
    const env = new THREE.Mesh(envGeo, envMat);
    envGroup.add(env);

    // Red wax seal on envelope
    const sealGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.02, 16);
    const sealMat = new THREE.MeshStandardMaterial({ color: 0xa81c2c, roughness: 0.3 });
    const seal = new THREE.Mesh(sealGeo, sealMat);
    seal.position.y = 0.03;
    envGroup.add(seal);

    bdayGroup.add(envGroup);
    this.scene.add(bdayGroup);

    this.animatedMeshes.push({
      mesh: envGroup,
      update: (delta, elapsed) => {
        envGroup.position.y = 1.45 + Math.sin(elapsed * 1.8) * 0.05;
        envGroup.rotation.y = -Math.PI / 6 + Math.cos(elapsed * 1.2) * 0.06;
      }
    });

    this.animatedMeshes.push({
      mesh: bdayGroup,
      update: (delta, elapsed) => {
        this.cakeFlames.forEach((flame, idx) => {
          flame.scale.y = 1 + Math.sin(elapsed * 14 + idx) * 0.2;
        });
      }
    });
  }

  // Ignite birthday cake interaction
  igniteCake() {
    this.candlesLit = true;
    this.flameLights.forEach((light) => {
      light.intensity = 2.4;
      light.distance = 9;
    });
    this.cakeFlames.forEach((flame) => {
      flame.material.color.setHex(0xffea66);
      flame.scale.set(1.5, 1.8, 1.5);
    });
  }

  /* -------------------------------------------------------------
     GLOBAL CELESTIAL ATMOSPHERE PARTICLES
     ------------------------------------------------------------- */
  createGlobalAtmosphereParticles() {
    const particleCount = 2400;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const colorA = new THREE.Color(0xe2ba6a); // gold
    const colorB = new THREE.Color(0x9d71e8); // twilight purple
    const colorC = new THREE.Color(0xf9a882); // peach

    for (let i = 0; i < particleCount; i++) {
      // Spread along the whole narrative corridor
      positions[i * 3] = (Math.random() - 0.5) * 50;
      positions[i * 3 + 1] = Math.random() * 12 + 0.2;
      positions[i * 3 + 2] = Math.random() * -110 + 15;

      const pick = Math.random();
      const chosenColor = pick < 0.45 ? colorA : (pick < 0.8 ? colorB : colorC);
      colors[i * 3] = chosenColor.r;
      colors[i * 3 + 1] = chosenColor.g;
      colors[i * 3 + 2] = chosenColor.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // High quality soft circular sprite texture generated procedurally
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.35, 'rgba(255,255,255,0.7)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);

    const texture = new THREE.CanvasTexture(canvas);

    const material = new THREE.PointsMaterial({
      size: 0.18,
      vertexColors: true,
      map: texture,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    this.floatingParticles = new THREE.Points(geometry, material);
    this.scene.add(this.floatingParticles);
  }

  // Utility to generate aesthetic crisp typographic sprites in 3D space
  createTextSprite(text, colorHex = 0xffffff, scale = 1.0) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    ctx.font = 'italic 500 42px "Cormorant Garamond", Georgia, serif';
    ctx.fillStyle = '#' + new THREE.Color(colorHex).getHexString();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0,0,0,0.8)';
    ctx.shadowBlur = 12;
    ctx.fillText(text, 256, 64);

    const texture = new THREE.CanvasTexture(canvas);
    const spriteMat = new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: 0.9 });
    const sprite = new THREE.Sprite(spriteMat);
    sprite.scale.set(scale * 3.5, scale * 0.85, 1);
    return sprite;
  }

  update(delta, elapsed) {
    // Animate custom meshes
    for (let i = 0; i < this.animatedMeshes.length; i++) {
      this.animatedMeshes[i].update(delta, elapsed);
    }

    // Gentle particle drift
    if (this.floatingParticles) {
      const positions = this.floatingParticles.geometry.attributes.position.array;
      for (let i = 1; i < positions.length; i += 3) {
        positions[i] += Math.sin(elapsed + i) * 0.003;
      }
      this.floatingParticles.geometry.attributes.position.needsUpdate = true;
    }
  }
}
