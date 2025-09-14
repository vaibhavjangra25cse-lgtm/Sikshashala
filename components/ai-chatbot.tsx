"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { MessageCircle, X, Send, Bot, User } from "lucide-react"

type Message = {
  id: string
  text: string
  sender: "user" | "bot"
  timestamp: Date
}

type ChatbotProps = {
  currentSubject?: string
  currentClass?: number
}

export function AIChatbot({ currentSubject, currentClass }: ChatbotProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: `Hi! I'm your AI study buddy! 🤖 I'm here to help you with ${currentSubject || "your studies"}. Ask me anything about ${currentSubject || "any subject"}!`,
      sender: "bot",
      timestamp: new Date(),
    },
  ])
  const [inputText, setInputText] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const generateAIResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase()
    const subject = currentSubject?.toLowerCase() || "general"

    // Dummy Q&A
    if (message.includes("what is cpp")) {
      return "C++ (CPP) is a powerful programming language used for building software, games, and system applications. It supports object-oriented programming and is known for its speed and efficiency."
    }
    if (message.includes("what is java")) {
      return "Java is a popular programming language used for building web, mobile, and desktop applications. It is platform-independent, meaning code written in Java can run on any device that supports Java."
    }
    if (message.includes("how to sell a pen")) {
      return "To sell a pen, focus on its benefits: describe its smooth writing, comfortable grip, and stylish design. Ask the customer about their needs and show how the pen solves their problems. Create a story or scenario where the pen is useful!"
    }

    // Subject-specific responses
    if (subject === "english") {
      if (message.includes("grammar") || message.includes("sentence")) {
        return "Great question about grammar! 📝 Remember that every sentence needs a subject and a predicate. For example: 'The cat (subject) runs quickly (predicate).' Would you like me to explain more about sentence structure?"
      }
      if (message.includes("vocabulary") || message.includes("word")) {
        return "Building vocabulary is super important! 📚 Try reading books, keeping a word journal, and using new words in sentences. What specific words would you like to learn about?"
      }
      if (message.includes("reading")) {
        return "Reading comprehension gets better with practice! 👀 Try to summarize what you read in your own words, ask questions about the text, and look for the main idea. What are you reading right now?"
      }
      if (message.includes("writing")) {
        return "Writing is a wonderful skill! ✍️ Start with simple sentences, then build paragraphs. Remember: introduction, body, and conclusion. Practice writing about things you love!"
      }
      return `That's a great English question! 📖 In Class ${currentClass}, we focus on building strong language skills. English helps us communicate better and express our thoughts clearly. What specific part of English would you like help with?`
    }

    if (subject === "mathematics" || subject === "maths") {
      if (message.includes("multiplication") || message.includes("times")) {
        return "Multiplication is repeated addition! ✖️ For example, 4 × 3 means adding 4 three times: 4 + 4 + 4 = 12. Practice your times tables daily - they're super useful! Need help with any specific multiplication?"
      }
      if (message.includes("division") || message.includes("divide")) {
        return "Division is the opposite of multiplication! ➗ Think of it as sharing equally. If you have 12 cookies and 3 friends, each friend gets 12 ÷ 3 = 4 cookies. What division problem are you working on?"
      }
      if (message.includes("fraction")) {
        return "Fractions represent parts of a whole! 🍕 Think of a pizza: if you eat 2 slices out of 8, you ate 2/8 or 1/4 of the pizza. The top number (numerator) is what you have, the bottom (denominator) is the total. Need help with fraction problems?"
      }
      if (message.includes("addition") || message.includes("add")) {
        return "Addition is combining numbers! ➕ Start with smaller numbers and work your way up. Use your fingers, count objects, or draw pictures to help visualize. What addition problems are you working on?"
      }
      if (message.includes("subtraction") || message.includes("minus")) {
        return "Subtraction means taking away! ➖ If you have 10 apples and eat 3, you have 10 - 3 = 7 left. Practice with real objects to make it easier to understand!"
      }
      return `Excellent math question! 🔢 Mathematics in Class ${currentClass} is all about building problem-solving skills. Math is everywhere - in cooking, shopping, and games! What math topic would you like to explore?`
    }

    if (subject === "science") {
      if (message.includes("plant") || message.includes("tree")) {
        return "Plants are amazing! 🌱 They make their own food through photosynthesis using sunlight, water, and carbon dioxide. They give us oxygen to breathe! What would you like to know about plants?"
      }
      if (message.includes("animal") || message.includes("wildlife")) {
        return "Animals are so diverse! 🦁 They can be mammals, birds, reptiles, amphibians, or fish. Each has special adaptations to survive in their environment. Which animals are you curious about?"
      }
      if (message.includes("solar system") || message.includes("planet")) {
        return "Our solar system is incredible! 🌟 We have 8 planets orbiting the Sun. Mercury is closest and hottest, while Neptune is farthest and coldest. Earth is just right for life! Which planet interests you most?"
      }
      if (message.includes("water") || message.includes("cycle")) {
        return "The water cycle is fascinating! 💧 Water evaporates from oceans, forms clouds, falls as rain, and flows back to the sea. It's nature's recycling system! Want to learn more about how it works?"
      }
      if (message.includes("body") || message.includes("human")) {
        return "The human body is amazing! 🫀 Your heart beats about 100,000 times a day, and your brain has billions of neurons! What part of the human body interests you most?"
      }
      return `Fantastic science question! 🔬 Science in Class ${currentClass || "your grade"} helps us understand the world around us. From tiny atoms to huge galaxies, science explains everything! What scientific topic would you like to explore?`
    }

    // General encouraging responses with better context
    const generalResponses = [
      `That's a thoughtful question! 🤔 In ${subject === "general" ? "your studies" : subject}, it's important to understand the basics first. Can you tell me more about what specifically you're struggling with?`,
      `Great question! 🌟 Learning ${subject === "general" ? "new things" : subject} can be challenging, but you're doing great by asking questions. Let me help you break this down step by step.`,
      `I love your curiosity! 💡 ${subject === "general" ? "Learning" : subject.charAt(0).toUpperCase() + subject.slice(1)} has so many interesting concepts. What part would you like me to explain more clearly?`,
      `Excellent question! 🎯 In Class ${currentClass || "your grade"}, this topic is really important. Let me give you a simple explanation that will help you understand better.`,
      `That's exactly the kind of question that shows you're thinking deeply! 🧠 Let me help you understand this ${subject === "general" ? "concept" : subject + " concept"} better.`,
      `Wonderful question! 🎪 ${subject === "general" ? "Learning" : subject.charAt(0).toUpperCase() + subject.slice(1)} is like solving puzzles - each piece helps you see the bigger picture. What specific part can I help clarify?`,
    ]

    return generalResponses[Math.floor(Math.random() * generalResponses.length)]
  }

  const handleSendMessage = async () => {
    if (!inputText.trim()) return

    console.log("[v0] Sending message:", inputText)

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    const messageToProcess = inputText
    setInputText("")
    setIsTyping(true)

    // Simulate AI thinking time
    setTimeout(
      () => {
        const response = generateAIResponse(messageToProcess)
        console.log("[v0] Generated response:", response)

        const botResponse: Message = {
          id: (Date.now() + 1).toString(),
          text: response,
          sender: "bot",
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, botResponse])
        setIsTyping(false)
      },
      1000 + Math.random() * 2000,
    ) // Random delay between 1-3 seconds
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-50 bg-primary hover:bg-primary/90 animate-bounce"
          size="lg"
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-6 right-6 w-80 h-96 shadow-2xl z-50 bg-white/95 backdrop-blur-sm border-2 border-primary/20 flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border bg-primary/5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <Bot className="w-4 h-4 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-sm">AI Study Buddy</h3>
                <p className="text-xs text-muted-foreground">
                  {currentSubject ? `${currentSubject} Helper` : "Learning Assistant"}
                </p>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)}>
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-2 ${message.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                {message.sender === "bot" && (
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Bot className="w-3 h-3 text-primary-foreground" />
                  </div>
                )}
                <div
                  className={`max-w-[70%] p-3 rounded-lg text-sm ${
                    message.sender === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
                  }`}
                >
                  {message.text}
                </div>
                {message.sender === "user" && (
                  <div className="w-6 h-6 bg-secondary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <User className="w-3 h-3 text-secondary-foreground" />
                  </div>
                )}
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex gap-2 justify-start">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Bot className="w-3 h-3 text-primary-foreground" />
                </div>
                <div className="bg-muted text-foreground p-3 rounded-lg text-sm">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={`Ask about ${currentSubject || "your studies"}...`}
                className="flex-1 px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent bg-input text-sm"
                disabled={isTyping}
              />
              <Button onClick={handleSendMessage} disabled={!inputText.trim() || isTyping} size="sm" className="px-3">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      )}
    </>
  )
}
