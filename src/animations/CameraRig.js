import gsap from 'gsap';
import * as THREE from 'three';

export class CameraRig {
  constructor(camera, cameraTarget, scene) {
    this.camera = camera;
    this.cameraTarget = cameraTarget;
    this.scene = scene;
    this.currentTween = null;
    this.isTransitioning = false;
  }

  transitionTo(cameraPos, targetPos, fogColorHex, fogDensity, duration = 3.2, onComplete = null) {
    this.isTransitioning = true;

    // Stop active camera tweens
    gsap.killTweensOf(this.camera.position);
    gsap.killTweensOf(this.cameraTarget);

    const tl = gsap.timeline({
      onComplete: () => {
        this.isTransitioning = false;
        if (onComplete) onComplete();
      }
    });

    // 1. Move camera smoothly
    tl.to(this.camera.position, {
      x: cameraPos.x,
      y: cameraPos.y,
      z: cameraPos.z,
      duration: duration,
      ease: 'power3.inOut'
    }, 0);

    // 2. Adjust target lookAt smoothly
    tl.to(this.cameraTarget, {
      x: targetPos.x,
      y: targetPos.y,
      z: targetPos.z,
      duration: duration,
      ease: 'power3.inOut'
    }, 0);

    // 3. Smooth Fog Atmosphere Shift
    if (this.scene.fog && fogColorHex !== undefined) {
      const startColor = this.scene.fog.color.clone();
      const endColor = new THREE.Color(fogColorHex);
      const colorProxy = { t: 0 };

      tl.to(colorProxy, {
        t: 1,
        duration: duration * 0.9,
        ease: 'power2.inOut',
        onUpdate: () => {
          this.scene.fog.color.copy(startColor).lerp(endColor, colorProxy.t);
          if (this.scene.background) {
            this.scene.background.copy(startColor).lerp(endColor, colorProxy.t);
          }
        }
      }, 0);

      if (fogDensity !== undefined) {
        tl.to(this.scene.fog, {
          density: fogDensity,
          duration: duration,
          ease: 'power2.inOut'
        }, 0);
      }
    }

    return tl;
  }
}
