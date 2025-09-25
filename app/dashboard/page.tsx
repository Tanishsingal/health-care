"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function DashboardPage() {
  const router = useRouter()

  useEffect(() => {
    // Check authentication
    const user = localStorage.getItem('currentUser')
    if (!user) {
      router.push('/auth/login')
      return
    }
    
    const userData = JSON.parse(user)
    
    // Redirect based on role
    switch (userData.role) {
      case "admin":
        router.push("/admin")
        break
      case "doctor":
      case "nurse":
        router.push("/doctor")
        break
      case "pharmacist":
        router.push("/pharmacy")
        break
      case "lab_technician":
        router.push("/laboratory")
        break
      case "patient":
      default:
        router.push("/patient")
        break
    }
  }, [router])

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
    </div>
  )
}
