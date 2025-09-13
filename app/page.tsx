"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Heart,
  Play,
  Pause,
  Sparkles,
  Star,
  Gift,
  Calendar,
  Camera,
  MessageCircle,
  Music,
  SkipForward,
  SkipBack,
} from "lucide-react"

export default function RomanticLovePage() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentReason, setCurrentReason] = useState(0)
  const [showFireworks, setShowFireworks] = useState(false)
  const [currentLetter, setCurrentLetter] = useState(0)
  const [showQuiz, setShowQuiz] = useState(false)
  const [showSecret, setShowSecret] = useState(false)
  const [currentSong, setCurrentSong] = useState(0)
  const [showPlaylist, setShowPlaylist] = useState(false)
  const [playlistPlaying, setPlaylistPlaying] = useState(false)
  const [floatingHearts, setFloatingHearts] = useState<Array<{ id: number; x: number; y: number }>>([])
  const [sparkleParticles, setSparkleParticles] = useState<Array<{ id: number; x: number; y: number; delay: number }>>(
    [],
  )
  const [showLoveRain, setShowLoveRain] = useState(false)
  const [pulsingHearts, setPulsingHearts] = useState<Array<{ id: number; x: number; y: number; size: number }>>([])
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [showMagicTrail, setShowMagicTrail] = useState(false)
  const [daysTogether, setDaysTogether] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const audioRef = useRef<HTMLAudioElement>(null)

  const coupleNames = "Mauricio & Abigail"
  const mainLovePhrase = "Abigail, cada día contigo es una nueva página en nuestra historia de amor infinito"

  const calculateDaysTogether = () => {
    const startDate = new Date("2025-06-25")
    const currentDate = new Date()
    const timeDifference = currentDate.getTime() - startDate.getTime()
    const daysDifference = Math.floor(timeDifference / (1000 * 3600 * 24))
    return daysDifference
  }

  useEffect(() => {
    setDaysTogether(calculateDaysTogether())

    const interval = setInterval(
      () => {
        setDaysTogether(calculateDaysTogether())
      },
      24 * 60 * 60 * 1000,
    )

    return () => clearInterval(interval)
  }, [])

 
  const playlist = [
    {
      title: "Una y otra vez", 
      artist: "Manuel Medrano", 
      duration: "3:05",
      description: "La cancion con la que volvi a casa desues de pedirte ser mi novia",
      audioUrl: "Manuel Medrano - Una y Otra Vez [Lyric Video](MP3_160K).mp3", 
    },
    {
      title: "No digas nada", 
      artist: "LATIN MAFIA", 
      duration: "3:42", 
      description: "Con esta cancion me atrevia darte nuestro primer beso", 
      audioUrl: "LATIN MAFIA - No digas nada(MP3_160K).mp3", 
    },
    {
      title: "Bemaste",
      artist: "Tiago PZK",
      duration: "2:22",
      description: "Una de las primeras canciones que te dedique",
      audioUrl: "Tiago PZK - Bemaste (Official Video)(MP3_160K).mp3",
    },
    {
      title: "Entre mis brazos",
      artist: "Nigga",
      duration: "3:10",
      description: "jsjsjs Te la cante con motivacion del vinito",
      audioUrl: "Nigga - Entre mis brazos (Letra)(MP3_160K).mp3",
    },
    {
      title: "La mejor de todas",
      artist: "Carlos Guerrero",
      duration: "3:24",
      description: "I lofiuuuuuuu",
      audioUrl: "La Mejor de Todas - Carlos Guerrero (Banda El Recodó)(MP3_160K).mp3",
    },
    {
      title: "Sabes",
      artist: "Reik",
      duration: "3:41",
      description: "La pusiste en tu estado cuando te regale las primeras flores",
      audioUrl: "Reik - Sabes (Letra _ Lyrics)(MP3_160K).mp3",
    },
  ]

  const timeline = [
    {
      date: "10 May 2025",
      event: "Nuestro primer encuentro",
      description: "El día que cambió nuestras vidas para siempre",
    },
    { date: "27 May 2025", event: "Tu detalle hermosho", description: "El primer detalle que me diste tu cartita hermosa, mi bby stich y los nachos yicosshhhh" },
    { date: "05 Jun 2025", event: "Pizza en casa", description: "El dia que pedimos una pizza xq teniamos mucha hambre jsjsjs" },
    { date: "13 Jun 2025", event: "Las primeras rosas que te regale", description: "Ese dia me sentia muy timido no sabia como dartelas " },
    { date: "22 Jun 2025", event: "Pijamadaa", description: "Ese dia nos desvelamos hablando de todo mi amor" },
    { date: "25 Jun 2025", event: "La declaracion", description: "Fue el dia que te pedi que sehas mi novia llegue a casa demasiado felizzzzz" },
  ]

  const loveReasons = [
    "Abigail, por tu sonrisa que ilumina mis días más oscuros",
    "Por la forma en que me abrazas cuando más lo necesito",
    "Por tu risa contagiosa que llena mi corazón de alegría, mi amor",
    "Por ser mi mejor amiga y mi gran amor, Abigail",
    "Por creer en mí cuando ni yo mismo lo hago",
    "Por hacer que cada día sea una nueva aventura contigo",
    "Por tu paciencia infinita y tu corazón generoso, mi vida",
    "Por ser exactamente quien eres, perfecta para mí, Abigail",
    "Por cada beso que me das y que me hace volar",
    "Por tus ojos que son mi hogar y mi refugio",
    "Por tu voz que es la melodía más hermosa que conozco",
    "Por cada 'te amo' que susurras en mis oídos",
  ]

  const loveLetters = [
    {
      title: "Mi Amor Eterno, Abigail",
      content:
        "Abigail, cada amanecer a tu lado es un regalo del universo. Tu amor ha transformado mi mundo en un lugar lleno de colores, donde cada momento contigo es una melodía perfecta que resuena en mi corazón. Eres mi todo, mi razón de ser.",
    },
    {
      title: "Promesas del Corazón para ti",
      content:
        "Mi querida Abigail, te prometo amarte en cada estación de nuestras vidas, celebrar tus triunfos como míos, consolarte en tus tristezas y caminar contigo hacia todos nuestros sueños compartidos. Serás siempre mi prioridad.",
    },
    {
      title: "Nuestro Futuro Juntos",
      content:
        "Veo en tus ojos, Abigail, el reflejo de nuestro futuro: una casa llena de risas, viajes por el mundo, pequeños pies corriendo por los pasillos y nosotros, siempre nosotros, envejeciendo juntos con amor infinito.",
    },
  ]

  const promises = [
    {
      icon: "✈️",
      text: "Viajar por el mundo juntos",
      description: "Explorar cada rincón del planeta de tu mano, Abigail",
    },
    {
      icon: "🏠",
      text: "Construir nuestro hogar",
      description: "Un lugar lleno de amor, risas y recuerdos para nosotros",
    },
    { icon: "👶", text: "Formar una familia", description: "Pequeños que lleven nuestro amor en sus corazones" },
    { icon: "🌟", text: "Crecer juntos siempre", description: "Apoyarnos en cada sueño y meta, mi amor" },
  ]

  
  

  useEffect(() => {
    const interval = setInterval(() => {
      setFloatingHearts((prev) => [
        ...prev.slice(-15),
        {
          id: Date.now(),
          x: Math.random() * window.innerWidth,
          y: window.innerHeight + 50,
        },
      ])
    }, 1500)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const sparkleInterval = setInterval(() => {
      setSparkleParticles((prev) => [
        ...prev.slice(-20),
        {
          id: Date.now() + Math.random(),
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          delay: Math.random() * 3,
        },
      ])
    }, 800)

    return () => clearInterval(sparkleInterval)
  }, [])

  useEffect(() => {
    const pulseInterval = setInterval(() => {
      setPulsingHearts((prev) => [
        ...prev.slice(-8),
        {
          id: Date.now() + Math.random() * 1000,
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          size: 20 + Math.random() * 30,
        },
      ])
    }, 2500)

    return () => clearInterval(pulseInterval)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    if (showMagicTrail) {
      window.addEventListener("mousemove", handleMouseMove)
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [showMagicTrail])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const updateTime = () => setCurrentTime(audio.currentTime)
    const updateDuration = () => setDuration(audio.duration)
    const handleEnded = () => {
      setPlaylistPlaying(false)
      nextSong()
    }

    audio.addEventListener("timeupdate", updateTime)
    audio.addEventListener("loadedmetadata", updateDuration)
    audio.addEventListener("ended", handleEnded)

    return () => {
      audio.removeEventListener("timeupdate", updateTime)
      audio.removeEventListener("loadedmetadata", updateDuration)
      audio.removeEventListener("ended", handleEnded)
    }
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    if (playlistPlaying) {
      audio.play().catch(console.error)
    } else {
      audio.pause()
    }
  }, [playlistPlaying])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.src = playlist[currentSong].audioUrl || ""
    audio.load()
    setCurrentTime(0)

    if (playlistPlaying) {
      audio.play().catch(console.error)
    }
  }, [currentSong])

  const toggleMusic = () => {
    setIsPlaying(!isPlaying)
  }

  const togglePlaylist = () => {
    setPlaylistPlaying(!playlistPlaying)
  }

  const nextSong = () => {
    setCurrentSong((prev) => (prev + 1) % playlist.length)
  }

  const prevSong = () => {
    setCurrentSong((prev) => (prev - 1 + playlist.length) % playlist.length)
  }

  const selectSong = (index: number) => {
    setCurrentSong(index)
    setPlaylistPlaying(true)
  }

  const getNextReason = () => {
    setCurrentReason((prev) => (prev + 1) % loveReasons.length)
  }

  const triggerFireworks = () => {
    setShowFireworks(true)
    setTimeout(() => setShowFireworks(false), 4000)
  }

  const triggerLoveRain = () => {
    setShowLoveRain(true)
    setTimeout(() => setShowLoveRain(false), 6000)
  }

  const toggleMagicTrail = () => {
    setShowMagicTrail(!showMagicTrail)
  }

  const nextLetter = () => {
    setCurrentLetter((prev) => (prev + 1) % loveLetters.length)
  }

  const prevLetter = () => {
    setCurrentLetter((prev) => (prev - 1 + loveLetters.length) % loveLetters.length)
  }

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current
    if (!audio || !duration) return

    const rect = e.currentTarget.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const newTime = (clickX / rect.width) * duration

    audio.currentTime = newTime
    setCurrentTime(newTime)
  }

  return (
    <div className="min-h-screen romantic-gradient relative overflow-hidden">
      <audio ref={audioRef} preload="metadata" />

      {floatingHearts.map((heart) => (
        <Heart
          key={heart.id}
          className="fixed text-primary/40 float-hearts pointer-events-none z-10 animate-bounce"
          style={{
            left: heart.x,
            top: heart.y,
            animationDelay: `${Math.random() * 2}s`,
            transform: `scale(${0.8 + Math.random() * 0.6})`,
          }}
          size={20}
        />
      ))}

      {sparkleParticles.map((sparkle) => (
        <Sparkles
          key={sparkle.id}
          className="fixed text-accent/60 pointer-events-none z-10 animate-ping"
          style={{
            left: sparkle.x,
            top: sparkle.y,
            animationDelay: `${sparkle.delay}s`,
          }}
          size={16}
        />
      ))}

      {pulsingHearts.map((heart) => (
        <Heart
          key={heart.id}
          className="fixed text-secondary/30 pointer-events-none z-10 animate-pulse"
          style={{
            left: heart.x,
            top: heart.y,
            animationDuration: "2s",
          }}
          size={heart.size}
        />
      ))}

      {showMagicTrail && (
        <div
          className="fixed pointer-events-none z-30 w-8 h-8 rounded-full bg-gradient-to-r from-pink-400 to-purple-500 opacity-70 animate-ping"
          style={{
            left: mousePosition.x - 16,
            top: mousePosition.y - 16,
          }}
        />
      )}

      {showFireworks && (
        <div className="fixed inset-0 pointer-events-none z-20">
          {[...Array(30)].map((_, i) => (
            <Sparkles
              key={i}
              className="absolute text-accent sparkle animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                color: ["#ff69b4", "#ffd700", "#ff1493", "#da70d6"][Math.floor(Math.random() * 4)],
              }}
              size={24}
            />
          ))}
        </div>
      )}

      {showLoveRain && (
        <div className="fixed inset-0 pointer-events-none z-20">
          {[...Array(50)].map((_, i) => (
            <Heart
              key={i}
              className="absolute text-primary animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: "-50px",
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: "3s",
                transform: `translateY(${window.innerHeight + 100}px)`,
              }}
              size={16}
            />
          ))}
        </div>
      )}

      <section className="min-h-screen flex flex-col items-center justify-center text-center px-4 relative">
        <div className="absolute top-6 right-6">
          <Button
            onClick={toggleMusic}
            variant="outline"
            size="icon"
            className="pulse-glow bg-card/80 backdrop-blur-sm animate-pulse"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </Button>
        </div>

        <h1 className="text-6xl md:text-8xl font-pacifico text-primary mb-8 text-balance animate-pulse hover:scale-105 transition-transform duration-500">
          {coupleNames}
        </h1>

        <div className="max-w-4xl mx-auto mb-12">
          <p className="text-2xl md:text-3xl font-dancing-script text-foreground/80 text-pretty leading-relaxed animate-fade-in">
            {mainLovePhrase}
          </p>
        </div>

        <div className="flex gap-4 mb-8">
          <Heart className="text-primary animate-pulse hover:scale-125 transition-transform cursor-pointer" size={32} />
          <Heart
            className="text-secondary animate-pulse hover:scale-125 transition-transform cursor-pointer"
            size={28}
            style={{ animationDelay: "0.5s" }}
          />
          <Heart
            className="text-accent animate-pulse hover:scale-125 transition-transform cursor-pointer"
            size={32}
            style={{ animationDelay: "1s" }}
          />
        </div>

        <Button
          onClick={() => document.getElementById("timeline")?.scrollIntoView({ behavior: "smooth" })}
          className="!bg-gradient-to-r !from-pink-600 !to-rose-700 !text-white font-semibold px-8 py-3 text-lg hover:scale-110 transition-transform duration-300 animate-bounce shadow-lg border-0"
          style={{
            background: "linear-gradient(to right, rgb(219, 39, 119), rgb(190, 18, 60))",
            color: "white",
          }}
        >
          Nuestra Historia De Amor❤️
        </Button>

        <div className="mt-12">
          <Card className="bg-background/90 backdrop-blur-sm border-primary/20 max-w-md mx-auto">
            <CardContent className="p-6 text-center">
              <Calendar className="mx-auto text-primary mb-4 animate-pulse" size={32} />
              <h3 className="text-2xl font-dancing-script text-primary font-bold mb-2">Días Juntos</h3>
              <div
                className="text-4xl font-pacifico mb-2 animate-bounce"
                style={{
                  color: "rgb(31, 41, 55) !important",
                  textShadow: "none !important",
                }}
              >
                {daysTogether}
              </div>
              <p className="text-sm text-muted-foreground">días desde el 25 de junio de 2025</p>
              <p className="text-xs text-muted-foreground mt-2 font-dancing-script">
                Cada día es más especial contigo, Mi amor  ❤️
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="timeline" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-pacifico text-primary text-center mb-16">
            Un Poco De Nuestra Historia de Amor
          </h2>

          <div className="space-y-8">
            {timeline.map((item, index) => (
              <Card
                key={index}
                className="bg-card/80 backdrop-blur-sm border-primary/20 hover:shadow-lg transition-all duration-300"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <Calendar className="text-primary" size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground font-semibold">{item.date}</p>
                      <h3 className="text-xl font-dancing-script text-primary font-bold mb-2">{item.event}</h3>
                      <p className="text-foreground/80">{item.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-card/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-pacifico text-primary mb-16">Algunas de las razones por las que te amo mi Amor❤️</h2>

          <Card className="bg-background/80 backdrop-blur-sm border-primary/20 max-w-2xl mx-auto">
            <CardContent className="p-8">
              <p className="text-xl font-dancing-script text-foreground mb-8 min-h-[3rem] text-pretty">
                {loveReasons[currentReason]}
              </p>
              <Button onClick={getNextReason} className="heart-gradient text-white font-semibold px-6 py-3">
                <Heart className="mr-2" size={20} />
                Siguiente razón
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-pacifico text-primary text-center mb-16">Cartas de Amor</h2>

          <Card className="bg-card/80 backdrop-blur-sm border-primary/20 max-w-3xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-2xl font-dancing-script text-primary mb-6">{loveLetters[currentLetter].title}</h3>
              <p className="text-lg text-foreground/80 mb-8 leading-relaxed text-pretty">
                {loveLetters[currentLetter].content}
              </p>
              <div className="flex justify-center gap-4">
                <Button onClick={prevLetter} variant="outline">
                  ← Anterior
                </Button>
                <Button onClick={nextLetter} className="heart-gradient text-white">
                  Siguiente →
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-20 px-4 bg-card/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-pacifico text-primary text-center mb-16">Galería de Nuestros Recuerdos</h2>

          {/* 📸 AQUÍ PUEDES AGREGAR TUS FOTOS 📸 */}
          {/* Para agregar fotos reales, sube tus imágenes a public/images/ y cambia las URLs */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <Card
                key={i}
                className="bg-background/80 backdrop-blur-sm border-primary/20 hover:scale-105 transition-transform duration-300 cursor-pointer"
              >
                <CardContent className="p-4">
                  <div className="aspect-square bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center">
                    {/* 📸 REEMPLAZA ESTE ÍCONO CON TUS FOTOS REALES */}
                    {/* Ejemplo: <img src="/images/foto1.jpg" alt="Recuerdo 1" className="w-full h-full object-cover rounded-lg" /> */}
                    <img src={[
                              "WhatsApp Image 2025-09-13 at 16.46.55 (1).jpeg",
                              "WhatsApp Image 2025-09-13 at 16.46.55 (2).jpeg",
                              "WhatsApp Image 2025-09-13 at 16.46.55 (3).jpeg",
                              "WhatsApp Image 2025-09-13 at 16.46.55.jpeg",
                              "WhatsApp Image 2025-09-13 at 16.46.56 (1).jpeg",
                              "WhatsApp Image 2025-09-13 at 16.46.56 (2).jpeg",
                              "WhatsApp Image 2025-09-13 at 16.46.56 (3).jpeg",
                              "WhatsApp Image 2025-09-13 at 16.46.56.jpeg"
              ][i]}
                              
                              
                              
                              alt={`Recuerdo ${i + 1}`} className="w-full h-full object-cover rounded-lg" /> 
                  </div>
                  <p className="text-sm font-dancing-script text-center mt-2 text-foreground/80">Recuerdo {i + 1}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-pacifico text-primary text-center mb-16">Nuestras Promesas Para Nuestro Futuro</h2>

          <div className="grid md:grid-cols-2 gap-6">
            {promises.map((promise, index) => (
              <Card
                key={index}
                className="bg-card/80 backdrop-blur-sm border-primary/20 hover:shadow-lg transition-all duration-300"
              >
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-4">{promise.icon}</div>
                  <h3 className="text-xl font-dancing-script text-primary font-bold mb-2">{promise.text}</h3>
                  <p className="text-foreground/80">{promise.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-card/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-pacifico text-primary text-center mb-16">
            <Music className="inline-block mr-4 animate-bounce" size={48} />
            Nuestra Playlist Amor
          </h2>

          <div className="max-w-2xl mx-auto">
            {/* Current Song Display */}
            <Card className="bg-background/90 backdrop-blur-sm border-primary/20 mb-8">
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                    <Music className="text-white" size={32} />
                  </div>
                  <h3 className="text-xl font-dancing-script text-primary font-bold mb-2">
                    {playlist[currentSong].title}
                  </h3>
                  <p className="text-muted-foreground mb-1">{playlist[currentSong].artist}</p>
                  <p className="text-sm text-muted-foreground">{playlist[currentSong].description}</p>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-muted/30 rounded-full h-2 mb-2 cursor-pointer" onClick={handleProgressClick}>
                  <div
                    className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-300"
                    style={{ width: duration ? `${(currentTime / duration) * 100}%` : "0%" }}
                  />
                </div>

                {/* Time Display */}
                <div className="flex justify-between text-xs text-muted-foreground mb-6">
                  <span>{formatTime(currentTime)}</span>
                  <span>{duration ? formatTime(duration) : playlist[currentSong].duration}</span>
                </div>

                {/* Controls */}
                <div className="flex items-center justify-center gap-4">
                  <Button
                    onClick={prevSong}
                    variant="outline"
                    size="icon"
                    className="rounded-full hover:scale-110 transition-transform bg-transparent"
                  >
                    <SkipBack size={20} />
                  </Button>

                  <Button
                    onClick={togglePlaylist}
                    size="icon"
                    className="w-14 h-14 rounded-full heart-gradient text-white hover:scale-110 transition-transform animate-pulse"
                  >
                    {playlistPlaying ? <Pause size={28} /> : <Play size={28} />}
                  </Button>

                  <Button
                    onClick={nextSong}
                    variant="outline"
                    size="icon"
                    className="rounded-full hover:scale-110 transition-transform bg-transparent"
                  >
                    <SkipForward size={20} />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Playlist */}
            <Card className="bg-background/90 backdrop-blur-sm border-primary/20">
              <CardContent className="p-6">
                <h3 className="text-xl font-dancing-script text-primary font-bold mb-6 text-center">
                  Lista de Reproducción
                </h3>

                <div className="space-y-3">
                  {playlist.map((song, index) => (
                    <div
                      key={index}
                      onClick={() => selectSong(index)}
                      className={`p-4 rounded-lg cursor-pointer transition-all duration-300 hover:scale-105 ${
                        currentSong === index
                          ? "bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30"
                          : "bg-muted/20 hover:bg-muted/40"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <p className="font-dancing-script text-primary font-semibold text-lg">{song.title}</p>
                          <p className="text-sm text-muted-foreground">{song.artist}</p>
                          <p className="text-xs text-muted-foreground mt-1">{song.description}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">{song.duration}</p>
                          {currentSong === index && playlistPlaying && (
                            <div className="flex gap-1 mt-1 justify-end">
                              <div className="w-1 h-3 bg-primary animate-pulse" />
                              <div className="w-1 h-3 bg-primary animate-pulse" style={{ animationDelay: "0.2s" }} />
                              <div className="w-1 h-3 bg-primary animate-pulse" style={{ animationDelay: "0.4s" }} />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-pacifico text-primary mb-16 animate-pulse">Momentos Mágicos</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 justify-center items-center mb-8">
            <Button
              onClick={triggerFireworks}
              className="!bg-gradient-to-r !from-pink-600 !to-rose-700 !text-white font-semibold px-6 py-3 hover:scale-110 transition-transform duration-300 !border-0"
              style={{
                background: "linear-gradient(to right, rgb(219, 39, 119), rgb(190, 18, 60)) !important",
                color: "white !important",
              }}
            >
              <Sparkles className="mr-2" size={20} />
              ¡Fuegos Artificiales!
            </Button>

            <Button
              onClick={triggerLoveRain}
              className="!bg-gradient-to-r !from-pink-500 !to-purple-600 !text-white font-semibold px-6 py-3 hover:scale-110 transition-transform duration-300 !border-0"
              style={{
                background: "linear-gradient(to right, rgb(236, 72, 153), rgb(147, 51, 234)) !important",
                color: "white !important",
              }}
            >
              <Heart className="mr-2" size={20} />
              Lluvia de Amor
            </Button>

            <Button
              onClick={toggleMagicTrail}
              className="!bg-gradient-to-r !from-yellow-500 !to-orange-600 !text-white font-semibold px-6 py-3 hover:scale-110 transition-all duration-300 !border-0"
              style={{
                background: "linear-gradient(to right, rgb(234, 179, 8), rgb(234, 88, 12)) !important",
                color: "white !important",
              }}
            >
              <Star className="mr-2" size={20} />
              {showMagicTrail ? "Desactivar" : "Activar"} Magia
            </Button>

            <Button
              onClick={() => setShowQuiz(!showQuiz)}
              variant="outline"
              className="!border-primary !text-primary hover:!bg-primary hover:!text-white hover:scale-110 transition-all duration-300 !bg-white"
              style={{
                borderColor: "rgb(219, 39, 119)",
                color: "rgb(219, 39, 119)",
                backgroundColor: "white",
              }}
            >
              <MessageCircle className="mr-2" size={20} />
              Quiz de Pareja
            </Button>
          </div>

          <Button
            onClick={() => setShowSecret(!showSecret)}
            className="!bg-gradient-to-r !from-red-500 !to-pink-600 !text-white font-semibold px-8 py-4 text-lg hover:scale-110 transition-transform duration-300 animate-pulse !border-0"
            style={{
              background: "linear-gradient(to right, rgb(239, 68, 68), rgb(236, 72, 153)) !important",
              color: "white !important",
            }}
          >
            <Gift className="mr-2" size={24} />
            Mensaje Secreto para Abigail
          </Button>

          {showSecret && (
            <Card className="mt-8 bg-background/90 backdrop-blur-sm border-accent/50 max-w-2xl mx-auto animate-fade-in hover:scale-105 transition-transform duration-500">
              <CardContent className="p-8">
                <Star className="mx-auto text-accent mb-4 animate-spin" size={32} />
                <h3 className="text-2xl font-dancing-script text-accent mb-4">Mensaje Secreto Desbloqueado ✨</h3>
                <p className="text-lg text-foreground/80 text-pretty">
                  Abigail, mi amor, eres la razón por la que creo en los cuentos de hadas. Contigo, cada día es mágico y
                  cada momento es un tesoro que guardo en mi corazón para siempre. Te amo más de lo que las palabras
                  pueden expresar. - de Mauricio ❤️
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      <footer className="py-12 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center gap-2 mb-4">
            <Heart
              className="text-primary animate-pulse hover:scale-125 transition-transform cursor-pointer"
              size={24}
            />
            <Heart
              className="text-secondary animate-pulse hover:scale-125 transition-transform cursor-pointer"
              size={20}
              style={{ animationDelay: "0.3s" }}
            />
            <Heart
              className="text-accent animate-pulse hover:scale-125 transition-transform cursor-pointer"
              size={24}
              style={{ animationDelay: "0.6s" }}
            />
          </div>
          <p className="text-lg font-dancing-script text-foreground/80 animate-fade-in">
            Hecho con amor infinito para Abigail ❤️
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            {new Date().getFullYear()} - Mauricio & Abigail - 
          </p>
        </div>
      </footer>
    </div>
  )
}
