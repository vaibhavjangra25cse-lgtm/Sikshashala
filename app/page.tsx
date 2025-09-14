"use client"

import type React from "react"
import { DinoGame } from "@/components/dino-game"
import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AIChatbot } from "@/components/ai-chatbot"
import {
  BookOpen,
  Users,
  Trophy,
  Star,
  ArrowLeft,
  Calculator,
  Globe,
  Beaker,
  TrendingUp,
  TrendingDown,
  ExternalLink,
} from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"

type User = {
  universityId: string
  studentId: string
  name?: string
  age?: number
  parentName?: string
  parentPhone?: string
}

type Subject = {
  id: string
  name: string
  icon: React.ComponentType<{ className?: string }>
  color: string
  description: string
}

type TopicAnalysis = {
  topic: string
  questionsAsked: number
  correctAnswers: number
  accuracy: number
  difficulty: "easy" | "medium" | "hard"
  isStrong: boolean
  studyLink?: string
}

const subjects: Subject[] = [
  {
    id: "english",
    name: "English",
    icon: Globe,
    color: "from-blue-500 to-blue-600",
    description: "Language and Literature",
  },
  {
    id: "maths",
    name: "Mathematics",
    icon: Calculator,
    color: "from-purple-500 to-purple-600",
    description: "Numbers and Problem Solving",
  },
  {
    id: "science",
    name: "Science",
    icon: Beaker,
    color: "from-green-500 to-green-600",
    description: "Explore the Natural World",
  },
]

// Study improvement links for different topics
const studyLinks: Record<string, Record<string, string>> = {
  english: {
    Grammar: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    Vocabulary: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    "Reading Comprehension": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    "Writing Skills": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  },
  maths: {
    "Basic Operations": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    Multiplication: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    Division: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    Percentages: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  },
  science: {
    "Plants and Animals": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    "Solar System": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    "Chemistry Basics": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    "Life Science": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  },
}

// Dummy leaderboard data
const leaderboardData: Record<string, Array<{ rank: number; name: string; score: number }>> = {
  english: [
    { rank: 1, name: "Aarav Sharma", score: 98 },
    { rank: 2, name: "Priya Singh", score: 96 },
    { rank: 3, name: "Vivaan Patel", score: 95 },
    { rank: 4, name: "Isha Gupta", score: 94 },
    { rank: 5, name: "Aditya Verma", score: 93 },
    { rank: 6, name: "Diya Mehra", score: 92 },
    { rank: 7, name: "Kabir Joshi", score: 91 },
    { rank: 8, name: "Riya Desai", score: 90 },
    { rank: 9, name: "Aryan Kumar", score: 89 },
    { rank: 10, name: "Sneha Reddy", score: 88 },
    { rank: 11, name: "Krishna Yadav", score: 87 },
    { rank: 12, name: "Meera Nair", score: 86 },
    { rank: 13, name: "Rahul Choudhary", score: 85 },
    { rank: 14, name: "Ananya Jain", score: 84 },
    { rank: 15, name: "Samar Bhat", score: 83 },
    { rank: 16, name: "Tanya Sethi", score: 82 },
    { rank: 17, name: "Devansh Malhotra", score: 81 },
    { rank: 18, name: "Pooja Agarwal", score: 80 },
    { rank: 19, name: "Yash Raj", score: 79 },
    { rank: 20, name: "Neha Kaur", score: 78 },
  ],
  maths: [
    { rank: 1, name: "Aarav Sharma", score: 99 },
    { rank: 2, name: "Priya Singh", score: 97 },
    { rank: 3, name: "Vivaan Patel", score: 96 },
    { rank: 4, name: "Isha Gupta", score: 95 },
    { rank: 5, name: "Aditya Verma", score: 94 },
    { rank: 6, name: "Diya Mehra", score: 93 },
    { rank: 7, name: "Kabir Joshi", score: 92 },
    { rank: 8, name: "Riya Desai", score: 91 },
    { rank: 9, name: "Aryan Kumar", score: 90 },
    { rank: 10, name: "Sneha Reddy", score: 89 },
    { rank: 11, name: "Krishna Yadav", score: 88 },
    { rank: 12, name: "Meera Nair", score: 87 },
    { rank: 13, name: "Rahul Choudhary", score: 86 },
    { rank: 14, name: "Ananya Jain", score: 85 },
    { rank: 15, name: "Samar Bhat", score: 84 },
    { rank: 16, name: "Tanya Sethi", score: 83 },
    { rank: 17, name: "Devansh Malhotra", score: 82 },
    { rank: 18, name: "Pooja Agarwal", score: 81 },
    { rank: 19, name: "Yash Raj", score: 80 },
    { rank: 20, name: "Neha Kaur", score: 79 },
  ],
  science: [
    { rank: 1, name: "Aarav Sharma", score: 97 },
    { rank: 2, name: "Priya Singh", score: 95 },
    { rank: 3, name: "Vivaan Patel", score: 94 },
    { rank: 4, name: "Isha Gupta", score: 93 },
    { rank: 5, name: "Aditya Verma", score: 92 },
    { rank: 6, name: "Diya Mehra", score: 91 },
    { rank: 7, name: "Kabir Joshi", score: 90 },
    { rank: 8, name: "Riya Desai", score: 89 },
    { rank: 9, name: "Aryan Kumar", score: 88 },
    { rank: 10, name: "Sneha Reddy", score: 87 },
    { rank: 11, name: "Krishna Yadav", score: 86 },
    { rank: 12, name: "Meera Nair", score: 85 },
    { rank: 13, name: "Rahul Choudhary", score: 84 },
    { rank: 14, name: "Ananya Jain", score: 83 },
    { rank: 15, name: "Samar Bhat", score: 82 },
    { rank: 16, name: "Tanya Sethi", score: 81 },
    { rank: 17, name: "Devansh Malhotra", score: 80 },
    { rank: 18, name: "Pooja Agarwal", score: 79 },
    { rank: 19, name: "Yash Raj", score: 78 },
    { rank: 20, name: "Neha Kaur", score: 77 },
  ],
}

// Leaderboard component
function SubjectLeaderboard({ subjectId }: { subjectId: string }) {
  const data = leaderboardData[subjectId] || []
  return (
    <Card className="p-6 bg-white/80 backdrop-blur-sm mb-8">
      <h3 className="text-xl font-bold text-foreground mb-4">Leaderboard</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="bg-primary/10">
              <th className="py-2 px-4 text-left">Rank</th>
              <th className="py-2 px-4 text-left">Name</th>
              <th className="py-2 px-4 text-left">Score</th>
            </tr>
          </thead>
          <tbody>
            {data.map((student) => (
              <tr key={student.rank} className="border-b border-border">
                <td className="py-2 px-4 font-bold">{student.rank}</td>
                <td className="py-2 px-4">{student.name}</td>
                <td className="py-2 px-4">{student.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}

export default function HomePage() {
  const [showSplash, setShowSplash] = useState(true)
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  if (showSplash) {
    return <SplashScreen />
  }

  if (!user) {
    return <LoginPage onLogin={setUser} />
  }

  return <GameInterface user={user} onLogout={() => setUser(null)} />
}

function SplashScreen() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-red-100 flex items-center justify-center overflow-hidden">
      <div className="text-center space-y-8">
        {/* Logo and Title */}
        <div className="animate-bounce-in">
          <div className="relative">
            <div className="w-32 h-32 mx-auto mb-6 bg-primary rounded-full flex items-center justify-center animate-pulse-glow">
              <BookOpen className="w-16 h-16 text-primary-foreground" />
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent rounded-full animate-float">
              <Star className="w-4 h-4 text-accent-foreground m-2" />
            </div>
          </div>

          <h1 className="text-6xl font-bold text-primary mb-4 animate-float">शिक्षशाला</h1>
          <h2 className="text-4xl font-bold text-foreground mb-2">SHIKSHASHALA</h2>
          <p className="text-xl text-muted-foreground font-medium">A Way to Fun and Learn</p>
        </div>

        {/* Animated Elements */}
        <div className="flex justify-center space-x-8 mt-12">
          <div className="animate-float" style={{ animationDelay: "0.5s" }}>
            <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center">
              <Users className="w-8 h-8 text-secondary-foreground" />
            </div>
          </div>
          <div className="animate-float" style={{ animationDelay: "1s" }}>
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center">
              <Trophy className="w-8 h-8 text-accent-foreground" />
            </div>
          </div>
        </div>

        {/* Loading indicator */}
        <div className="mt-12">
          <div className="w-64 h-2 bg-muted rounded-full mx-auto overflow-hidden">
            <div className="h-full bg-primary rounded-full animate-pulse" style={{ width: "100%" }}></div>
          </div>
          <p className="text-sm text-muted-foreground mt-2">Loading your learning adventure...</p>
        </div>
      </div>
    </div>
  )
}

function LoginPage({ onLogin }: { onLogin: (user: User) => void }) {
  const [language, setLanguage] = useState<"english" | "hindi">("english")
  const [showRegistration, setShowRegistration] = useState(false)
  const [universityId, setUniversityId] = useState("")
  const [studentId, setStudentId] = useState("")
  const [error, setError] = useState("")

  const VALID_UNIVERSITY_ID = "1234"
  const VALID_STUDENT_ID = "250653"

  const text = {
    english: {
      title: "Welcome to Shikshashala",
      subtitle: "Login to start your learning journey",
      universityId: "University ID",
      studentId: "Student ID",
      login: "Login",
      newStudent: "New Student? Register Here",
      language: "हिंदी",
      registration: "Student Registration",
      error: "Invalid University ID or Student ID.",
    },
    hindi: {
      title: "शिक्षशाला में आपका स्वागत है",
      subtitle: "अपनी शिक्षा यात्रा शुरू करने के लिए लॉगिन करें",
      universityId: "विश्वविद्यालय आईडी",
      studentId: "छात्र आईडी",
      login: "लॉगिन",
      newStudent: "नए छात्र? यहाँ पंजीकरण करें",
      language: "English",
      registration: "छात्र पंजीकरण",
      error: "विश्वविद्यालय आईडी या छात्र आईडी अमान्य है।",
    },
  }

  const currentText = text[language]

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (universityId === VALID_UNIVERSITY_ID && studentId === VALID_STUDENT_ID) {
      setError("")
      onLogin({ universityId, studentId })
    } else {
      setError(currentText.error)
    }
  }

  const handleRegistrationComplete = (userData: User) => {
    setShowRegistration(false)
    onLogin(userData)
  }

  if (showRegistration) {
    return (
      <RegistrationPage
        language={language}
        onBack={() => setShowRegistration(false)}
        onComplete={handleRegistrationComplete}
      />
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-red-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Language Toggle */}
        <div className="flex justify-end mb-6">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setLanguage(language === "english" ? "hindi" : "english")}
            className="text-sm"
          >
            {currentText.language}
          </Button>
        </div>

        <Card className="p-8 shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <div className="text-center mb-8">
            <div className="w-20 h-20 mx-auto mb-4 bg-primary rounded-full flex items-center justify-center">
              <BookOpen className="w-10 h-10 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-2">{currentText.title}</h1>
            <p className="text-muted-foreground">{currentText.subtitle}</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">{currentText.universityId}</label>
              <input
                type="text"
                value={universityId}
                onChange={(e) => setUniversityId(e.target.value)}
                className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent bg-input"
                placeholder="Enter your university ID"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">{currentText.studentId}</label>
              <input
                type="text"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent bg-input"
                placeholder="Enter your student ID"
                required
              />
            </div>

            {error && (
              <div className="text-red-600 text-sm text-center">{error}</div>
            )}

            <Button
              type="submit"
              className="w-full py-3 text-lg font-semibold"
              disabled={
                universityId !== VALID_UNIVERSITY_ID ||
                studentId !== VALID_STUDENT_ID
              }
            >
              {currentText.login}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => setShowRegistration(true)}
              className="text-sm text-primary hover:text-primary/80 underline font-medium"
            >
              {currentText.newStudent}
            </button>
          </div>
        </Card>
      </div>
    </div>
  )
}

function RegistrationPage({
  language,
  onBack,
  onComplete,
}: {
  language: "english" | "hindi"
  onBack: () => void
  onComplete: (user: User) => void
}) {
  const [formData, setFormData] = useState({
    universityId: "",
    studentId: "",
    name: "",
    age: "",
    parentName: "",
    parentPhone: "",
  })

  const text = {
    english: {
      title: "Student Registration",
      universityId: "University ID",
      studentId: "Student ID",
      name: "Full Name",
      age: "Age",
      parentName: "Parent/Guardian Name",
      parentPhone: "Parent/Guardian Phone",
      register: "Register",
      back: "Back to Login",
    },
    hindi: {
      title: "छात्र पंजीकरण",
      universityId: "विश्वविद्यालय आईडी",
      studentId: "छात्र आईडी",
      name: "पूरा नाम",
      age: "उम्र",
      parentName: "माता-पिता/अभिभावक का नाम",
      parentPhone: "माता-पिता/अभिभावक का फोन",
      register: "पंजीकरण करें",
      back: "लॉगिन पर वापस जाएं",
    },
  }

  const currentText = text[language]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const userData: User = {
      universityId: formData.universityId,
      studentId: formData.studentId,
      name: formData.name,
      age: Number.parseInt(formData.age),
      parentName: formData.parentName,
      parentPhone: formData.parentPhone,
    }
    onComplete(userData)
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-red-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="p-8 shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <div className="text-center mb-8">
            <div className="w-20 h-20 mx-auto mb-4 bg-primary rounded-full flex items-center justify-center">
              <Users className="w-10 h-10 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-2">{currentText.title}</h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">{currentText.universityId}</label>
              <input
                type="text"
                value={formData.universityId}
                onChange={(e) => handleChange("universityId", e.target.value)}
                className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent bg-input"
                placeholder="Enter university ID"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">{currentText.studentId}</label>
              <input
                type="text"
                value={formData.studentId}
                onChange={(e) => handleChange("studentId", e.target.value)}
                className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent bg-input"
                placeholder="Enter student ID"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">{currentText.name}</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent bg-input"
                placeholder="Enter full name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">{currentText.age}</label>
              <input
                type="number"
                min="5"
                max="18"
                value={formData.age}
                onChange={(e) => handleChange("age", e.target.value)}
                className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent bg-input"
                placeholder="Enter age"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">{currentText.parentName}</label>
              <input
                type="text"
                value={formData.parentName}
                onChange={(e) => handleChange("parentName", e.target.value)}
                className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent bg-input"
                placeholder="Enter parent/guardian name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">{currentText.parentPhone}</label>
              <input
                type="tel"
                value={formData.parentPhone}
                onChange={(e) => handleChange("parentPhone", e.target.value)}
                className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent bg-input"
                placeholder="Enter phone number"
                required
              />
            </div>

            <Button type="submit" className="w-full py-3 text-lg font-semibold">
              {currentText.register}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={onBack}
              className="text-sm text-primary hover:text-primary/80 underline font-medium flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              {currentText.back}
            </button>
          </div>
        </Card>
      </div>
    </div>
  )
}

function GameInterface({ user, onLogout }: { user: User; onLogout: () => void }) {
  const [selectedClass, setSelectedClass] = useState<number | null>(null)
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null)
  const [showStreak, setShowStreak] = useState(false)
  const [dailyStreak, setDailyStreak] = useState(5) // Dummy streak value

  if (selectedSubject && selectedClass) {
    return (
      <>
        <DinoGameComponent
          user={user}
          classNum={selectedClass}
          subject={selectedSubject}
          onBack={() => setSelectedSubject(null)}
          onLogout={onLogout}
        />
        <AIChatbot currentSubject={selectedSubject.name} currentClass={selectedClass} />
      </>
    )
  }

  if (selectedClass) {
    return (
      <>
        <SubjectSelection
          user={user}
          classNum={selectedClass}
          onBack={() => setSelectedClass(null)}
          onSubjectSelect={setSelectedSubject}
          onLogout={onLogout}
        />
        <AIChatbot currentClass={selectedClass} />
      </>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-red-100">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-border p-4 shadow-lg">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-lg border-2 border-primary">
              <BookOpen className="w-8 h-8 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-primary mb-1 tracking-wide drop-shadow">Shikshashala 🎓</h1>
              <p className="text-base text-muted-foreground font-medium">Welcome, <span className="font-bold text-secondary">{user.name || user.studentId}</span>! 👋</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {/* Daily Streak Button */}
            <Button
              variant="outline"
              onClick={() => setShowStreak(true)}
              className="flex items-center gap-2 border-2 border-yellow-400 bg-yellow-50 hover:bg-yellow-100 shadow"
              style={{ boxShadow: "0 2px 8px rgba(255, 193, 7, 0.15)" }}
            >
              <Star className="w-6 h-6 text-yellow-500 animate-spin-slow" />
              <span className="font-semibold text-yellow-700">Daily Streak: <span className="text-orange-600">{dailyStreak}🔥</span></span>
            </Button>
            <Button variant="outline" onClick={onLogout} className="border-2 border-primary">
              Logout
            </Button>
          </div>
        </div>
      </div>

      {/* Daily Streak Popup */}
      {showStreak && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-gradient-to-br from-yellow-50 via-white to-orange-100 rounded-2xl shadow-2xl p-8 max-w-xs w-full text-center relative border-4 border-yellow-300">
            <button
              className="absolute top-2 right-2 text-muted-foreground hover:text-primary text-xl font-bold"
              onClick={() => setShowStreak(false)}
              aria-label="Close"
            >
              ✖
            </button>
            <div className="mb-4">
              <Star className="w-16 h-16 mx-auto text-yellow-500 animate-bounce" />
            </div>
            <h2 className="text-3xl font-extrabold mb-2 text-yellow-700 drop-shadow">Daily Streak</h2>
            <p className="text-2xl font-bold text-orange-600 mb-4">{dailyStreak} Days 🔥</p>
            <div className="flex justify-center gap-2 mb-4">
              {Array.from({ length: dailyStreak }).map((_, i) => (
                <span key={i} className="text-xl animate-pulse text-yellow-500">🔥</span>
              ))}
            </div>
            <p className="text-base text-muted-foreground mb-2">
              Keep learning every day to increase your streak and earn rewards!
            </p>
            <Button onClick={() => setShowStreak(false)} className="mt-4 w-full bg-yellow-400 hover:bg-yellow-500 text-white font-bold shadow">
              Close
            </Button>
          </div>
        </div>
      )}

      {/* Class Selection */}
      <div className="max-w-6xl mx-auto p-6">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-extrabold text-primary mb-4 drop-shadow">Choose Your Class 📚</h2>
          <p className="text-2xl text-muted-foreground font-medium">Select your grade to start learning 🚀</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {Array.from({ length: 10 }, (_, i) => i + 1).map((classNum) => {
            const classEmojis = ["🚀", "⭐", "🎯", "🏆", "💎", "🌟", "🎪", "🎨", "🎭", "👑"]
            return (
              <Card
                key={classNum}
                onClick={() => setSelectedClass(classNum)}
                className="p-8 hover:shadow-2xl transition-all duration-300 cursor-pointer group hover:scale-105 bg-white/90 backdrop-blur-sm border-2 hover:border-primary rounded-xl"
                style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.07)" }}
              >
                <div className="text-center">
                  <div className="text-4xl mb-2 animate-bounce">{classEmojis[classNum - 1]}</div>
                  <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center group-hover:animate-pulse shadow-lg border-2 border-primary">
                    <span className="text-3xl font-extrabold text-primary-foreground">{classNum}</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Class {classNum} 🎓</h3>
                  <p className="text-base text-muted-foreground font-medium">Grade {classNum} ✨</p>
                </div>
              </Card>
            )
          })}
        </div>
      </div>

      <AIChatbot />
    </div>
  )
}

function SubjectSelection({
  user,
  classNum,
  onBack,
  onSubjectSelect,
  onLogout,
}: {
  user: User
  classNum: number
  onBack: () => void
  onSubjectSelect: (subject: Subject) => void
  onLogout: () => void
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-red-100">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-border p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Class {classNum} 🎯</h1>
              <p className="text-sm text-muted-foreground">Choose a subject to play 🎮</p>
            </div>
          </div>
          <Button variant="outline" onClick={onLogout}>
            Logout
          </Button>
        </div>
      </div>

      {/* Subject Selection */}
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Choose Your Subject 📖</h2>
          <p className="text-xl text-muted-foreground">Pick a subject and start your learning adventure! ✨</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {subjects.map((subject) => {
            const IconComponent = subject.icon
            return (
              <Card
                key={subject.id}
                onClick={() => onSubjectSelect(subject)}
                className="p-8 hover:shadow-xl transition-all duration-300 cursor-pointer group hover:scale-105 bg-white/80 backdrop-blur-sm border-2 hover:border-primary"
              >
                <div className="text-center">
                  <div
                    className={`w-24 h-24 mx-auto mb-6 bg-gradient-to-br ${subject.color} rounded-full flex items-center justify-center group-hover:animate-pulse shadow-lg`}
                  >
                    <IconComponent className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">{subject.name}</h3>
                  <p className="text-muted-foreground mb-6">{subject.description}</p>
                  <Button className="w-full group-hover:bg-primary group-hover:text-primary-foreground">
                    Start Playing
                  </Button>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function DinoGameWrapper({
  user,
  classNum,
  subject,
  onBack,
  onLogout,
}: {
  user: User
  classNum: number
  subject: Subject
  onBack: () => void
  onLogout: () => void
}) {
  const [gameCompleted, setGameCompleted] = useState(false)
  const [gameStats, setGameStats] = useState<any>(null)
  const [obstacleSpeed, setObstacleSpeed] = useState(1) // Default speed

  const handleGameComplete = (stats: any) => {
    setGameStats(stats)
    setGameCompleted(true)
  }

  if (gameCompleted) {
    return (
      <PerformanceReport
        user={user}
        classNum={classNum}
        subject={subject}
        stats={gameStats}
        onPlayAgain={() => {
          setGameCompleted(false)
          setGameStats(null)
        }}
        onBack={onBack}
        onLogout={onLogout}
      />
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-red-100">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-border p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
              <subject.icon className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">
                Class {classNum} - {subject.name}
              </h1>
              <p className="text-sm text-muted-foreground">Learning through play!</p>
            </div>
          </div>
          <Button variant="outline" onClick={onLogout}>
            Logout
          </Button>
        </div>
      </div>

      {/* Leaderboard for the subject */}
      <div className="max-w-4xl mx-auto p-6">
        <SubjectLeaderboard subjectId={subject.id} />
      </div>

      {/* Obstacle Speed Slider */}
      <div className="max-w-4xl mx-auto p-6">
        <Card className="p-6 mb-6 bg-white/80 backdrop-blur-sm">
          <h3 className="text-lg font-bold mb-2">Obstacle Speed</h3>
          <div className="flex items-center gap-4">
            <Slider
              min={1}
              max={5}
              step={0.1}
              value={[obstacleSpeed]}
              onValueChange={([value]) => setObstacleSpeed(value)}
              className="flex-1"
            />
            <span className="font-semibold text-primary">{obstacleSpeed.toFixed(1)}x</span>
          </div>
          <p className="text-sm text-muted-foreground mt-2">
            Use the slider to increase or decrease the speed of obstacles in the game.
          </p>
        </Card>
      </div>

      <DinoGame
        subject={subject.id}
        classNum={classNum}
        onGameComplete={handleGameComplete}
        onBack={onBack}
        obstacleSpeed={obstacleSpeed} // Pass speed as prop
      />
    </div>
  )
}

function PerformanceReport({
  user,
  classNum,
  subject,
  stats,
  onPlayAgain,
  onBack,
  onLogout,
}: {
  user: User
  classNum: number
  subject: Subject
  stats: any
  onPlayAgain: () => void
  onBack: () => void
  onLogout: () => void
}) {
  const accuracy = stats.questionsAnswered > 0 ? (stats.correctAnswers / stats.questionsAnswered) * 100 : 0

  const generateTopicAnalysis = (): TopicAnalysis[] => {
    const topics = {
      english: ["Grammar", "Vocabulary", "Reading Comprehension", "Writing Skills"],
      maths: ["Basic Operations", "Multiplication", "Division", "Percentages"],
      science: ["Plants and Animals", "Solar System", "Chemistry Basics", "Life Science"],
    }

    const subjectTopics = topics[subject.id as keyof typeof topics] || topics.english

    return subjectTopics.map((topic, index) => {
      // Simulate topic performance based on overall stats
      const topicAccuracy = Math.max(20, accuracy + (Math.random() - 0.5) * 40)
      const questionsAsked = Math.floor(stats.questionsAnswered / subjectTopics.length) + (Math.random() > 0.5 ? 1 : 0)
      const correctAnswers = Math.floor((topicAccuracy / 100) * questionsAsked)

      return {
        topic,
        questionsAsked,
        correctAnswers,
        accuracy: topicAccuracy,
        difficulty: index < 2 ? "easy" : index < 3 ? "medium" : "hard",
        isStrong: topicAccuracy >= 70,
        studyLink: studyLinks[subject.id]?.[topic],
      }
    })
  }

  const topicAnalysis = generateTopicAnalysis()
  const strongTopics = topicAnalysis.filter((t) => t.isStrong)
  const weakTopics = topicAnalysis.filter((t) => !t.isStrong)

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-red-100">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-border p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
              <Trophy className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Performance Report 📊</h1>
              <p className="text-sm text-muted-foreground">
                Class {classNum} - {subject.name} 🎯
              </p>
            </div>
          </div>
          <Button variant="outline" onClick={onLogout}>
            Logout
          </Button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        <div className="text-center mb-8">
          <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
            <Trophy className="w-16 h-16 text-white" />
          </div>
          <h2 className="text-4xl font-bold text-foreground mb-4">Congratulations! 🎉</h2>
          <p className="text-xl text-muted-foreground">You completed the learning adventure! 🌟</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Game Statistics */}
          <Card className="p-6 bg-white/80 backdrop-blur-sm">
            <h3 className="text-xl font-bold text-foreground mb-4">Game Statistics</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Obstacles Cleared:</span>
                <span className="font-bold text-foreground">{stats.obstaclesCleared}/15</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Questions Answered:</span>
                <span className="font-bold text-foreground">{stats.questionsAnswered}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Correct Answers:</span>
                <span className="font-bold text-green-600">{stats.correctAnswers}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Wrong Answers:</span>
                <span className="font-bold text-red-600">{stats.wrongAnswers}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Accuracy:</span>
                <span className="font-bold text-blue-600">{accuracy.toFixed(1)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Best Streak:</span>
                <span className="font-bold text-purple-600">{stats.maxStreak}</span>
              </div>
            </div>
          </Card>

          {/* Performance Analysis */}
          <Card className="p-6 bg-white/80 backdrop-blur-sm">
            <h3 className="text-xl font-bold text-foreground mb-4">Performance Analysis</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Overall Performance</span>
                  <span className="text-sm font-medium">
                    {accuracy >= 80 ? "Excellent" : accuracy >= 60 ? "Good" : "Needs Improvement"}
                  </span>
                </div>
                <Progress value={accuracy} className="h-2" />
              </div>

              <div className="mt-6">
                <h4 className="font-semibold text-foreground mb-2">Recommendations:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {accuracy >= 80 ? (
                    <>
                      <li>• Excellent work! You have mastered this topic.</li>
                      <li>• Try the next difficulty level or different subject.</li>
                    </>
                  ) : accuracy >= 60 ? (
                    <>
                      <li>• Good progress! Keep practicing to improve.</li>
                      <li>• Review the topics you found challenging.</li>
                    </>
                  ) : (
                    <>
                      <li>• More practice needed in this subject.</li>
                      <li>• Consider reviewing basic concepts first.</li>
                      <li>• Don't worry, learning takes time!</li>
                    </>
                  )}
                </ul>
              </div>
            </div>
          </Card>

          {/* Topic-wise Analysis */}
          <Card className="p-6 bg-white/80 backdrop-blur-sm">
            <h3 className="text-xl font-bold text-foreground mb-4">Topic Analysis</h3>
            <div className="space-y-3">
              {topicAnalysis.map((topic, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {topic.isStrong ? (
                      <TrendingUp className="w-4 h-4 text-green-600" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-600" />
                    )}
                    <span className="text-sm font-medium text-foreground">{topic.topic}</span>
                  </div>
                  <span className={`text-sm font-bold ${topic.isStrong ? "text-green-600" : "text-red-600"}`}>
                    {topic.accuracy.toFixed(0)}%
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Strong and Weak Topics */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Strong Topics */}
          <Card className="p-6 bg-white/80 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-green-600" />
              <h3 className="text-xl font-bold text-foreground">Strong Topics</h3>
            </div>
            {strongTopics.length > 0 ? (
              <div className="space-y-3">
                {strongTopics.map((topic, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div>
                      <p className="font-medium text-foreground">{topic.topic}</p>
                      <p className="text-sm text-muted-foreground">
                        {topic.correctAnswers}/{topic.questionsAsked} correct
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-600">{topic.accuracy.toFixed(0)}%</p>
                      <p className="text-xs text-muted-foreground capitalize">{topic.difficulty}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">Keep practicing to identify your strong areas!</p>
            )}
          </Card>

          {/* Weak Topics */}
          <Card className="p-6 bg-white/80 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-4">
              <TrendingDown className="w-5 h-5 text-red-600" />
              <h3 className="text-xl font-bold text-foreground">Areas for Improvement</h3>
            </div>
            {weakTopics.length > 0 ? (
              <div className="space-y-3">
                {weakTopics.map((topic, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{topic.topic}</p>
                      <p className="text-sm text-muted-foreground">
                        {topic.correctAnswers}/{topic.questionsAsked} correct
                      </p>
                      {topic.studyLink && (
                        <a
                          href={topic.studyLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-primary hover:text-primary/80 mt-1"
                        >
                          <span>Study to improve</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-red-600">{topic.accuracy.toFixed(0)}%</p>
                      <p className="text-xs text-muted-foreground capitalize">{topic.difficulty}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">Great job! No weak areas identified.</p>
            )}
          </Card>
        </div>

        <div className="text-center space-y-4">
          <div className="flex flex-wrap justify-center gap-4">
            <Button onClick={onPlayAgain} size="lg" className="px-8">
              Play Again
            </Button>
            <Button variant="outline" onClick={onBack} size="lg" className="px-8 bg-transparent">
              Choose Different Subject
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

function DinoGameComponent({
  user,
  classNum,
  subject,
  onBack,
  onLogout,
}: {
  user: User
  classNum: number
  subject: Subject
  onBack: () => void
  onLogout: () => void
}) {
  return <DinoGameWrapper user={user} classNum={classNum} subject={subject} onBack={onBack} onLogout={onLogout} />
}
