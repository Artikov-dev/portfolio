"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function ThreeDScene() {
  const containerRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const planetsRef = useRef<THREE.Mesh[]>([])
  const orbitsRef = useRef<THREE.Line[]>([])
  const glowsRef = useRef<THREE.Mesh[]>([])
  const mouseX = useRef(0)
  const mouseY = useRef(0)
  const targetCameraX = useRef(0)
  const targetCameraY = useRef(0)

  // 8 Planets with realistic properties - no labels
  const planetData = [
    { distance: 20, size: 1.4, color: 0xf7df1e, speed: 0.012, wobble: 0.08 },
    { distance: 30, size: 1.3, color: 0x3776ab, speed: 0.009, wobble: 0.1 },
    { distance: 40, size: 1.2, color: 0x61dafb, speed: 0.007, wobble: 0.12 },
    { distance: 50, size: 1.3, color: 0x3178c6, speed: 0.005, wobble: 0.09 },
    { distance: 60, size: 1.1, color: 0x68a063, speed: 0.004, wobble: 0.11 },
    { distance: 70, size: 1.4, color: 0xf89820, speed: 0.003, wobble: 0.07 },
    { distance: 80, size: 1.2, color: 0x336791, speed: 0.002, wobble: 0.13 },
    { distance: 90, size: 1.1, color: 0x563d7c, speed: 0.0015, wobble: 0.1 },
  ]

  useEffect(() => {
    if (!containerRef.current) return

    const handleMouseMove = (event: MouseEvent) => {
      mouseX.current = (event.clientX / window.innerWidth) * 2 - 1
      mouseY.current = -(event.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener("mousemove", handleMouseMove)

    // Scene Setup
    const scene = new THREE.Scene()
    sceneRef.current = scene
    scene.background = new THREE.Color(0x0a0e27)

    // Camera Setup
    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      2000,
    )
    camera.position.z = 110
    camera.position.y = 15

    // Renderer Setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    renderer.setPixelRatio(window.devicePixelRatio)
    renderer.setClearColor(0x0a0e27, 1)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFShadowMap

    containerRef.current.appendChild(renderer.domElement)
    rendererRef.current = renderer

    const sunGeometry = new THREE.SphereGeometry(4, 64, 64)
  const sunMaterial = new THREE.MeshStandardMaterial({
  color: 0xfdb813,
  emissive: 0xffa500,
  emissiveIntensity: 1,
})
3
    const sun = new THREE.Mesh(sunGeometry, sunMaterial)
    sun.castShadow = true
    scene.add(sun)

    // Multi-layer glow effect for sun
    const glowLayers = [
      { size: 4.5, opacity: 0.4, color: 0xfdb813 },
      { size: 5.2, opacity: 0.2, color: 0xff6b00 },
      { size: 6, opacity: 0.1, color: 0xff0000 },
    ]

    glowLayers.forEach((glow) => {
      const glowGeometry = new THREE.SphereGeometry(glow.size, 32, 32)
      const glowMaterial = new THREE.MeshBasicMaterial({
        color: glow.color,
        transparent: true,
        opacity: glow.opacity,
      })
      const glowMesh = new THREE.Mesh(glowGeometry, glowMaterial)
      scene.add(glowMesh)
    })

    planetData.forEach((planet, index) => {
      // Orbital line
      const orbitGeometry = new THREE.BufferGeometry()
      const orbitPoints: THREE.Vector3[] = []
      for (let i = 0; i <= 128; i++) {
        const angle = (i / 128) * Math.PI * 2
        orbitPoints.push(
          new THREE.Vector3(
            Math.cos(angle) * planet.distance,
            Math.sin(angle * 0.2) * (planet.distance * 0.1),
            Math.sin(angle) * planet.distance,
          ),
        )
      }
      orbitGeometry.setFromPoints(orbitPoints)
      const orbitMaterial = new THREE.LineBasicMaterial({
        color: planet.color,
        transparent: true,
        opacity: 0.2,
        linewidth: 1,
      })
      const orbit = new THREE.Line(orbitGeometry, orbitMaterial)
      scene.add(orbit)
      orbitsRef.current.push(orbit)

      // Planet mesh with better material
      const planetGeometry = new THREE.SphereGeometry(planet.size, 64, 64)
      const planetMaterial = new THREE.MeshStandardMaterial({
        color: planet.color,
        metalness: 0.4,
        roughness: 0.5,
        emissive: planet.color,
        emissiveIntensity: 0.4,
      })
      const planetMesh = new THREE.Mesh(planetGeometry, planetMaterial)
      planetMesh.castShadow = true
      planetMesh.receiveShadow = true
      planetMesh.userData = {
        ...planet,
        angle: Math.random() * Math.PI * 2,
      }
      scene.add(planetMesh)
      planetsRef.current.push(planetMesh)

      const planetGlowGeometry = new THREE.SphereGeometry(planet.size * 1.4, 32, 32)
      const planetGlowMaterial = new THREE.MeshBasicMaterial({
        color: planet.color,
        transparent: true,
        opacity: 0.2,
      })
      const planetGlow = new THREE.Mesh(planetGlowGeometry, planetGlowMaterial)
      scene.add(planetGlow)
      glowsRef.current.push(planetGlow)
    })

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4)
    scene.add(ambientLight)

    const sunLight = new THREE.PointLight(0xfdb813, 2.5, 1000)
    sunLight.position.set(0, 0, 0)
    sunLight.castShadow = true
    sunLight.shadow.mapSize.width = 2048
    sunLight.shadow.mapSize.height = 2048
    scene.add(sunLight)

    const directionalLight = new THREE.DirectionalLight(0x6B8EFF, 0.6)
    directionalLight.position.set(50, 100, 50)
    directionalLight.castShadow = true
    scene.add(directionalLight)

    // Starfield
    const starsGeometry = new THREE.BufferGeometry()
    const starCount = 2000
    const starPositions = new Float32Array(starCount * 3)
    for (let i = 0; i < starCount * 3; i += 3) {
      starPositions[i] = (Math.random() - 0.5) * 1000
      starPositions[i + 1] = (Math.random() - 0.5) * 1000
      starPositions[i + 2] = (Math.random() - 0.5) * 1000 - 300
    }
    starsGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3))
    const starMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.7,
      sizeAttenuation: true,
    })
    const stars = new THREE.Points(starsGeometry, starMaterial)
    scene.add(stars)

    let animationFrameId: number
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate)

      // Smooth camera parallax with bounds
      targetCameraX.current = Math.max(-25, Math.min(25, mouseX.current * 35))
      targetCameraY.current = Math.max(-10, Math.min(35, mouseY.current * 25 + 15))

      camera.position.x += (targetCameraX.current - camera.position.x) * 0.08
      camera.position.y += (targetCameraY.current - camera.position.y) * 0.08
      camera.lookAt(0, 0, 0)

      // Sun rotation
      sun.rotation.y += 0.0015
      sun.rotation.x += 0.0005

      // Animate Planets in orbits
      planetsRef.current.forEach((planet, index) => {
        const data = planet.userData
        data.angle += data.speed

        // Constrained orbital positions
        planet.position.x = Math.cos(data.angle) * data.distance
        planet.position.y = Math.sin(data.angle * 0.25) * (data.distance * data.wobble)
        planet.position.z = Math.sin(data.angle) * data.distance

        // Planet rotation
        planet.rotation.x += 0.004
        planet.rotation.y += 0.007

        // Update corresponding glow
        glowsRef.current[index].position.copy(planet.position)
      })

      // Rotate stars
      stars.rotation.z += 0.00003

      renderer.render(scene, camera)
    }

    animate()

    // Handle Resize
    const handleResize = () => {
      if (!containerRef.current) return
      const width = containerRef.current.clientWidth
      const height = containerRef.current.clientHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }

    window.addEventListener("resize", handleResize)

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize)
      window.removeEventListener("mousemove", handleMouseMove)
      cancelAnimationFrame(animationFrameId)
      if (containerRef.current && renderer.domElement.parentNode === containerRef.current) {
        containerRef.current.removeChild(renderer.domElement)
      }
      renderer.dispose()
    }
  }, [])

  return <div ref={containerRef} className="w-full h-full" />
}
